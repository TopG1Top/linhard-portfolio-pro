"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { useRef } from "react";
import { PageIntro } from "@/components/page-intro";
import { orderedProjects, projects, type Project } from "@/lib/projects";
import { site } from "@/lib/site";

function linkFor(p: Project) {
  if (p.demo) return { href: p.demo, label: "Demo öffnen", ext: p.demo.startsWith("http") };
  if (p.github) return { href: p.github, label: "Quellcode ansehen", ext: true };
  return { href: `mailto:${site.email}?subject=${encodeURIComponent(`Einblick anfragen: ${p.title}`)}`, label: "Einblick anfragen", ext: false };
}

function Row({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clipPath = useTransform(p, [0.05, 0.4], ["inset(18% 12% 18% 12% round 3px)", "inset(0% 0% 0% 0% round 3px)"]);
  const scale = useTransform(p, [0, 1], [1.2, 1]);
  const y = useTransform(p, [0, 1], ["-6%", "6%"]);
  const link = linkFor(project);
  return (
    <article ref={ref} className={`works-row ${i % 2 ? "works-row--flip" : ""}`}>
      <motion.div className="works-media" style={{ clipPath }}>
        {project.placeholder
          ? <div className="works-private"><LockKeyhole strokeWidth={1} /><span>Privates Projektkonzept</span></div>
          : <motion.img src={project.image.src} alt={project.image.alt} loading="lazy" style={{ scale, y }} />}
      </motion.div>
      <div className="works-copy">
        <p className="works-meta">{project.category}, {project.year}</p>
        <h2>{project.title}</h2>
        <p className="works-impact">{project.impact}</p>
        <p className="works-blurb">{project.blurb}</p>
        <ul>{project.highlights.map(h => <li key={h}>{h}</li>)}</ul>
        <p className="works-tech">{project.tech.join(", ")}</p>
        <a className="hall-link" href={link.href} {...(link.ext ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label} <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const built = projects.filter(p => !p.placeholder).length;
  const concepts = projects.filter(p => p.placeholder).length;
  return (
    <div className="subpage">
      <PageIntro
        eyebrow="Arbeiten"
        title="Projekte mit echter Funktion, nicht nur Oberfläche."
        description={`Von Games und Live-Dashboards bis zu einer verschlüsselten Privacy-PWA. ${built} umgesetzte Arbeiten und ${concepts} private Projektkonzepte, jedes zeigt eine andere Seite meines Engineerings.`}
      />
      <div className="works">{orderedProjects.map((p, i) => <Row key={p.title} project={p} i={i} />)}</div>
      <div className="works-end">
        <p>Mehr Code liegt auf GitHub.</p>
        <a className="hall-link" href={site.github} target="_blank" rel="noreferrer">Alle Repositories <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
