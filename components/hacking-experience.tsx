"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { site } from "@/lib/site";

const chapters = [
  { label: "Beobachten", title: "Hacking beginnt mit einer Frage", copy: "Was passiert zwischen einer Eingabe und dem Ergebnis? Ich schaue dorthin, wo Systeme ihre Annahmen verstecken." },
  { label: "Verstehen", title: "Muster erkennen bevor sie sichtbar werden", copy: "Logs, Schnittstellen und Berechtigungen erzählen eine Geschichte. Die entscheidende Arbeit ist, sie sorgfältig zu lesen." },
  { label: "Verantworten", title: "Neugier braucht klare Grenzen", copy: "Ich untersuche ausschliesslich eigene oder ausdrücklich freigegebene Umgebungen. Erkenntnisse werden dokumentiert und in bessere Systeme übersetzt." },
];

export function HackingExperience() {
  const ref = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 26, mass: .7 });
  const line = useTransform(progress, [0, .52, .8], [0, 1, 1]);
  const hatY = useTransform(progress, [0, .24, .75, 1], [24, 0, 0, -14]);
  const hatScale = useTransform(progress, [0, .35, 1], [.94, 1, 1.04]);
  const fieldOpacity = useTransform(progress, [0, .28, .82, 1], [.22, .75, .75, .35]);
  useMotionValueEvent(scrollYProgress, "change", value => {
    const next = Math.min(2, Math.floor(Math.min(value, .999) * 3));
    setChapter(current => current === next ? current : next);
  });

  return <section id="hacking" ref={ref} className="hacking-experience" aria-labelledby="hacking-title">
    <div className="hacking-sticky">
      <div className="hacking-grain" aria-hidden="true" />
      <header className="hacking-top"><span>HACKING / ETHICAL PRACTICE</span><span>LINHARD ZEJNELI · SCHWEIZ</span></header>
      <div className="hacking-layout">
        <div className="hacking-art" aria-hidden="true">
          <motion.div className="hacking-field" style={reduced ? {} : { opacity: fieldOpacity }} />
          <motion.svg className="hacking-fedora" viewBox="0 0 620 580" fill="none" role="presentation" style={reduced ? {} : { y: hatY, scale: hatScale }}>
            <defs>
              <linearGradient id="fedoraCrown" x1="180" y1="118" x2="422" y2="379" gradientUnits="userSpaceOnUse"><stop stopColor="#484543"/><stop offset=".44" stopColor="#1c1d1d"/><stop offset="1" stopColor="#090a0b"/></linearGradient>
              <linearGradient id="fedoraBrim" x1="75" y1="368" x2="548" y2="430" gradientUnits="userSpaceOnUse"><stop stopColor="#191a1b"/><stop offset=".5" stopColor="#4d4944"/><stop offset="1" stopColor="#101111"/></linearGradient>
              <linearGradient id="fedoraLight" x1="86" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#d6c5a8" stopOpacity="0"/><stop offset=".5" stopColor="#d6c5a8" stopOpacity=".8"/><stop offset="1" stopColor="#d6c5a8" stopOpacity="0"/></linearGradient>
            </defs>
            <path d="M182 339C194 281 205 197 238 145C253 124 275 123 302 141L341 158C365 153 389 143 408 157C431 176 448 290 454 344L476 382H151L182 339Z" fill="url(#fedoraCrown)" stroke="#777069" strokeOpacity=".45" strokeWidth="2"/>
            <path d="M238 145C262 130 283 143 316 171C349 181 382 153 408 157" stroke="#a0988b" strokeOpacity=".48" strokeWidth="2"/>
            <path d="M191 330C273 350 369 350 451 332L463 369C371 395 263 395 173 368L191 330Z" fill="#101112" stroke="#b8aa96" strokeOpacity=".47" strokeWidth="2"/>
            <path d="M179 362C266 392 374 394 463 366" stroke="#d2bb99" strokeOpacity=".4" strokeWidth="3"/>
            <path d="M158 363C137 370 99 373 73 394C54 409 75 423 114 430C236 454 404 454 525 427C557 420 570 407 548 395C526 383 495 379 467 374C385 402 239 408 158 363Z" fill="url(#fedoraBrim)" stroke="#b2a69a" strokeOpacity=".5" strokeWidth="2"/>
            <path d="M76 406C170 448 453 453 547 407" stroke="#c7b89e" strokeOpacity=".25" strokeWidth="2"/>
            <motion.path d="M80 416H544" stroke="url(#fedoraLight)" strokeWidth="2" style={reduced ? {} : { pathLength: line }} />
          </motion.svg>
          <div className="hacking-art-caption"><span>FIG. 01 / THE OBSERVER</span><span>NEUGIER MIT VERANTWORTUNG</span></div>
        </div>
        <div className="hacking-copy">
          <p className="hacking-kicker">DER BLICK HINTER DIE OBERFLÄCHE</p>
          <h2 id="hacking-title">Hacking<span>mit Haltung</span></h2>
          <div className="hacking-chapter" aria-live="polite" key={chapter}>
            <span>0{chapter + 1} / 03 &nbsp; {chapters[chapter].label}</span>
            <h3>{chapters[chapter].title}</h3>
            <p>{chapters[chapter].copy}</p>
          </div>
          <a className="hacking-contact" href={`mailto:${site.email}?subject=Anfrage%20zu%20Hacking%20und%20Security`}>Über Security sprechen <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <footer className="hacking-bottom"><span>OBSERVE / UNDERSTAND / PROTECT</span><div aria-hidden="true"><motion.i style={{ scaleX: scrollYProgress }} /></div><span>AUTHORISED WORK ONLY</span></footer>
    </div>
  </section>;
}
