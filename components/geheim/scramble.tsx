"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$/\\<>[]{}█▓▒░";

/** Text that decodes itself: random glyphs settle into the real characters from left to right. */
export function Scramble({ text, play = true, duration = 1400, delay = 0, className }: { text: string; play?: boolean; duration?: number; delay?: number; className?: string }) {
  const [out, setOut] = useState(() => text.replace(/[^\s]/g, "█"));
  useEffect(() => {
    if (!play) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(text); return; }
    let raf = 0;
    let start = 0;
    const tick = (t: number) => {
      if (!start) start = t + delay;
      const k = Math.max(0, Math.min(1, (t - start) / duration));
      const settled = Math.floor(k * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === " " || i < settled) s += c;
        else s += t < start ? "█" : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setOut(s);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, play, duration, delay]);
  return <span className={className} aria-label={text}><span aria-hidden="true">{out}</span></span>;
}
