"use client";

import { useEffect, useRef } from "react";

export function ContourField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let active = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const phase = reduce.matches ? 0.8 : time * 0.00011;
      const lines = 13;

      for (let line = 0; line < lines; line += 1) {
        const base = ((line + 0.55) / lines) * height;
        context.beginPath();
        for (let x = -24; x <= width + 24; x += 10) {
          const nx = width === 0 ? 0 : x / width;
          const y =
            base +
            Math.sin(nx * 3.6 + phase + line * 0.48) * 16 +
            Math.sin(nx * 8.4 - phase * 0.65 + line * 0.27) * 7 +
            Math.cos(nx * 1.7 + phase * 0.35 + line * 0.9) * 11;
          if (x === -24) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        const accent = line % 5 === 0;
        context.strokeStyle = accent ? "rgba(34, 211, 238, 0.06)" : "rgba(148, 163, 184, 0.07)";
        context.lineWidth = 1;
        context.stroke();
      }
    };

    const loop = (time: number) => {
      if (!active) return;
      draw(time);
      if (!reduce.matches) frame = window.requestAnimationFrame(loop);
    };

    const onResize = () => {
      resize();
      draw(performance.now());
    };

    const onReduce = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      draw(performance.now());
      if (!reduce.matches) frame = window.requestAnimationFrame(loop);
    };

    resize();
    draw(0);
    if (!reduce.matches) frame = window.requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", onReduce);

    return () => {
      active = false;
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return <canvas ref={canvasRef} className="contour-field" aria-hidden="true" />;
}
