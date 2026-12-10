"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const EASE = [0.76, 0, 0.24, 1] as const;
let showIntro: boolean | null = null;
const lenisOf = () => (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;

export function announceIntroDone() {
  (window as unknown as { __introDone?: boolean }).__introDone = true;
  window.dispatchEvent(new Event("intro:done"));
}

/** Resolves once the opening curtain has lifted (immediately on repeat visits). */
export function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if ((window as unknown as { __introDone?: boolean }).__introDone) { setDone(true); return; }
    const on = () => setDone(true);
    window.addEventListener("intro:done", on);
    const fallback = setTimeout(on, 3200);
    return () => { window.removeEventListener("intro:done", on); clearTimeout(fallback); };
  }, []);
  return done;
}

/**
 * A single orchestrated opening: the LZ mark is drawn, the name settles, the curtain lifts.
 * Shown once per browser session and only on the start page. Click or Escape skips it.
 */
export function IntroCurtain() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (showIntro === null) {
      let seen = false;
      try { seen = sessionStorage.getItem("lz-intro") === "1"; sessionStorage.setItem("lz-intro", "1"); } catch { /* private mode */ }
      showIntro = (pathname === "/" || pathname === "/index.html") && !seen && !reduced;
    }
    if (!showIntro) { announceIntroDone(); return; }
    setOpen(true);
    document.documentElement.classList.add("is-intro");
    lenisOf()?.stop();
    const close = setTimeout(() => setOpen(false), 1900);
    const skip = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", skip);
    return () => { clearTimeout(close); window.removeEventListener("keydown", skip); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence onExitComplete={() => { document.documentElement.classList.remove("is-intro"); lenisOf()?.start(); announceIntroDone(); }}>
      {open && (
        <motion.div
          className="intro"
          role="presentation"
          onClick={() => setOpen(false)}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 1.05, ease: EASE } }}
        >
          <motion.div className="intro-inner" exit={{ y: -80, opacity: 0, transition: { duration: .8, ease: EASE } }}>
            <svg className="intro-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <motion.path d="M17 3H3v14M31 3h14v14M45 31v14H31M17 45H3V31" stroke="currentColor" strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1, ease: EASE }} />
              <motion.path d="M12 12v24h10M22 12h14L23 36h13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .9, delay: .25, ease: EASE }} />
            </svg>
            <p className="intro-name" aria-label="Linhard Zejneli">
              {"Linhard Zejneli".split("").map((ch, i) => (
                <span key={i} className="intro-char"><motion.span initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: .9, delay: .35 + i * .028, ease: [0.22, 1, 0.36, 1] }}>{ch === " " ? " " : ch}</motion.span></span>
              ))}
            </p>
            <motion.span className="intro-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, delay: .2, ease: EASE }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
