"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type Project } from "@/lib/projects";
import { site } from "@/lib/site";
import { ProjectInstrument } from "@/components/project-visuals";
import { CyberVault } from "@/components/cyber-vault";
import { HackingExperience } from "@/components/hacking-experience";

const descriptions = [
  "Ein Rechner mit einem privaten, lokal verschlüsselten Medienbereich. Mit Alben, automatischer Sperre und verschlüsselten Backups.",
  "Eine Stadtsuche verbindet Karte, Wetter und Luftqualität zu einer gemeinsamen Übersicht.",
  "Roulette, Blackjack und Slots als interaktive Browserstudie. Ein Simulator ohne Echtgeld.",
  "Gewichtete Noten berechnen, Ziele planen und verschiedene Szenarien für die nächste Prüfung vergleichen.",
  "Ein Arcade-Spiel im Browser. Fünf Level, ein Boss und ein eigener Spielmodus ohne Ende.",
  "Resultate und Torschützen des FC Brugg in einer übersichtlichen Anwendung für Fans und Staff.",
  "Ein Portfolio als kleiner Desktop mit Fenstern, Dock und eigenen Anwendungen.",
  "Globale Ereignisse auf einer Karte erkunden und Zusammenhänge über Zeit nachvollziehen. Die öffentliche Demo nutzt synthetische Beispieldaten.",
];
function Work({index, large=false}:{index:number;large?:boolean}) {
  const ref=useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
  const progress=useSpring(scrollYProgress,{stiffness:70,damping:28});
  const project:Project=featuredProjects[index];
  const href=project.demo||project.github||`mailto:${site.email}?subject=${encodeURIComponent(project.title)}`;
  return <article ref={ref} id={`project-${index+1}`} className={`edition-work ${large?"edition-work-large":""}`}>
    <div className="edition-work-visual story-in-view"><ProjectInstrument index={index} progress={reduced?scrollYProgress:progress}/></div>
    <div className="edition-work-caption"><div><span className="edition-meta">{project.category} · {project.year}</span><h3>{project.title.replace("ULTRAKRASS ","").replace(" (HTML5)","").replace(" (CH)","")}</h3></div><a href={href} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noreferrer":undefined} aria-label={`${project.title} ${project.demo?"öffnen":project.github?"Code ansehen":"anfragen"}`}><ArrowUpRight/></a></div>
    <p>{descriptions[index]}</p><div className="edition-tech">{project.tech.slice(0,3).join(" / ")}</div>
  </article>;
}
export default function HomePage(){
 const reduced=useReducedMotion();
 return <div className="edition">
  <section className="edition-hero"><div className="edition-hero-top"><span>Applikationsentwicklung</span><span>Schweiz</span></div><motion.h1 initial={reduced?false:{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:1,ease:[.22,1,.36,1]}}>Linhard<br/><em>Zejneli</em><span className="edition-name-dot">.</span></motion.h1><div className="edition-hero-bottom"><p>Ich entwickle Anwendungen für das Web.<br/>Von der ersten Idee bis ins Detail.</p><a href="#selected">Ausgewählte Arbeiten <span>↓</span></a></div></section>
  <section id="selected" className="edition-works"><header className="edition-section-heading"><h2>Arbeiten</h2><span>2025 / 2026</span></header><Work index={0} large/><Work index={7} large/></section>
  <section id="private-1" className="edition-private"><span className="edition-meta">Kali Linux / Private Studie</span><h2>AEGIS<br/><em>Security Lab</em></h2><div><p>Ein Konzept für ein isoliertes Security-Lab. Eigene Testsysteme, nachvollziehbare Prüfabläufe und eine klare Eingrenzung des Untersuchungsbereichs.</p><a href={`mailto:${site.email}?subject=AEGIS%20Security%20Lab`}>Persönlichen Einblick anfragen <ArrowUpRight size={18}/></a></div></section>
  <div className="edition-security"><CyberVault position={4}/><HackingExperience/></div>
  <section className="edition-works edition-more"><header className="edition-section-heading"><h2>Weitere Projekte</h2><span>Web / Software / Experimente</span></header><div className="edition-grid">{[1,2,3,4,5,6].map(index=><Work key={index} index={index}/>)}</div></section>
  <section id="private-2" className="edition-nexus"><span className="edition-meta">Architekturstudie</span><h2>NEXUS Application Platform</h2><p>Ein privates Full-Stack-Konzept mit Rollen, Workflows und Hintergrundaufgaben. App, Geschäftslogik und Datenhaltung werden als zusammenhängendes System entwickelt.</p><a href={`mailto:${site.email}?subject=NEXUS`}>Über das Projekt sprechen <ArrowUpRight size={18}/></a></section>
  <section id="profil" className="edition-profile"><span className="edition-meta">Über mich</span><h2>Komplexität darf bleiben<br/><em>Verwirrung nicht</em></h2><div className="edition-profile-columns"><p>Ich bin Linhard Zejneli, Applikationsentwickler in Ausbildung mit Berufsmaturität Wirtschaft. Mich interessiert, wie aus einer technischen Aufgabe eine verständliche Anwendung wird.</p><div><p>Ich arbeite an Web-Anwendungen, datenbasierten Werkzeugen und interaktiven Experimenten. Leistungsfussball und meine Erfahrung als Captain prägen dabei meinen Umgang mit Verantwortung und Zusammenarbeit.</p><a href="/about">Mehr über mich <ArrowUpRight size={18}/></a><a href={site.cvUrl}>Lebenslauf <ArrowUpRight size={18}/></a></div></div></section>
  <footer className="edition-footer"><span className="edition-meta">Kontakt</span><h2>Was hast du vor?</h2><a className="edition-email" href={`mailto:${site.email}`}>{site.email} <ArrowUpRight/></a><div className="edition-footer-bottom"><span>© {new Date().getFullYear()} Linhard Zejneli</span><div><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a></div></div></footer>
 </div>;
}
