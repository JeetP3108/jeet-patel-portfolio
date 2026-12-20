"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CasePreview } from "@/components/CasePreview";
import { caseStudies, filters, type CaseStudy } from "@/lib/content";

export function CaseStudies() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [active, setActive] = useState<CaseStudy | null>(null);
  const visible = caseStudies.filter((study) => filter === "all" || study.categories.includes(filter));
  const metrics: Record<string, string> = {
    snoopy: "Account research: 20 minutes → under 6 minutes",
    nanda: "Case review: 15 minutes → under 6 minutes · ~45% less resource waste",
    emate: "Semantic retrieval and knowledge discovery with modular MCP APIs",
    nephroai: "Research-only workbench · React, Streamlit, and Dash on one FastAPI API",
  };

  return (
    <section id="work" className="relative z-10 px-5 pb-24 pt-8 md:px-8 md:pt-10">
      <div className="mx-auto max-w-6xl">
        <p className="kicker">Selected work</p>
        <h2 className="display mt-3 text-4xl md:text-5xl">Case studies</h2>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter case studies">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`pill ${filter === item.id ? "pill-cyan" : ""}`}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-14 grid gap-20">
          {visible.map((study, index) => (
            <article key={study.id} className="grid items-center gap-8 lg:grid-cols-2">
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <CasePreview study={study} />
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                <p className="kicker">{study.org}</p>
                <h3 className="display mt-3 text-3xl md:text-4xl">{study.title}</h3>
                <p className="metric mt-4 text-base">{metrics[study.id]}</p>
                <div className="mt-6 grid gap-4">
                  <div>
                    <p className="kicker">Problem</p>
                    <p className="muted mt-2 leading-7">{study.problem}</p>
                  </div>
                  <div>
                    <p className="kicker">System design</p>
                    <p className="muted mt-2 leading-7">{study.architecture.map((step) => step.label).join(" → ")}</p>
                  </div>
                  <div>
                    <p className="kicker">Impact</p>
                    <ul className="mt-2 grid gap-2">
                      {study.impact.map((item) => (
                        <li key={item} className="leading-7 text-zinc-200">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {study.stack.slice(0, 6).map((item) => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" className="pill" onClick={() => setActive(study)}>
                    Read case study →
                  </button>
                  {study.github ? (
                    <a className="pill" href={study.github} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {active ? <CaseDialog study={active} onClose={() => setActive(null)} /> : null}
    </section>
  );
}

function CaseDialog({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button, a, [href]")];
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
  }, [onClose]);

  return createPortal(
    <div className="modal-backdrop fixed inset-0 z-[90] flex items-end justify-center p-3 md:items-center" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="liquid liquid-modal max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-[28px]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-scroll">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="kicker">{study.org}</p>
            <h3 id={titleId} className="display mt-2 text-3xl">{study.title}</h3>
          </div>
          <button ref={closeRef} type="button" className="pill" onClick={onClose}>Close</button>
        </div>

        <section className="mt-8">
          <h4 className="kicker">Problem</h4>
          <p className="muted mt-2 leading-7">{study.problem}</p>
        </section>

        <section className="mt-8">
          <h4 className="kicker">System design</h4>
          <ol className="mt-4 grid gap-3">
            {study.architecture.map((step, index) => (
              <li key={step.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="font-semibold"><span className="metric">{index + 1}.</span> {step.label}</p>
                <p className="muted mt-1 text-sm leading-6">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-8">
          <h4 className="kicker">Tech stack</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {study.stack.map((item) => (
              <span key={item} className="chip">{item}</span>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h4 className="kicker">Impact</h4>
          <ul className="mt-3 grid gap-2">
            {study.impact.map((item) => (
              <li key={item} className="leading-7 text-zinc-200">{item}</li>
            ))}
          </ul>
        </section>

        {study.github ? (
          <div className="mt-8">
            <a className="pill" href={study.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
