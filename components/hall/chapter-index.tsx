"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "eingang", label: "Eingang" },
  { id: "selected", label: "Arbeiten" },
  { id: "sicherheit", label: "Sicherheit" },
  { id: "konsole", label: "Konsole" },
  { id: "archiv", label: "Archiv" },
  { id: "profil", label: "Kontakt" },
];

/** A floor plan of the hall: where you are, and a way to walk straight to any room. */
export function ChapterIndex() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight * .5;
      let current = 0;
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= mid) current = i;
      });
      setActive(current);
      setVisible(window.scrollY > window.innerHeight * .6);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <motion.nav className="chapters" aria-label="Kapitel" initial={false}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 16 }} transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? "auto" : "none" }}>
      {CHAPTERS.map((c, i) => (
        <a key={c.id} href={`#${c.id}`} aria-current={active === i ? "location" : undefined} className={active === i ? "is-active" : ""}>
          <span>{c.label}</span><i />
        </a>
      ))}
    </motion.nav>
  );
}
