"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { site } from "@/lib/site";
import { useEnter } from "./use-enter";

/** The last object in the hall is an open ring: the invitation to start a conversation. */
export function HallFinale() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clipPath = useTransform(p, [0, 0.45], ["circle(9% at 50% 52%)", "circle(80% at 50% 52%)"]);
  const scale = useTransform(p, [0, 0.6], [1.35, 1]);
  const dim = useTransform(p, [0.4, 0.7], [0, 0.62]);
  const copyOpacity = useTransform(p, [0.5, 0.68], [0, 1]);
  const copyY = useTransform(p, [0.5, 0.72], [50, 0]);
  const reduced = useReducedMotion();
  const enter = useEnter(ref);
  const titleY = useTransform(p, [0.48, 0.66], ["108%", "0%"]);
  const ring = useTransform(p, [0, 0.45], [0.2, 1.6]);
  const ringOpacity = useTransform(p, [0, 0.1, 0.4, 0.5], [0, 1, 1, 0]);
  const preOpacity = useTransform(p, [0, 0.12, 0.3], [1, 1, 0]);

  return (
    <>
      <section ref={ref} id="profil" className="finale" aria-labelledby="finale-title">
        <motion.div className="finale-stage" style={enter}>
          <motion.p className="finale-pre" style={{ opacity: reduced ? 0 : preOpacity }}>Am Ende der Halle</motion.p>
          {!reduced && <motion.i className="finale-ring" style={{ scale: ring, opacity: ringOpacity }} aria-hidden="true" />}
          <motion.div className="finale-media" style={reduced ? undefined : { clipPath }}>
            <motion.img src="/linhard-finale-object.png" alt="" loading="lazy" style={reduced ? undefined : { scale }} />
            <motion.div className="finale-dim" style={{ opacity: reduced ? 0.62 : dim }} />
          </motion.div>
          <motion.div className="finale-copy" style={reduced ? undefined : { opacity: copyOpacity, y: copyY }}>
            <h2 id="finale-title" className="mask-title"><motion.span style={reduced ? undefined : { y: titleY }}>Lass uns etwas bauen, das bleibt</motion.span></h2>
            <p>Aus dem Leistungsfussball kenne ich die Verantwortung als Captain. Auch bei der Entwicklung arbeite ich am liebsten im Team: ruhig, genau und bis das Detail stimmt.</p>
            <a className="finale-mail" href={`mailto:${site.email}`}>{site.email}<ArrowUpRight aria-hidden="true" /></a>
            <div className="finale-links">
              <a className="hall-link" href="/about">Über mich <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a className="hall-link" href={site.cvUrl} target="_blank" rel="noreferrer">Lebenslauf <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </motion.div>
        </motion.div>
      </section>
      <footer className="hall-footer">
        <span>© {new Date().getFullYear()} Linhard Zejneli, Schweiz</span>
        <nav aria-label="Weitere Links">
          <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="/impressum">Impressum</a>
          <a href="/datenschutz">Datenschutz</a>
        </nav>
      </footer>
    </>
  );
}
