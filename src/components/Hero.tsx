"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile, proofPoints } from "@/lib/content";

const GLYPHS = ["0", "1", "/", "<", ">", "#", "$", "%", "*", "[", "]"] as const;
const DECODE_MS = 1000;

function scramble(target: string, elapsed: number, delay: number) {
  return [...target].map((letter, index) => {
    const lockAt = delay + ((index + 1) / target.length) * (DECODE_MS - delay);
    if (elapsed >= lockAt) return letter;
    const step = Math.floor((elapsed + index * 37) / 46);
    return GLYPHS[step % GLYPHS.length];
  });
}

function OutlineWord({
  text,
  display,
  decoding,
}: {
  text: string;
  display: string;
  decoding: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.closest(".hero-name");
    if (!canvas || !(host instanceof HTMLElement)) return;

    let frame = 0;
    const draw = () => {
      frame = 0;
      const style = getComputedStyle(host);
      const fontSize = Number.parseFloat(style.fontSize);
      const letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      const stroke = Math.max(1.15, fontSize * 0.011);
      const pad = Math.ceil(stroke + 3);
      const context = canvas.getContext("2d");
      if (!context) return;

      context.font = `900 ${fontSize}px ${style.fontFamily}`;
      context.letterSpacing = letterSpacing;
      const metrics = context.measureText(text);
      const ascent = metrics.actualBoundingBoxAscent || fontSize * 0.78;
      const descent = metrics.actualBoundingBoxDescent || fontSize * 0.22;
      const cssWidth = Math.ceil(metrics.width + pad * 2);
      const cssHeight = Math.ceil(ascent + descent + pad * 2);
      const ratio = window.devicePixelRatio || 1;

      canvas.width = Math.ceil(cssWidth * ratio);
      canvas.height = Math.ceil(cssHeight * ratio);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
      canvas.classList.add("is-ready");

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, cssWidth, cssHeight);
      context.font = `900 ${fontSize}px ${style.fontFamily}`;
      context.letterSpacing = letterSpacing;
      context.textBaseline = "alphabetic";

      const originX = pad;
      const originY = pad + ascent;

      if (decoding) {
        const letters = [...text];
        const shown = [...display];
        context.letterSpacing = "0px";
        context.textAlign = "center";
        letters.forEach((letter, index) => {
          context.font = `900 ${fontSize}px ${style.fontFamily}`;
          context.letterSpacing = letterSpacing;
          const before = index === 0 ? 0 : context.measureText(text.slice(0, index)).width;
          const width = context.measureText(letter).width;
          const glyph = shown[index] ?? letter;
          const locked = glyph === letter;
          const centerX = originX + before + width / 2;
          if (locked) {
            context.font = `900 ${fontSize}px ${style.fontFamily}`;
            context.letterSpacing = "0px";
            context.textAlign = "center";
            context.fillStyle = "#f4f4f5";
            context.shadowBlur = 0;
            for (let step = 0; step < 28; step += 1) {
              const angle = (step / 28) * Math.PI * 2;
              context.fillText(glyph, centerX + Math.cos(angle) * stroke, originY + Math.sin(angle) * stroke);
            }
            context.globalCompositeOperation = "destination-out";
            context.fillText(glyph, centerX, originY);
            context.globalCompositeOperation = "source-over";
            return;
          }
          context.font = `700 ${Math.round(fontSize * 0.62)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
          context.letterSpacing = "0px";
          context.fillStyle = "#67e8f9";
          context.shadowColor = "rgba(34, 211, 238, 0.55)";
          context.shadowBlur = 12;
          context.fillText(glyph, centerX, originY);
        });
        context.shadowBlur = 0;
        context.textAlign = "start";
        return;
      }

      context.fillStyle = "#f4f4f5";
      const steps = 32;
      for (let index = 0; index < steps; index += 1) {
        const angle = (index / steps) * Math.PI * 2;
        context.fillText(text, originX + Math.cos(angle) * stroke, originY + Math.sin(angle) * stroke);
      }
      context.globalCompositeOperation = "destination-out";
      context.fillText(text, originX, originY);
      context.globalCompositeOperation = "source-over";
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    const observer = new MutationObserver(schedule);
    observer.observe(host, { attributes: true, attributeFilter: ["style"] });
    window.addEventListener("resize", schedule);
    void document.fonts.ready.then(schedule);
    schedule();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [text, display, decoding]);

  return (
    <>
      <span className="name-outline-fallback">{text}</span>
      <canvas ref={canvasRef} className="name-outline-canvas" width={640} height={120} aria-hidden="true" />
    </>
  );
}

function BostonClock() {
  const [stamp, setStamp] = useState<{ label: string; iso: string } | null>(null);

  useEffect(() => {
    const format = () => {
      const now = new Date();
      const label = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setStamp({ label: `${label} ET`, iso: now.toISOString() });
    };
    format();
    const id = window.setInterval(format, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time className="live-time" dateTime={stamp?.iso}>
      {stamp?.label ?? "\u00a0"}
    </time>
  );
}

export function Hero() {
  const nameRef = useRef<HTMLDivElement>(null);
  const [playId, setPlayId] = useState(0);
  const [jeet, setJeet] = useState("01/<");
  const [patel, setPatel] = useState("01/<>");
  const [decoding, setDecoding] = useState(true);

  useEffect(() => {
    const node = nameRef.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const outline = node.querySelector<HTMLElement>(".name-outline");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        node.style.transform = "";
        node.style.setProperty("--track", "0.035em");
        if (outline) outline.style.transform = "";
        return;
      }
      const y = Math.min(window.scrollY, 520);
      const progress = y / 520;
      const compact = window.innerWidth < 720;
      node.style.transform = `translate3d(0, ${y * -0.035}px, 0)`;
      node.style.setProperty("--track", compact ? "0.012em" : `${0.02 + progress * 0.055}em`);
      if (outline) outline.style.transform = compact ? "" : `translate3d(${progress * 16}px, ${progress * 10}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    reduce.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      const frame = window.requestAnimationFrame(() => {
        setDecoding(false);
        setJeet("JEET");
        setPatel("PATEL");
      });
      return () => window.cancelAnimationFrame(frame);
    }

    let frame = 0;
    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      setDecoding(true);
      const started = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = now - started;
        if (elapsed >= DECODE_MS) {
          setJeet("JEET");
          setPatel("PATEL");
          setDecoding(false);
          return;
        }
        setJeet(scramble("JEET", elapsed, 0).join(""));
        setPatel(scramble("PATEL", elapsed, 160).join(""));
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    run();
    const onReduce = () => {
      if (!reduce.matches) return;
      cancelled = true;
      if (frame) window.cancelAnimationFrame(frame);
      setDecoding(false);
      setJeet("JEET");
      setPatel("PATEL");
    };
    reduce.addEventListener("change", onReduce);
    return () => {
      cancelled = true;
      if (frame) window.cancelAnimationFrame(frame);
      reduce.removeEventListener("change", onReduce);
    };
  }, [playId]);

  function replay() {
    if (decoding) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPlayId((value) => value + 1);
  }

  return (
    <section id="top" className="relative z-10 px-5 pb-8 pt-10 md:px-8 md:pb-10 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <p className="kicker">AI & Agentic Systems · Full-Stack AI · Forward Deployed</p>
          <div className="live-meta">
            <p className="live-status">
              <span className="live-dot" aria-hidden="true" />
              <span>Open to roles · Boston, MA · </span>
              <BostonClock />
            </p>
            <p className="live-relocate">Open to Relocate</p>
          </div>
        </div>

        <h1 className="mt-8">
          <span className="sr-only">Jeet Patel</span>
          <span
            ref={nameRef}
            className="hero-name"
            aria-hidden="true"
            onClick={replay}
            onMouseEnter={replay}
          >
            <span className="name-solid">
              {[..."JEET"].map((letter, index) => {
                const shown = decoding ? (jeet[index] ?? letter) : letter;
                const scrambling = decoding && shown !== letter;
                return (
                  <span className="decode-slot" key={`${letter}-${index}`}>
                    <span className="decode-sizer">{letter}</span>
                    <span className={`decode-glyph${scrambling ? " is-scramble" : ""}`}>{shown}</span>
                  </span>
                );
              })}
            </span>
            <span className="name-outline">
              <OutlineWord text="PATEL" display={patel} decoding={decoding} />
            </span>
          </span>
        </h1>

        <div className="hero-stage">
          <figure className="portrait-card">
            <div className="portrait-frame">
              <Image
                src="/images/jeet-portrait.jpg"
                alt="Jeet Patel"
                width={680}
                height={740}
                className="portrait-photo"
                priority
              />
            </div>
            <figcaption className="portrait-meta">Jeet Patel · Boston, MA</figcaption>
          </figure>

          <div className="hero-copy">
            <p className="max-w-2xl text-base leading-7 text-zinc-300 md:text-lg">{profile.bio}</p>

            <ul className="mt-8 flex flex-wrap gap-3">
              {proofPoints.map((point) => (
                <li key={point.label} className="proof-chip">
                  <strong>{point.value}</strong>
                  <span>{point.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="pill pill-cyan" href="#work">
                View Case Studies →
              </a>
              <a className="pill" href={profile.resumePath} download="Jeet_Patel_Resume.pdf">
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
