"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** The spine is drawn as the reader moves through the years. */
export function Timeline({ items }: { items: { role: string; company: string; period: string; points: string[] }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} className="tl">
      <div className="tl-spine" aria-hidden="true"><motion.i style={{ scaleY }} /></div>
      {items.map(e => (
        <article key={e.role} className="tl-item">
          <p className="tl-period">{e.period}</p>
          <div>
            <h2>{e.role}</h2>
            <p className="tl-company">{e.company}</p>
            <ul>{e.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}
