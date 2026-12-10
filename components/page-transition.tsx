"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/logo-mark";
import { go, isStaticFiles } from "@/lib/nav";

const EASE = [0.76, 0, 0.24, 1] as const;
const LABELS: Record<string, string> = { "/": "Die Halle", "/about": "Profil", "/projects": "Arbeiten", "/experience": "Erfahrung", "/skills": "Werkzeuge", "/contact": "Kontakt", "/impressum": "Impressum", "/datenschutz": "Datenschutz", "/game": "Game", "/citypulse": "CityPulse", "/geheim": "Zutritt nur mit Freigabe", "/barcola": "Flutlicht an" };

/**
 * Route change as a scene cut: a stone panel rises from below and covers the page,
 * the destination is named, the new page loads underneath, and the panel leaves upwards.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const [label, setLabel] = useState("");
  const target = useRef<string | null>(null);

  useEffect(() => {
    if (reduced) return;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as HTMLElement).closest("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (/\.(pdf|png|jpe?g|webp|zip)$/i.test(url.pathname) || url.pathname.startsWith("/portfolio-os")) return;
      const clean = url.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "").replace(/^.*\/(?=[^/]+$)/, isStaticFiles() ? "/" : "$&");
      const here = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
      if (clean === here) { if (!url.hash) event.preventDefault(); return; }
      event.preventDefault();
      event.stopPropagation();
      target.current = clean + url.hash;
      setLabel(LABELS[clean] ?? "");
      setPhase("cover");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduced]);

  useEffect(() => {
    if (!target.current) return;
    target.current = null;
    const t = setTimeout(() => setPhase("reveal"), 140);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div
          key="veil"
          className="veil"
          aria-hidden="true"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={phase === "cover" ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: .75, ease: EASE }}
          onAnimationComplete={() => {
            if (phase === "cover" && target.current) {
              (window as unknown as { __lenis?: { scrollTo(v: number, o: object): void } }).__lenis?.scrollTo(0, { immediate: true });
              window.scrollTo(0, 0);
              go(router, target.current);
            } else if (phase === "reveal") setPhase("idle");
          }}
        >
          <motion.div className="veil-inner" initial={{ opacity: 0, y: 30 }} animate={phase === "cover" ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }} transition={{ duration: .6, delay: phase === "cover" ? .25 : 0, ease: [0.22, 1, 0.36, 1] }}>
            <LogoMark />
            <span>{label}</span>
          </motion.div>
          <i className="veil-edge" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
