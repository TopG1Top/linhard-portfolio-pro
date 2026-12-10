"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import { ProjectInstrument } from "@/components/project-visuals";
import { CyberVault } from "@/components/cyber-vault";
import { HackingExperience } from "@/components/hacking-experience";
import { PrivateDossier } from "@/components/private-projects";

const works = [
  { title: "Calc Private Vault", text: "Ein Taschenrechner mit einem zweiten Zugang. Hinter der PIN liegen private Fotos und Videos, lokal verschlüsselt und als Backup exportierbar." },
  { title: "CityPulse", text: "Eine Stadt suchen und Wetter, Luftqualität und Karte gemeinsam lesen." },
  { title: "Luxe Noir", text: "Roulette, Blackjack und Slots als Browserstudie. Gespielt wird mit virtuellem Guthaben." },
  { title: "Swiss Grade Engine", text: "Welche Note brauche ich in der nächsten Prüfung? Der Rechner berücksichtigt die Gewichtung und die Schweizer Notenskala." },
  { title: "Shooterball", text: "Ein Arcade-Spiel mit fünf Leveln, einem Boss und einem Endlosmodus, direkt im Browser." },
  { title: "FC Brugg", text: "Ergebnisse und Torschützen der ersten Mannschaft und der Junioren B1 auf einen Blick." },
  { title: "Portfolio OS", text: "Ein Portfolio zum Bedienen. Projekte öffnen sich in eigenen Fenstern auf einem kleinen Desktop." },
  { title: "SIGNAL", text: "Eine Weltkarte für Ereignisse aus Politik, Wirtschaft und IT. Karte und Zeitachse machen die fiktiven Beispieldaten der Demo erkundbar." }
];

function ProjectView({ index }: { index: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 27 });
  const still = useMotionValue(0.5);
  return (
    <div ref={frame} className="folio-frame story-in-view">
      <ProjectInstrument index={index} progress={reduced ? still : progress} />
    </div>
  );
}

function ProjectLink({ index }: { index: number }) {
  const { demo, github, title } = featuredProjects[index];
  const href = demo || github || `mailto:${site.email}?subject=${encodeURIComponent(title)}`;
  return <a className="folio-link" href={href}>{demo ? "Demo öffnen" : github ? "Quellcode ansehen" : "Einblick anfragen"} <ArrowUpRight size={17} /></a>;
}

function FeaturedWork({ index }: { index: number }) {
  const project = featuredProjects[index];
  return (
    <article className="folio-feature" id={`project-${index + 1}`}>
      <div className="folio-feature-copy">
        <small>{project.category} · {project.year}</small>
        <h3>{works[index].title}</h3>
        <p>{works[index].text}</p>
        <ProjectLink index={index} />
      </div>
      <ProjectView index={index} />
    </article>
  );
}

const archive = [1, 2, 3, 4, 5, 6];

function Archive() {
  const [opened, setOpened] = useState<number | null>(null);
  useEffect(() => {
    function followHash() {
      const index = archive.find(i => window.location.hash === `#project-${i + 1}`);
      if (index !== undefined) setOpened(index);
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);
  return (
    <section className="folio-archive folio-wrap" aria-labelledby="archive-title">
      <h2 id="archive-title">Projektarchiv</h2>
      {archive.map(index => {
        const expanded = opened === index;
        return (
          <article key={index} id={`project-${index + 1}`}>
            <h3><button type="button" aria-expanded={expanded} aria-controls={`detail-${index}`}
              onClick={() => setOpened(expanded ? null : index)}>
              <span>{works[index].title}</span><small>{featuredProjects[index].category}</small><Plus size={21} />
            </button></h3>
            <div id={`detail-${index}`} hidden={!expanded}>
              {expanded && <div className="folio-archive-detail">
                <ProjectView index={index} />
                <div><p>{works[index].text}</p><small>{featuredProjects[index].tech.slice(0,3).join(" / ")}</small><ProjectLink index={index} /></div>
              </div>}
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="folio">
      <section className="folio-hero" aria-labelledby="folio-name">
        <img className="folio-cover" src={featuredProjects[0].image.src} alt="" fetchPriority="high" />
        <div className="folio-intro">
          <small>Applikationsentwicklung · Schweiz</small>
          <h1 id="folio-name">Linhard<br/><em>Zejneli</em></h1>
          <a className="folio-link" href="#selected">Arbeiten entdecken <ArrowDown size={16}/></a>
        </div>
        <a className="folio-credit" href="#project-1">Calc Private Vault <ArrowUpRight size={15}/></a>
      </section>

      <section id="selected" className="folio-selected folio-wrap">
        <h2>Ausgewählte Arbeiten</h2>
        <FeaturedWork index={0} />
        <FeaturedWork index={7} />
      </section>
      <PrivateDossier index={0} position={3}/>
      <CyberVault position={4}/>
      <HackingExperience/>
      <Archive/>
      <PrivateDossier index={1} position={11}/>

      <section id="profil" className="folio-profile folio-wrap">
        <h2>Profil</h2>
        <div><p>Ich bin Linhard Zejneli, Applikationsentwickler in Ausbildung mit Berufsmaturität Wirtschaft. In meinen Projekten beschäftige ich mich mit lokalen Daten, Karten und der Frage, wie sich komplexe Werkzeuge einfacher bedienen lassen.</p>
          <p>Aus dem Leistungsfussball kenne ich die Verantwortung als Captain. Auch bei der Entwicklung arbeite ich gern im Team.</p>
          <div className="folio-links"><a className="folio-link" href="/about">Über mich <ArrowUpRight size={16}/></a><a className="folio-link" href={site.cvUrl}>Lebenslauf <ArrowUpRight size={16}/></a></div>
        </div>
      </section>
      <footer className="folio-footer folio-wrap">
        <h2>Kontakt</h2><a className="folio-mail" href={`mailto:${site.email}`}>{site.email}<ArrowUpRight/></a>
        <div className="folio-colophon"><span>© Linhard Zejneli</span><nav aria-label="Weitere Links"><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a></nav></div>
      </footer>
    </div>
  );
}
