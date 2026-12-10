"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { featuredProjects } from "@/lib/projects";
import { projectScenes } from "@/lib/project-scenes";
import { ProjectInstrument } from "@/components/project-visuals";
import { site } from "@/lib/site";
import { useMedia } from "./use-media";
import { useEnter } from "./use-enter";

export function projectHref(index: number) {
  const { demo, github, title } = featuredProjects[index];
  return {
    href: demo || github || `mailto:${site.email}?subject=${encodeURIComponent(title)}`,
    label: demo ? "Demo öffnen" : github ? "Quellcode ansehen" : "Einblick anfragen",
    external: Boolean(demo?.startsWith("http") || github),
  };
}

const WINDOWS: [number, number, number, number][] = [[0.31, 0.36, 0.49, 0.52], [0.53, 0.57, 0.7, 0.73], [0.74, 0.78, 1.1, 1.2]];

function Scene({ p, i, title, body }: { p: MotionValue<number>; i: number; title: string; body: string }) {
  const w = WINDOWS[i];
  const opacity = useTransform(p, w, [0, 1, 1, i === 2 ? 1 : 0]);
  const y = useTransform(p, w, [28, 0, 0, i === 2 ? 0 : -18]);
  return (
    <motion.div className="exhibit-scene" style={{ opacity, y }}>
      <h3>{title.replace(/\.$/, "")}</h3>
      <p>{body}</p>
    </motion.div>
  );
}

function Tick({ p, i }: { p: MotionValue<number>; i: number }) {
  const w = WINDOWS[i];
  const scaleX = useTransform(p, [w[0], w[2]], [0, 1]);
  return <span><motion.i style={{ scaleX }} /></span>;
}

/**
 * One exhibit, one pinned room.
 * Act 1: the rendered object fills the screen, then the frame closes around it.
 * Act 2: the object dissolves into its working instrument, driven by the same scroll.
 * Act 3: three short scenes explain how it is built.
 */
export function Exhibit({ index, number, lead }: { index: number; number: string; lead: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const mobile = useMedia("(max-width: 860px)");
  const project = featuredProjects[index];
  const scenes = projectScenes[index];
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const framed = mobile ? "inset(44% 5% 7% 5% round 4px)" : "inset(12% 5% 12% 49% round 4px)";
  const clipPath = useTransform(p, [0.02, 0.22], ["inset(0% 0% 0% 0% round 0px)", framed]);
  const imgScale = useTransform(p, [0, 0.24], [1.18, 1]);
  const imgOpacity = useTransform(p, [0.22, 0.31], [1, 0]);
  const shade = useTransform(p, [0, 0.12, 0.22], [0.15, 0.45, 0]);
  const instOpacity = useTransform(p, [0.23, 0.31], [0, 1]);
  const inst = useTransform(p, [0.3, 0.97], [0, 1]);
  const headOpacity = useTransform(p, [0.03, 0.12], [0, 1]);
  const titleY = useTransform(p, [0.02, 0.15], ["108%", "0%"]);
  const sweep = useTransform(p, [0.04, 0.24], ["-60%", "160%"]);
  const enter = useEnter(ref);
  const leadOpacity = useTransform(p, [0.1, 0.18, 0.26, 0.3], [0, 1, 1, 0]);
  const railOpacity = useTransform(p, [0.26, 0.32], [0, 1]);
  const link = projectHref(index);

  return (
    <section ref={ref} className="exhibit" id={`project-${index + 1}`} aria-labelledby={`exhibit-${index}`}>
      <motion.div className="exhibit-stage" style={enter}>
        <motion.div className="exhibit-window" style={reduced ? { clipPath: framed } : { clipPath }}>
          <motion.img className="exhibit-object" src={project.image.src} alt={project.image.alt} loading="lazy"
            style={reduced ? { opacity: 0 } : { scale: imgScale, opacity: imgOpacity }} />
          <motion.div className="exhibit-shade" style={{ opacity: shade }} aria-hidden="true" />
          {!reduced && <motion.i className="exhibit-sweep" style={{ x: sweep }} aria-hidden="true" />}
          <motion.div className="exhibit-instrument folio-frame" style={reduced ? undefined : { opacity: instOpacity }}>
            <ProjectInstrument index={index} progress={inst} />
          </motion.div>
        </motion.div>

        <div className="exhibit-copy">
          <header>
            <motion.p className="exhibit-meta" style={reduced ? undefined : { opacity: headOpacity }}><span className="exhibit-number">{number}</span>{project.category}, {project.year}</motion.p>
            <h2 id={`exhibit-${index}`} className="mask-title"><motion.span style={reduced ? undefined : { y: titleY }}>{project.title}</motion.span></h2>
          </header>
          <div className="exhibit-scenes">
            <motion.p className="exhibit-lead" style={reduced ? { opacity: 0 } : { opacity: leadOpacity }}>{lead}</motion.p>
            {scenes.map((s, i) => <Scene key={i} p={p} i={i} title={s.title} body={s.body} />)}
          </div>
          <motion.div className="exhibit-rail" style={reduced ? undefined : { opacity: railOpacity }}>
            <div className="exhibit-ticks" aria-hidden="true">{[0, 1, 2].map(i => <Tick key={i} p={p} i={i} />)}</div>
            <a className="hall-link" href={link.href} {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label} <ArrowUpRight size={16} aria-hidden="true" /></a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
