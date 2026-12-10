"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "@/components/logo-mark";
import { site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const home = pathname === "/" || pathname === "/index.html";
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  useMotionValueEvent(scrollY, "change", y => {
    const prev = scrollY.getPrevious() ?? 0;
    const nextHidden = y > 160 && y > prev + 2 ? true : y < prev - 2 ? false : hidden;
    if (nextHidden !== hidden) setHidden(nextHidden);
    const nextSolid = y > 40;
    if (nextSolid !== solid) setSolid(nextSolid);
  });

  const links = home
    ? [["#selected", "Arbeiten"], ["#archiv", "Archiv"], ["#cybersecurity", "Cybersecurity"], ["#profil", "Profil"]]
    : [["/projects", "Arbeiten"], ["/experience", "Erfahrung"], ["/skills", "Skills"], ["/about", "Profil"]];

  return (
    <motion.header
      className={`nav ${solid ? "nav--solid" : ""}`}
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href="/" className="nav-brand" aria-label={`${site.name}, Startseite`}>
        <LogoMark /><span>Linhard Zejneli</span>
      </Link>
      <nav aria-label="Hauptnavigation">
        {links.map(([href, label]) => href.startsWith("#") ? <a key={href} href={href}>{label}</a> : <Link key={href} href={href}>{label}</Link>)}
        <Link href="/geheim" className="nav-secret"><i aria-hidden="true" />Geheim</Link>
        <a className="nav-contact" href={`mailto:${site.email}`}>Kontakt <ArrowUpRight aria-hidden="true" size={14} /></a>
      </nav>
      {home && <motion.span className="nav-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />}
    </motion.header>
  );
}
