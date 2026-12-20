"use client";

import Image from "next/image";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { profile } from "@/lib/content";
import type { ContactErrors } from "@/lib/contact";

export function RecruiterDrawer() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll<HTMLElement>("button, a, input, textarea")];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          organization: "",
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (!response.ok) {
        setStatus("error");
        setErrors(payload.errors ?? {});
        setMessage(payload.error ?? "The message could not be sent.");
        return;
      }
      setStatus("sent");
      setMessage("Message sent. I will reply by email.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Try again, or email directly.");
    }
  }

  return (
    <>
      <button
        type="button"
        className="fab"
        aria-expanded={open}
        aria-controls="recruiter-drawer"
        aria-label="Open recruiter quick drawer"
        onClick={() => setOpen(true)}
      >
        <span aria-hidden="true" className="text-lg font-bold leading-none">↗</span>
      </button>
      {open ? (
        <>
          <button type="button" className="drawer-backdrop" aria-label="Close recruiter quick drawer" onClick={() => setOpen(false)} />
          <div
            ref={panelRef}
            id="recruiter-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="liquid liquid-modal drawer"
          >
            <div className="drawer-scroll">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/jeet-avatar.jpg"
                  alt=""
                  width={96}
                  height={96}
                  className="drawer-avatar"
                />
                <div>
                  <p className="kicker">Recruiter</p>
                  <h2 id={titleId} className="display mt-2 text-2xl">Quick drawer</h2>
                </div>
              </div>
              <button ref={closeRef} type="button" className="pill !min-h-9" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-2">
              <button type="button" className="pill" onClick={copyEmail}>
                {copied ? "Email copied" : `Copy ${profile.email}`}
              </button>
              <a className="pill" href={profile.resumePath} download="Jeet_Patel_Resume.pdf">
                Download resume PDF
              </a>
              <a className="pill" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="pill" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>

            <form className="mt-6 grid gap-3" onSubmit={onSubmit} noValidate>
              <p className="kicker">Quick message</p>
              <label className="grid gap-2 text-sm">
                Name
                <input className="field" name="name" autoComplete="name" required minLength={2} maxLength={80} />
                {errors.name ? <span className="text-sm text-cyan-200">{errors.name}</span> : null}
              </label>
              <label className="grid gap-2 text-sm">
                Email
                <input className="field" name="email" type="email" autoComplete="email" required maxLength={120} />
                {errors.email ? <span className="text-sm text-cyan-200">{errors.email}</span> : null}
              </label>
              <label className="grid gap-2 text-sm">
                Message
                <textarea className="field min-h-28" name="message" required minLength={20} maxLength={4000} />
                {errors.message ? <span className="text-sm text-cyan-200">{errors.message}</span> : null}
              </label>
              <div className="hidden" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <button className="pill pill-cyan w-fit" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p className="min-h-6 text-sm" role="status" aria-live="polite">{message}</p>
            </form>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
