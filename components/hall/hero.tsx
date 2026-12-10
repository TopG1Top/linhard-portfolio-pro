"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useIntroDone } from "@/components/intro-curtain";
import { MiniConsole } from "./mini-console";

const EASE = [0.22, 1, 0.36, 1] as const;

function Line({ text, delay, play }: { text: string; delay: number; play: boolean }) {
  return (
    <span className="hero-line" aria-hidden="true">
      {text.split("").map((ch, i) => (
        <span className="hero-char" key={i}>
          <motion.span initial={{ y: "105%" }} animate={play ? { y: "0%" } : undefined} transition={{ duration: 1.25, delay: delay + i * 0.035, ease: EASE }}>{ch}</motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Opening shot. The camera starts at the threshold of the hall and, as you scroll,
 * walks towards the glass monolith until it fills the frame and the screen falls to black.
 */
export function HallHero() {
  const ref = useRef<HTMLElement>(null);
  const play = useIntroDone();
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scale = useTransform(p, [0, 1], [1.06, reduced ? 1.06 : 2.6]);
  const y = useTransform(p, [0, 1], ["0%", reduced ? "0%" : "6%"]);
  const dark = useTransform(p, [0.45, 0.95], [0, 1]);
  const leftX = useTransform(p, [0, 0.6], ["0vw", reduced ? "0vw" : "-18vw"]);
  const rightX = useTransform(p, [0, 0.6], ["0vw", reduced ? "0vw" : "18vw"]);
  const nameFade = useTransform(p, [0.1, 0.5], [1, 0]);
  const lineIn = useTransform(p, [0.42, 0.58, 0.78, 0.9], [0, 1, 1, 0]);
  const lineY = useTransform(p, [0.42, 0.6], [40, 0]);
  const cue = useTransform(p, [0, 0.08], [1, 0]);
  const miniFade = useTransform(p, [0.04, 0.22], [1, 0]);
  const miniY = useTransform(p, [0, 0.25], [0, -60]);

  // The room breathes with the visitor: a slow, weighted parallax on the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 40, damping: 18, mass: 1.2 });
  const py = useSpring(my, { stiffness: 40, damping: 18, mass: 1.2 });
  const imgX = useTransform(px, v => v * -18);
  const imgY = useTransform(py, v => v * -12);
  const nameX = useTransform(px, v => v * 10);
  const glowX = useTransform(px, v => `${50 + v * 20}%`);
  const glowY = useTransform(py, v => `${46 + v * 14}%`);
  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => { mx.set(e.clientX / window.innerWidth - .5); my.set(e.clientY / window.innerHeight - .5); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduced]);

  return (
    <section ref={ref} id="eingang" className="hero" aria-labelledby="hero-name">
      <div className="hero-stage">
        <motion.div className="hero-media" style={{ scale, y }}>
          <motion.img
            src="/linhard-monolith-hero.png" alt="" fetchPriority="high" style={{ x: imgX, y: imgY }}
            initial={{ opacity: 0, scale: 1.12 }} animate={play ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 2.4, ease: EASE }}
          />
        </motion.div>
        <div className="hero-vignette" aria-hidden="true" />
        <motion.div className="hero-glow" style={{ left: glowX, top: glowY }} aria-hidden="true" />
        <motion.div className="hero-black" style={{ opacity: dark }} aria-hidden="true" />

        <motion.h1 id="hero-name" className="hero-name" aria-label="Linhard Zejneli" style={{ x: nameX }}>
          <motion.span style={{ x: leftX, opacity: nameFade }}><Line text="Linhard" delay={0.15} play={play} /></motion.span>
          <motion.span style={{ x: rightX, opacity: nameFade }} className="hero-name-right"><Line text="Zejneli" delay={0.32} play={play} /></motion.span>
        </motion.h1>

        <motion.p className="hero-role" style={{ opacity: nameFade }}>
          <motion.span initial={{ opacity: 0, y: 14 }} animate={play ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: .9, ease: EASE }}>
            Applikationsentwicklung in der Schweiz
          </motion.span>
        </motion.p>

        <motion.div className="hero-mini" style={{ opacity: miniFade, y: miniY }}><MiniConsole /></motion.div>

        <motion.p className="hero-thesis" style={{ opacity: lineIn, y: lineY }}>
          Jedes Projekt ein Objekt.<br />Diese Halle zeigt, wie sie gebaut sind.
        </motion.p>

        <motion.div className="hero-cue-wrap" style={{ opacity: cue }}>
          <motion.a href="#statement" className="hero-cue"
            initial={{ opacity: 0 }} animate={play ? { opacity: 1 } : undefined} transition={{ delay: 1.6, duration: 1 }}>
            <span>Eintreten</span><i aria-hidden="true" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
