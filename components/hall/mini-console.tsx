"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FormEvent, useEffect, useRef, useState } from "react";
import { useIntroDone } from "@/components/intro-curtain";
import { useCommands, type Line } from "./terminal-core";

const SCRIPT: Line[] = [
  { t: "whoami", kind: "cmd" },
  { t: "linhard zejneli · applikationsentwickler in ausbildung", kind: "out" },
  { t: "ls ~/halle", kind: "cmd" },
  { t: "calc-vault  signal  citypulse  luxe-noir  +6", kind: "out" },
  { t: "scan --self", kind: "cmd" },
  { t: "✓ 0 offene Befunde · alles lokal verschlüsselt", kind: "ok" },
];

/**
 * A live terminal right at the entrance. It introduces Linhard on its own after the
 * curtain lifts, then hands over the prompt. Same commands as the big lab console.
 */
export function MiniConsole({ className = "" }: { className?: string }) {
  const play = useIntroDone();
  const reduced = useReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState(true);
  const [input, setInput] = useState("");
  const run = useCommands();
  const body = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!play) return;
    if (reduced) { setLines(SCRIPT); setTyping(false); return; }
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 1100;
    SCRIPT.forEach((line, i) => {
      if (line.kind === "cmd") {
        for (let c = 1; c <= line.t.length; c++) {
          const slice = line.t.slice(0, c);
          timers.push(setTimeout(() => !cancelled && setLines(prev => [...prev.slice(0, i), { ...line, t: slice }]), t));
          t += 55 + Math.random() * 45;
        }
        t += 260;
      } else {
        timers.push(setTimeout(() => !cancelled && setLines(prev => [...prev.slice(0, i), line]), t));
        t += 420;
      }
    });
    timers.push(setTimeout(() => !cancelled && setTyping(false), t + 200));
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, [play, reduced]);

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" }); }, [lines]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const out = run(input);
    if (out === "clear") setLines([]);
    else setLines(l => [...l, { t: input, kind: "cmd" } as Line, ...out].slice(-30));
    setInput("");
  }

  return (
    <motion.div className={`mini ${className}`} initial={{ opacity: 0, y: 24 }} animate={play ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, delay: .9, ease: [0.22, 1, 0.36, 1] }} onClick={() => !typing && field.current?.focus()}>
      <div className="mini-bar"><i /><i /><i /><span>linhard@halle</span><span className={`mini-dot ${typing ? "" : "is-ready"}`}>{typing ? "läuft" : "bereit"}</span></div>
      <div className="mini-body" ref={body} data-lenis-prevent>
        {lines.map((l, i) => (
          <div key={i} className={`term-line term-${l.kind ?? "out"}`}>
            {l.kind === "cmd" && <span className="term-prompt">❯</span>}{l.t}
            {typing && i === lines.length - 1 && l.kind === "cmd" && <span className="term-caret" />}
          </div>
        ))}
        <AnimatePresence>
          {!typing && (
            <motion.form className="term-input" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <span className="term-prompt">❯</span>
              <input ref={field} value={input} onChange={e => setInput(e.target.value)} aria-label="Befehl eingeben" autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="help tippen" />
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
