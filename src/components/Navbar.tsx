"use client";

import { useState } from "react";
import { navLinks } from "@/lib/content";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50 px-5 pb-3 pt-4 md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <a href="#top" className="monogram" aria-label="Jeet Patel, back to top">
          JP<span className="mono-dot">.</span>
        </a>
        <nav className="liquid nav-liquid hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="rounded-full px-3 py-2 text-sm text-zinc-300 hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="md:hidden">
          <button
            type="button"
            className="pill !min-h-9"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="liquid nav-liquid mx-auto mt-2 grid max-w-6xl gap-1 rounded-3xl p-3 md:hidden" aria-label="Mobile">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="rounded-2xl px-3 py-3 text-sm" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
