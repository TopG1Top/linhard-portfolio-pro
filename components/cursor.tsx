"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * A bronze lens that follows the pointer. It grows over anything clickable and
 * names the action over elements that carry a data-cursor label. Fine pointers only.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"idle" | "link" | "label">("idle");
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: .5 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: .5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY); setHidden(false);
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      if (labelled) { setMode("label"); setLabel(labelled.dataset.cursor || ""); return; }
      setMode(target.closest("a, button, [role='button'], label, input, textarea") ? "link" : "idle");
    };
    const leave = () => setHidden(true);
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = mode === "label" ? 92 : mode === "link" ? 46 : 14;
  return (
    <>
      <motion.div className="cursor-dot" aria-hidden="true" style={{ x, y, opacity: hidden || mode !== "idle" ? 0 : 1 }} />
      <motion.div
        className={`cursor-ring cursor-ring--${mode}`} aria-hidden="true"
        style={{ x: sx, y: sy, opacity: hidden ? 0 : 1 }}
        animate={{ width: size, height: size, scale: down ? .86 : 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      >
        <motion.span animate={{ opacity: mode === "label" ? 1 : 0 }} transition={{ duration: .25 }}>{label}</motion.span>
      </motion.div>
    </>
  );
}
