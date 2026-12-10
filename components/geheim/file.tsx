"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { dossier } from "@/lib/geheim";

const STAMPS = [
  { text: "Geheim", at: 0.28, rot: -11, x: "8%", y: "16%" },
  { text: "Zutritt verboten", at: 0.52, rot: 7, x: "34%", y: "50%" },
  { text: "Nur mit Freigabe", at: 0.76, rot: -5, x: "12%", y: "74%" },
];

function Stamp({ p, s }: { p: MotionValue<number>; s: typeof STAMPS[number] }) {
  const scale = useTransform(p, [s.at, s.at + 0.035, s.at + 0.05], [2.8, 0.94, 1]);
  const opacity = useTransform(p, [s.at, s.at + 0.02], [0, 1]);
  return <motion.span className="gh-stamp" style={{ left: s.x, top: s.y, rotate: s.rot, scale, opacity }}>{s.text}</motion.span>;
}

function Row({ p, i, label, value, redact }: { p: MotionValue<number>; i: number; label: string; value: string; redact: boolean }) {
  const start = 0.06 + i * 0.05;
  const opacity = useTransform(p, [start, start + 0.04], [0, 1]);
  const bar = useTransform(p, [start + 0.06, start + 0.12], [0, 1]);
  return (
    <motion.div className="gh-row" style={{ opacity }}>
      <dt>{label}</dt>
      <dd>{value}{redact && <motion.i className="gh-redact" style={{ scaleX: bar }} aria-hidden="true" />}</dd>
    </motion.div>
  );
}

function Line({ p, i, text }: { p: MotionValue<number>; i: number; text: string }) {
  const start = 0.36 + i * 0.09;
  const opacity = useTransform(p, [start, start + 0.05], [0, 1]);
  const y = useTransform(p, [start, start + 0.06], [14, 0]);
  return <motion.p style={{ opacity, y }}>{text}</motion.p>;
}

/** The file: it fills itself in, then censors itself while you read. */
export function GeheimFile() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [pct, setPct] = useState(0);
  useMotionValueEvent(p, "change", v => setPct(Math.round(Math.min(1, Math.max(0, (v - 0.12) / 0.7)) * 87)));
  const rotateX = useTransform(p, [0, 0.2], [28, 0]);
  const rotateZ = useTransform(p, [0, 0.2, 1], [-6, -1.5, 1]);
  const sheetY = useTransform(p, [0, 0.2], ["14%", "0%"]);
  const shake = useTransform(p, STAMPS.flatMap(s => [s.at + 0.03, s.at + 0.038, s.at + 0.046, s.at + 0.055]), STAMPS.flatMap(() => [0, -7, 5, 0]));
  const flash = useTransform(p, STAMPS.flatMap(s => [s.at + 0.025, s.at + 0.035, s.at + 0.07]), STAMPS.flatMap(() => [0, 0.5, 0]));

  return (
    <section ref={ref} className="gh-file" aria-label="Akte">
      <div className="gh-file-stage">
        <motion.div className="gh-flash" style={{ opacity: reduced ? 0 : flash }} aria-hidden="true" />
        <div className="gh-file-side">
          <p className="gh-small">Die Akte</p>
          <h2>Sie schwärzt sich, während du liest</h2>
          <div className="gh-counter"><strong>{pct}<small>%</small></strong><span>des Inhalts geschwärzt</span></div>
        </div>
        <motion.article className="gh-sheet" style={reduced ? undefined : { rotateX, rotateZ, y: sheetY, x: shake }}>
          <header><span>{dossier.file}</span><span>{dossier.level}</span></header>
          <dl>{dossier.rows.map((r, i) => <Row key={r.label} p={p} i={i} {...r} />)}</dl>
          <div className="gh-lines">{dossier.lines.map((l, i) => <Line key={i} p={p} i={i} text={l} />)}</div>
          <footer><span>Seite 1 von ██</span><span>Kopie Nr. 01</span></footer>
          {STAMPS.map(s => <Stamp key={s.text} p={p} s={s} />)}
        </motion.article>
      </div>
    </section>
  );
}
