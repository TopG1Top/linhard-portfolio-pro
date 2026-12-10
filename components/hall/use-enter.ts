"use client";

import { useReducedMotion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import type { RefObject } from "react";

/**
 * Room transition. While a pinned room slides into view it arrives as a slightly smaller,
 * rounded plate and settles to full bleed exactly when it locks in place.
 */
export function useEnter(ref: RefObject<HTMLElement>): MotionStyle | undefined {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.9, 1], [28, 6, 0]);
  if (reduced) return undefined;
  return { scale, borderRadius: radius };
}
