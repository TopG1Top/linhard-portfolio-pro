"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useCommands, type Line } from "./terminal-core";
import { useEnter } from "./use-enter";


/** A fictional session in Linhard's own isolated lab. Nothing here touches a real system. */
const SESSION: Line[] = [
  { t: "ssh linhard@lab.local", kind: "cmd" },
  { t: "Verbunden mit lab.local · isoliertes Testnetz · nur eigene Systeme", kind: "dim" },
  { t: "scan --range 10.0.0.0/28 --own-lab", kind: "cmd" },
  { t: "10.0.0.2   web       443/tcp   offen", kind: "out" },
  { t: "10.0.0.3   api      8080/tcp   offen", kind: "out" },
  { t: "10.0.0.5   db       5432/tcp   gefiltert", kind: "out" },
  { t: "10.0.0.9   backup     22/tcp   offen", kind: "out" },
  { t: "audit --headers https://lab.local", kind: "cmd" },
  { t: "✗ Content-Security-Policy fehlt", kind: "bad" },
  { t: "✗ Strict-Transport-Security fehlt", kind: "bad" },
  { t: "✗ Admin-Login ohne Rate-Limit", kind: "bad" },
  { t: "harden --apply csp,hsts,rate-limit", kind: "cmd" },
  { t: "✓ 3 Regeln gesetzt, Dienst neu gestartet", kind: "ok" },
  { t: "verify vault.cvault", kind: "cmd" },
  { t: "PBKDF2-SHA256 · 240 000 Iterationen · AES-GCM 256", kind: "out" },
  { t: "✓ Integrität bestätigt", kind: "ok" },
  { t: "report --export lab-2026.pdf", kind: "cmd" },
  { t: "✓ Bericht erstellt · 0 offene Befunde", kind: "ok" },
];

const NODES = [
  { id: "web", x: 22, y: 26, at: 3 },
  { id: "api", x: 70, y: 22, at: 4 },
  { id: "db", x: 78, y: 70, at: 5 },
  { id: "backup", x: 26, y: 74, at: 6 },
];

/** The console: scroll replays a full lab session, then the prompt is yours. */
export function HallConsole() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const enter = useEnter(ref);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const total = useMemo(() => SESSION.reduce((n, l) => n + l.t.length, 0), []);
  const [chars, setChars] = useState(reduced ? total : 0);
  useMotionValueEvent(p, "change", v => { if (!reduced) setChars(Math.round(Math.min(1, Math.max(0, (v - 0.04) / 0.74)) * total)); });
  const hardening = useTransform(p, [0.55, 0.78], [0, 1]);
  const [pct, setPct] = useState(0);
  useMotionValueEvent(hardening, "change", v => setPct(Math.round(v * 100)));

  // Which session lines are visible, and how far the current one is typed.
  const typed: Line[] = [];
  let left = chars;
  for (const line of SESSION) {
    if (left <= 0) break;
    typed.push({ ...line, t: line.t.slice(0, left) });
    left -= line.t.length;
  }
  const done = chars >= total;
  const activeLine = typed.length - 1;

  const [history, setHistory] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [cleared, setCleared] = useState(false);
  const run = useCommands();
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight }); }, [chars, history]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const out = run(input);
    if (out === "clear") { setHistory([]); setCleared(true); }
    else setHistory(h => [...h, { t: input, kind: "cmd" } as Line, ...out].slice(-40));
    setInput("");
  }

  return (
    <section ref={ref} id="konsole" className="console" aria-labelledby="console-title">
      <motion.div className="console-stage" style={enter}>
        <div className="console-side">
          <p className="console-kicker">Live aus dem Labor</p>
          <h2 id="console-title" className="mask-title"><span>Die Konsole</span></h2>
          <p className="console-text">Eine komplette Sitzung in meinem isolierten Testnetz: finden, verstehen, härten, dokumentieren. Scroll spielt sie ab. Danach gehört der Prompt dir.</p>
          <div className="console-map" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              {NODES.map(n => <line key={n.id} x1="50" y1="50" x2={n.x} y2={n.y} className={typed.length > n.at ? "is-live" : ""} />)}
              <circle cx="50" cy="50" r="6" className="console-core" />
              {NODES.map(n => (
                <g key={n.id} className={typed.length > n.at ? (n.id === "db" ? "is-filtered" : "is-live") : ""}>
                  <circle cx={n.x} cy={n.y} r="3.4" />
                  <text x={n.x} y={n.y + 9}>{n.id}</text>
                </g>
              ))}
            </svg>
            <span className="console-sweep" />
          </div>
          <div className="console-meter">
            <span>Systemhärtung</span><strong>{pct}%</strong>
            <div><motion.i style={{ scaleX: hardening }} /></div>
          </div>
        </div>

        <div className="term" onClick={() => done && inputRef.current?.focus()}>
          <div className="term-bar"><i /><i /><i /><span>linhard@lab: ~</span><span className="term-status">{done ? "interaktiv" : "wiedergabe"}</span></div>
          <div className="term-body" ref={bodyRef} data-lenis-prevent>
            {!cleared && typed.map((l, i) => (
              <div key={i} className={`term-line term-${l.kind ?? "out"}`}>
                {l.kind === "cmd" && <span className="term-prompt">❯</span>}{l.t}
                {i === activeLine && !done && <span className="term-caret" />}
              </div>
            ))}
            {done && !cleared && <div className="term-line term-dim term-gap">Sitzung beendet. Tippe help.</div>}
            {history.map((l, i) => <div key={`h${i}`} className={`term-line term-${l.kind ?? "out"}`}>{l.kind === "cmd" && <span className="term-prompt">❯</span>}{l.t}</div>)}
            {done && (
              <form className="term-input" onSubmit={submit}>
                <span className="term-prompt">❯</span>
                <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} aria-label="Befehl eingeben" autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="help" />
              </form>
            )}
          </div>
          <div className="term-scan" aria-hidden="true" />
        </div>
      </motion.div>
    </section>
  );
}
