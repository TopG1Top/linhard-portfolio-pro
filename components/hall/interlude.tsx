"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useEnter } from "./use-enter";

/** A slow lateral camera pan through the observatory: the passage from the work into security. */
export function HallInterlude({ part, title, text }: { part: string; title: string; text: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(p, [0, 1], ["0%", "-22%"]);
  const scale = useTransform(p, [0, 0.5, 1], [1.12, 1.04, 1.12]);
  const textY = useTransform(p, [0.15, 0.85], ["40%", "-40%"]);
  const opacity = useTransform(p, [0.2, 0.4, 0.65, 0.85], [0, 1, 1, 0]);
  const enter = useEnter(ref);
  const lineScale = useTransform(p, [0.25, 0.6], [0, 1]);
  return (
    <section ref={ref} id="sicherheit" className="interlude" aria-label={title}>
      <motion.div className="interlude-stage" style={enter}>
        <motion.img src="/linhard-data-observatory.png" alt="" loading="lazy" style={{ x, scale }} />
        <div className="interlude-shade" aria-hidden="true" />
        <motion.div className="interlude-copy" style={{ y: textY, opacity }}>
          <p>{part}</p>
          <h2>{title}</h2>
          <motion.i className="interlude-rule" style={{ scaleX: lineScale }} aria-hidden="true" />
          <p className="interlude-text">{text}</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
