"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Scramble } from "./scramble";
import { useIntroDone } from "@/components/intro-curtain";

const WORD = "GEHEIM".split("");
const SPREAD = [-1.4, -0.8, -0.3, 0.3, 0.8, 1.4];
const LIFT = [0.6, -0.9, 0.4, -0.5, 1, -0.3];

function Letter({ ch, i, p, play }: { ch: string; i: number; p: MotionValue<number>; play: boolean }) {
  const reduced = useReducedMotion();
  const x = useTransform(p, [0.08, 0.7], ["0vw", `${SPREAD[i] * 9}vw`]);
  const y = useTransform(p, [0.08, 0.7], ["0vh", `${LIFT[i] * 14}vh`]);
  const rotate = useTransform(p, [0.08, 0.7], [0, SPREAD[i] * 7]);
  const opacity = useTransform(p, [0.35, 0.58], [1, 0]);
  return (
    <motion.span className="gh-letter" style={reduced ? undefined : { x, y, rotate, opacity }}>
      <motion.span initial={{ y: "110%" }} animate={play ? { y: "0%" } : undefined} transition={{ duration: 1.1, delay: 0.25 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>
        <span className="gh-letter-fill" data-ch={ch}>{ch}</span>
      </motion.span>
    </motion.span>
  );
}

function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString("de-CH"));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{now}</span>;
}

/** The threshold: a sealed word, a siren light, and the feeling that you should not be here. */
export function GeheimWarning() {
  const ref = useRef<HTMLElement>(null);
  const play = useIntroDone();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const veil = useTransform(p, [0.5, 0.95], [0, 1]);
  const ring = useTransform(p, [0, 1], [0, 140]);
  const ringScale = useTransform(p, [0, 1], [1, 2.4]);
  const metaOpacity = useTransform(p, [0, 0.25], [1, 0]);
  const warn = useTransform(p, [0.58, 0.7, 0.84, 0.95], [0, 1, 1, 0]);
  const warnY = useTransform(p, [0.58, 0.75], [40, 0]);

  return (
    <section ref={ref} className="gh-warning" aria-labelledby="gh-title">
      <div className="gh-stage">
        <div className="gh-tape" aria-hidden="true"><div>{Array.from({ length: 8 }, (_, i) => <span key={i}>Verschlusssache · Nicht weitergeben · Zutritt nur mit Freigabe · </span>)}</div></div>
        <div className="gh-siren" aria-hidden="true" />
        <motion.div className="gh-radar" style={{ rotate: ring, scale: ringScale }} aria-hidden="true"><i /><i /><i /><b /></motion.div>

        <motion.p className="gh-kicker" style={{ opacity: metaOpacity }}><Scramble text="Gesperrter Bereich" play={play} delay={200} duration={900} /></motion.p>
        <h1 id="gh-title" className="gh-title" aria-label="Geheim">
          {WORD.map((ch, i) => <Letter key={i} ch={ch} i={i} p={p} play={play} />)}
        </h1>
        <motion.div className="gh-meta" style={{ opacity: metaOpacity }}>
          <span><Scramble text="Projekt LZ-0X" play={play} delay={900} /></span>
          <span className="gh-live"><i />Status aktiv</span>
          <span>Ortszeit <Clock /></span>
        </motion.div>
        <motion.p className="gh-warn" style={{ opacity: warn, y: warnY }}>Was du ab hier siehst, war nie für die Öffentlichkeit gedacht.</motion.p>
        <motion.div className="gh-veil" style={{ opacity: veil }} aria-hidden="true" />
      </div>
    </section>
  );
}
