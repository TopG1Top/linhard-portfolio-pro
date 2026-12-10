"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { useIntroDone } from "@/components/intro-curtain";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Floodlights come on over an empty stand, the number appears before the name. */
export function BarcolaHero() {
  const ref = useRef<HTMLElement>(null);
  const play = useIntroDone();
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const numScale = useTransform(p, [0, 1], [1, reduced ? 1 : 1.6]);
  const numY = useTransform(p, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const fade = useTransform(p, [0, 0.6], [1, 0]);
  return (
    <section ref={ref} className="bc-hero" aria-labelledby="bc-name">
      <div className="bc-lights" aria-hidden="true">
        {[0, 1, 2, 3].map(i => <motion.i key={i} initial={{ opacity: 0 }} animate={play ? { opacity: [0, 1, .4, 1] } : undefined} transition={{ duration: 1.1, delay: .2 + i * .18, times: [0, .3, .45, 1] }} />)}
      </div>
      <motion.div className="bc-number" style={{ scale: numScale, y: numY, opacity: fade }} aria-hidden="true">
        <motion.span initial={{ clipPath: "inset(100% 0 0 0)" }} animate={play ? { clipPath: "inset(0% 0 0 0)" } : undefined} transition={{ duration: 1.6, delay: .7, ease: [0.76, 0, 0.24, 1] }}>29</motion.span>
      </motion.div>
      <motion.div className="bc-hero-copy" style={{ opacity: fade }}>
        <motion.p className="bc-kicker" initial={{ opacity: 0 }} animate={play ? { opacity: 1 } : undefined} transition={{ delay: 1.4, duration: .8 }}>Die Tribüne</motion.p>
        <h1 id="bc-name" className="bc-name">
          {["Bradley", "Barcola"].map((w, i) => (
            <span key={w} className="bc-mask"><motion.span initial={{ y: "110%" }} animate={play ? { y: "0%" } : undefined} transition={{ duration: 1.2, delay: 1.2 + i * .12, ease: EASE }}>{w}</motion.span></span>
          ))}
        </h1>
        <motion.p className="bc-tag" initial={{ opacity: 0, y: 16 }} animate={play ? { opacity: 1, y: 0 } : undefined} transition={{ delay: 1.7, duration: .9, ease: EASE }}>
          Linker Flügel. Rechter Fuss.<span>Eine versteckte Ecke dieser Seite, für einen Spieler, den ich gern spielen sehe.</span>
        </motion.p>
      </motion.div>
    </section>
  );
}

/** Thirteen seconds, counted out on the scroll. */
export function BarcolaSeconds() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const t = useTransform(p, [0.08, 0.6], [0, 13]);
  const [sec, setSec] = useState(0);
  useMotionValueEvent(t, "change", v => setSec(Math.min(13, Math.max(0, v))));
  const ring = useTransform(t, [0, 13], [0, 13 / 60]);
  const copyOpacity = useTransform(p, [0.55, 0.7], [0, 1]);
  const copyY = useTransform(p, [0.55, 0.72], [30, 0]);
  const flash = useTransform(p, [0.58, 0.61, 0.75], [0, 1, 0]);
  return (
    <section ref={ref} className="bc-seconds" aria-labelledby="bc-sec-title">
      <div className="bc-seconds-stage">
        <motion.div className="bc-flash" style={{ opacity: flash }} aria-hidden="true" />
        <div className="bc-clock" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="92" className="bc-clock-track" />
            {Array.from({ length: 60 }, (_, i) => <line key={i} x1="100" y1="10" x2="100" y2={i % 5 ? 15 : 20} transform={`rotate(${i * 6} 100 100)`} />)}
            <motion.circle cx="100" cy="100" r="92" className="bc-clock-arc" style={{ pathLength: ring }} />
          </svg>
          <strong>{sec.toFixed(1).padStart(4, "0")}<small>s</small></strong>
        </div>
        <motion.div className="bc-seconds-copy" style={{ opacity: copyOpacity, y: copyY }}>
          <h2 id="bc-sec-title">13 Sekunden</h2>
          <p>6. September 2024, Parc des Princes, Nations League gegen Italien. Sein erstes Tor für Frankreich fällt nach rund 13 Sekunden. Es gilt als eines der schnellsten Tore der französischen Länderspielgeschichte. Das Spiel endet trotzdem 1:3.</p>
        </motion.div>
      </div>
    </section>
  );
}

const PATH = [
  { y: "2002", t: "Villeurbanne", d: "Geboren am 2. September, direkt neben Lyon." },
  { y: "2010", t: "Akademie", d: "Mit acht Jahren wechselt er in die Nachwuchsabteilung von Olympique Lyonnais." },
  { y: "2021", t: "Debüt", d: "4. November, Europa League gegen Sparta Prag. Eingewechselt, acht Minuten, direkt eine Vorlage." },
  { y: "2023", t: "Paris", d: "Wechsel zu Paris Saint-Germain. Er bekommt die Nummer 29." },
  { y: "2024", t: "Les Bleus", d: "Debüt für Frankreich im Juni, danach im Kader für die EM 2024." },
  { y: "2025", t: "Europa", d: "Champions-League-Sieg mit PSG. Auf dem Weg dahin trifft er beim 4:2 gegen Manchester City und legt auf." },
  { y: "2026", t: "Liverpool", d: "Zweiter Champions-League-Titel, erste Weltmeisterschaft, dann am 31. August der Wechsel zum Liverpool FC. Die Nummer bleibt die 29." },
];

function Stop({ p, i, item }: { p: MotionValue<number>; i: number; item: typeof PATH[number] }) {
  const at = 0.06 + i * 0.12;
  const opacity = useTransform(p, [at, at + 0.06], [0.15, 1]);
  const x = useTransform(p, [at, at + 0.08], [24, 0]);
  return (
    <motion.li style={{ opacity }}>
      <span className="bc-year">{item.y}</span>
      <motion.div style={{ x }}><h3>{item.t}</h3><p>{item.d}</p></motion.div>
    </motion.li>
  );
}

export function BarcolaPath() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const spine = useTransform(p, [0, 1], [0, 1]);
  return (
    <section ref={ref} className="bc-path" aria-labelledby="bc-path-title">
      <h2 id="bc-path-title">Der Weg</h2>
      <ol>
        <motion.i className="bc-spine" style={{ scaleY: spine }} aria-hidden="true" />
        {PATH.map((item, i) => <Stop key={item.y} p={p} i={i} item={item} />)}
      </ol>
    </section>
  );
}

const NUMBERS = [
  { n: 152, l: "Spiele für PSG" },
  { n: 39, l: "Tore für PSG" },
  { n: 37, l: "Vorlagen für PSG" },
  { n: 13, l: "Titel mit PSG" },
  { n: 28, l: "Länderspiele" },
];

function Count({ p, n, l, i }: { p: MotionValue<number>; n: number; l: string; i: number }) {
  const v = useTransform(p, [0.1 + i * 0.05, 0.55 + i * 0.05], [0, n]);
  const [val, setVal] = useState(0);
  useMotionValueEvent(v, "change", x => setVal(Math.round(x)));
  return <div><strong>{val}</strong><span>{l}</span></div>;
}

export function BarcolaNumbers() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "center center"] });
  return (
    <section ref={ref} className="bc-numbers" aria-label="Zahlen">
      <div className="bc-numbers-grid">{NUMBERS.map((x, i) => <Count key={x.l} p={p} i={i} {...x} />)}</div>
      <p className="bc-source">Bilanz bei Paris Saint-Germain und Länderspiele laut Verein, Stand Wechsel im Sommer 2026.</p>
    </section>
  );
}
