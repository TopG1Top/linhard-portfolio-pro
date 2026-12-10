"use client";

import { motion } from "framer-motion";
import { heading } from "@/lib/typography";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Sub-page opening: the headline rises line by line out of a mask, then the description settles. */
export function PageIntro({ eyebrow, title, description }: { index?: string; eyebrow: string; title: string; description: string }) {
  const words = heading(title).split(" ");
  return (
    <header className="page-intro">
      <motion.p className="page-intro-eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8, ease: EASE }}>{eyebrow}</motion.p>
      <h1 aria-label={heading(title)}>
        {words.map((w, i) => (
          <span key={i} className="page-intro-word" aria-hidden="true">
            <motion.span initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: .08 + i * .055, ease: EASE }}>{w}</motion.span>
          </span>
        ))}
      </h1>
      <motion.p className="page-intro-text" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .5, ease: EASE }}>{description}</motion.p>
    </header>
  );
}
