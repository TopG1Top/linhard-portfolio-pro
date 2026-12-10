"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const RUN = "M92 930 C80 820 74 720 86 610 C96 520 120 470 170 420 C215 376 262 352 300 336";
const SHOT = "M300 336 L352 44";
const STEPS = [
  { at: [0.0, 0.05, 0.22, 0.27], title: "Breit an der Linie", text: "Er beginnt links, fast an der Seitenlinie. Dort, wo das Feld noch offen ist." },
  { at: [0.27, 0.31, 0.46, 0.5], title: "Tempo", text: "Schnelligkeit, Wendigkeit, Dribbling. Damit geht er ins Eins-gegen-eins." },
  { at: [0.5, 0.54, 0.68, 0.72], title: "Nach innen", text: "Er ist Rechtsfuss und spielt am liebsten links. Also zieht er nach innen, auf den starken Fuss." },
  { at: [0.72, 0.76, 1.1, 1.2], title: "Abschluss", text: "Schuss, Pass oder Lauf in den Strafraum. Der Verteidiger muss raten, und meistens rät er falsch." },
] as const;

function Step({ p, s }: { p: MotionValue<number>; s: typeof STEPS[number] }) {
  const opacity = useTransform(p, [...s.at], [0, 1, 1, s.at[3] > 1 ? 1 : 0]);
  const y = useTransform(p, [...s.at], [26, 0, 0, s.at[3] > 1 ? 0 : -18]);
  return <motion.div className="bc-step" style={{ opacity, y }}><h3>{s.title}</h3><p>{s.text}</p></motion.div>;
}

/** His move, drawn on the pitch: wide on the left, accelerate, cut inside, finish. */
export function BarcolaRun() {
  const ref = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const runP = useTransform(p, [0.04, 0.76], [0, 1]);
  const shotP = useTransform(p, [0.78, 0.86], [0, 1]);
  const net = useTransform(p, [0.85, 0.88, 0.97], [0, 1, 0.35]);
  const trail = useTransform(p, [0.2, 0.5], [0, 1]);
  const [pos, setPos] = useState({ x: 92, y: 930 });
  const [ball, setBall] = useState({ x: 92, y: 930 });

  const place = (r: number, s: number) => {
    const el = path.current;
    if (!el) return;
    const pt = el.getPointAtLength(el.getTotalLength() * r);
    setPos({ x: pt.x, y: pt.y });
    if (s <= 0) setBall({ x: pt.x + 10, y: pt.y - 12 });
    else setBall({ x: 300 + (352 - 300) * s, y: 336 + (44 - 336) * s });
  };
  useMotionValueEvent(runP, "change", r => place(r, shotP.get()));
  useMotionValueEvent(shotP, "change", s => place(runP.get(), s));
  useEffect(() => { if (reduced) place(1, 1); else place(runP.get(), shotP.get()); }, [reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section ref={ref} className="bc-run" aria-label="Sein Lauf">
      <div className="bc-run-stage">
        <div className="bc-run-copy">
          <p className="bc-kicker">Der Lauf</p>
          <div className="bc-steps">{STEPS.map(s => <Step key={s.title} p={p} s={s} />)}</div>
        </div>
        <div className="bc-pitch-wrap">
          <svg className="bc-pitch" viewBox="0 0 680 1000" aria-hidden="true">
            <defs>
              <linearGradient id="bcTurf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15382b" /><stop offset="1" stopColor="#0c1f18" /></linearGradient>
              <linearGradient id="bcTrail" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#d6b88a" stopOpacity="0" /><stop offset="1" stopColor="#d6b88a" /></linearGradient>
            </defs>
            <rect x="0" y="0" width="680" height="1000" fill="url(#bcTurf)" />
            {Array.from({ length: 10 }, (_, i) => <rect key={i} x="0" y={i * 100} width="680" height="50" fill="#ffffff" opacity=".018" />)}
            <g className="bc-lines">
              <rect x="30" y="20" width="620" height="960" />
              <rect x="138" y="20" width="404" height="165" />
              <rect x="248" y="20" width="184" height="55" />
              <path d="M268 185 A 90 90 0 0 0 412 185" />
              <circle cx="340" cy="130" r="3" />
              <path d="M30 980 L650 980" />
              <path d="M250 980 A 90 90 0 0 1 430 980" />
            </g>
            <rect className="bc-goal" x="300" y="8" width="80" height="12" />
            <motion.rect className="bc-net" x="290" y="0" width="100" height="26" style={{ opacity: reduced ? 0.4 : net }} />
            {[[150, 640], [205, 480], [228, 262], [410, 262]].map(([x, y], i) => <g key={i} className="bc-defender"><circle cx={x} cy={y} r="13" /><path d={`M${x - 5} ${y} h10`} /></g>)}
            <path ref={path} d={RUN} fill="none" stroke="none" />
            <motion.path d={RUN} className="bc-trail" style={{ pathLength: reduced ? 1 : runP, opacity: reduced ? 1 : trail }} />
            <motion.path d={SHOT} className="bc-shot" style={{ pathLength: reduced ? 1 : shotP }} />
            <g transform={`translate(${pos.x} ${pos.y})`} className="bc-player"><circle r="19" /><text y="5">29</text></g>
            <circle cx={ball.x} cy={ball.y} r="6" className="bc-ball" />
          </svg>
          <p className="bc-pitch-note">Schematische Darstellung seines typischen Laufwegs</p>
        </div>
      </div>
    </section>
  );
}
