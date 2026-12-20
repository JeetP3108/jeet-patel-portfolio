"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/content";
import type { ContactErrors } from "@/lib/contact";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});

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
          organization: data.get("organization"),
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
    <section id="contact" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="liquid rounded-[28px] p-6 md:p-8">
          <p className="kicker">Contact</p>
          <h2 className="display mt-3 text-4xl">Start a conversation</h2>
          <p className="muted mt-4 leading-7">
            Boston-based and open to relocate. Reach out about agentic systems, full-stack AI, or forward-deployed engineering.
          </p>
          <div className="mt-6 grid gap-3">
            <a className="text-lg text-white" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="pill w-fit" onClick={copyEmail}>
              {copied ? "Email copied" : "Copy email"}
            </button>
            <a className="muted" href={profile.phoneHref}>{profile.phone}</a>
            <div className="flex flex-wrap gap-2 pt-2">
              <a className="pill" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="pill" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </div>

        <form className="liquid rounded-[28px] p-6 md:p-8" onSubmit={onSubmit} noValidate>
          <div className="grid gap-4">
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
              Organization <span className="muted">(optional)</span>
              <input className="field" name="organization" autoComplete="organization" maxLength={120} />
              {errors.organization ? <span className="text-sm text-cyan-200">{errors.organization}</span> : null}
            </label>
            <label className="grid gap-2 text-sm">
              Message
              <textarea className="field min-h-36" name="message" required minLength={20} maxLength={4000} />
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
          </div>
        </form>
      </div>
    </section>
  );
}
