"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * One scroll engine for the whole site. Lenis interpolates the native scroll position,
 * so every framer-motion `useScroll` binding receives a continuous, eased value instead
 * of the stepped wheel deltas that made the pinned chapters feel jumpy.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const frame = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), wheelMultiplier: 0.9, touchMultiplier: 1.4 });
    const raf = (time: number) => { instance.raf(time); frame.current = requestAnimationFrame(raf); };
    frame.current = requestAnimationFrame(raf);
    if (document.documentElement.classList.contains("is-intro")) instance.stop();
    setLenis(instance);
    (window as unknown as { __lenis?: Lenis }).__lenis = instance;

    // In-page anchors glide instead of jumping.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest("a");
      const href = link?.getAttribute("href");
      if (!href || !href.startsWith("#") || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      instance.scrollTo(target as HTMLElement, { offset: 0, duration: 1.6 });
      history.replaceState(null, "", href);
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(frame.current); document.removeEventListener("click", onClick); instance.destroy(); setLenis(null); };
  }, []);

  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
