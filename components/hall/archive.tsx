"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { featuredProjects } from "@/lib/projects";
import { projectScenes } from "@/lib/project-scenes";
import { ProjectInstrument } from "@/components/project-visuals";
import { site } from "@/lib/site";
import { projectHref } from "./exhibit";
import { useLenis } from "@/components/smooth-scroll";
import { useEnter } from "./use-enter";

export const archiveItems = [
  { index: 1, title: "CityPulse", text: "Eine Stadt suchen und Wetter, Luftqualität und Karte gemeinsam lesen." },
  { index: 2, title: "Luxe Noir", text: "Roulette, Blackjack und Slots als Browserstudie. Gespielt wird mit virtuellem Guthaben." },
  { index: 3, title: "Swiss Grade Engine", text: "Welche Note brauche ich in der nächsten Prüfung? Der Rechner kennt Gewichtung und Schweizer Skala." },
  { index: 4, title: "Shooterball", text: "Ein Arcade-Spiel mit fünf Leveln, einem Boss und einem Endlosmodus, direkt im Browser." },
  { index: 5, title: "FC Brugg", text: "Ergebnisse und Torschützen der ersten Mannschaft und der Junioren B1 auf einen Blick." },
  { index: 6, title: "Portfolio OS", text: "Ein Portfolio zum Bedienen. Projekte öffnen sich in eigenen Fenstern auf einem kleinen Desktop." },
];

const ARCHIVE_IDX = new Set<number>(archiveItems.map(item => item.index));

function Card({ item, i, p, onOpen }: { item: typeof archiveItems[number]; i: number; p: MotionValue<number>; onOpen: () => void }) {
  const project = featuredProjects[item.index];
  const center = (i + 0.5) / archiveItems.length;
  const imgX = useTransform(p, [center - 0.5, center + 0.5], ["-9%", "9%"]);
  return (
    <article className="vault-card" id={`project-${item.index + 1}`}>
      <button type="button" onClick={onOpen} aria-label={`${item.title} ansehen`} data-cursor="Öffnen"
        onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--tx", String((e.clientX - r.left) / r.width - .5)); e.currentTarget.style.setProperty("--ty", String((e.clientY - r.top) / r.height - .5)); }}
        onPointerLeave={e => { e.currentTarget.style.setProperty("--tx", "0"); e.currentTarget.style.setProperty("--ty", "0"); }}>
        <div className="vault-card-media"><motion.img src={project.image.src} alt={project.image.alt} loading="lazy" style={{ x: imgX }} /></div>
        <div className="vault-card-copy">
          <span className="vault-card-cat">{project.category}<span>{project.year}</span></span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <span className="vault-card-open">Ansehen <ArrowUpRight size={15} aria-hidden="true" /></span>
        </div>
      </button>
    </article>
  );
}

function Viewer({ item, onClose }: { item: typeof archiveItems[number]; onClose: () => void }) {
  const project = featuredProjects[item.index];
  const reduced = useReducedMotion();
  const progress = useMotionValue(reduced ? 1 : 0);
  const [scene, setScene] = useState(0);
  const link = projectHref(item.index);
  const lenis = useLenis();
  useEffect(() => {
    lenis?.stop();
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", close);
    const off = progress.on("change", v => setScene(Math.min(2, Math.floor(v * 3))));
    const run = reduced ? undefined : animate(progress, 1, { duration: 9, ease: [0.45, 0, 0.2, 1], delay: 0.5 });
    return () => { lenis?.start(); window.removeEventListener("keydown", close); off(); run?.stop(); };
  }, [lenis, onClose, progress, reduced]);
  const step = (i: number) => animate(progress, i / 3 + 0.17, { duration: 1.2, ease: [0.22, 1, 0.36, 1] });
  const s = projectScenes[item.index][scene];
  return (
    <motion.div className="viewer" role="dialog" aria-modal="true" aria-label={item.title}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .35 } }}
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div className="viewer-panel" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}>
        <button className="viewer-close" type="button" onClick={onClose} aria-label="Schliessen" autoFocus><X size={20} /></button>
        <div className="viewer-copy">
          <p className="exhibit-meta">{project.category}, {project.year}</p>
          <h2>{item.title}</h2>
          <AnimatePresence mode="wait">
            <motion.div key={scene} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .4 }}>
              <h3>{s.title.replace(/\.$/, "")}</h3>
              <p>{s.body}</p>
            </motion.div>
          </AnimatePresence>
          <div className="viewer-steps">{projectScenes[item.index].map((_, i) => <button key={i} type="button" aria-current={scene === i ? "step" : undefined} onClick={() => step(i)}>Szene {i + 1}</button>)}</div>
          <p className="viewer-tech">{project.tech.join(", ")}</p>
          <a className="hall-link" href={link.href} {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="viewer-instrument folio-frame"><ProjectInstrument index={item.index} progress={progress} /></div>
      </motion.div>
    </motion.div>
  );
}

/** The remaining exhibits sit along one long wall. Vertical scroll walks the wall sideways. */
export function HallArchive() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0.04, 0.96], [0, -distance]);
  const bar = useTransform(p, [0.04, 0.96], [0, 1]);
  const reduced = useReducedMotion();
  const enter = useEnter(ref);
  // The wall leans into fast scrolling and straightens when you stop.
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const skew = useTransform(velocity, [-2500, 0, 2500], [5, 0, -5], { clamp: true });

  useLayoutEffect(() => {
    const measure = () => { if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth)); };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  useEffect(() => {
    const follow = () => {
      const m = window.location.hash.match(/^#project-(\d+)$/);
      const idx = m ? Number(m[1]) - 1 : -1;
      if (ARCHIVE_IDX.has(idx)) setOpen(idx);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  const close = useCallback(() => { setOpen(null); if (window.location.hash.startsWith("#project-")) history.replaceState(null, "", window.location.pathname); }, []);
  const item = archiveItems.find(a => a.index === open);
  return (
    <>
      <section ref={ref} id="archiv" className="vault" style={{ height: `calc(100vh + ${distance}px)` }} aria-labelledby="archive-title">
        <motion.div className="vault-stage" style={enter}>
          <motion.div ref={track} className="vault-track" style={reduced ? { x } : { x, skewX: skew }}>
            <div className="vault-intro">
              <h2 id="archive-title">Die lange Wand</h2>
              <p>Sechs weitere Arbeiten, vom Stadt-Dashboard bis zum Arcade-Spiel. Jede lässt sich öffnen und Szene für Szene ansehen.</p>
            </div>
            {archiveItems.map((it, i) => <Card key={it.index} item={it} i={i} p={p} onOpen={() => setOpen(it.index)} />)}
            <div className="vault-outro">
              <p>Ein Exponat fehlt an dieser Wand.</p>
              <a className="hall-link vault-secret" href="/geheim">Zum gesperrten Bereich <ArrowUpRight size={16} aria-hidden="true" /></a>
              <p className="vault-outro-small">Mehr Code liegt auf GitHub.</p>
              <a className="hall-link" href={site.github} target="_blank" rel="noreferrer">Alle Repositories <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </motion.div>
          <div className="vault-progress" aria-hidden="true"><motion.i style={{ scaleX: bar }} /></div>
        </motion.div>
      </section>
      <AnimatePresence>{item && <Viewer key={item.index} item={item} onClose={close} />}</AnimatePresence>
    </>
  );
}
