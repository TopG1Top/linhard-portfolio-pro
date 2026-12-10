"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const TEXT = "Ich bin Linhard, Applikationsentwickler in Ausbildung mit Berufsmaturität Wirtschaft. Ich baue Software, die Daten schützt, ordnet und lesbar macht. Lokal, verschlüsselt und so einfach zu bedienen, wie es die Sache erlaubt.";

function Word({ word, i, n, p }: { word: string; i: number; n: number; p: MotionValue<number> }) {
  const start = 0.08 + (i / n) * 0.7;
  const opacity = useTransform(p, [start, start + 0.06], [0.14, 1]);
  const reduced = useReducedMotion();
  return <motion.span style={reduced ? undefined : { opacity }}>{word} </motion.span>;
}

/** The thesis is read, not shown: each word lights up as the reader arrives at it. */
export function HallStatement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = TEXT.split(" ");
  const rule = useTransform(p, [0.05, 0.85], [0, 1]);
  return (
    <section ref={ref} id="statement" className="statement">
      <div className="statement-stage">
        <p className="statement-text" aria-label={TEXT}>
          <span aria-hidden="true">{words.map((w, i) => <Word key={i} word={w} i={i} n={words.length} p={p} />)}</span>
        </p>
        <div className="statement-foot">
          <span>Zur Person</span>
          <div className="statement-rule"><motion.i style={{ scaleX: rule }} /></div>
          <a href="/about">Profil lesen</a>
        </div>
      </div>
    </section>
  );
}
