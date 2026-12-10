"use client";

import { AnimatePresence, motion, useAnimationControls, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Delete, LockKeyhole } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { vault } from "@/lib/geheim";
import { site } from "@/lib/site";

type State = "idle" | "checking" | "denied" | "locked" | "opening" | "open";

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, "0")).join("");
}

function Door({ state }: { state: State }) {
  const opening = state === "opening" || state === "open";
  const bolts = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg className="gh-door-svg" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <radialGradient id="ghSteel" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#3a3632" /><stop offset=".55" stopColor="#1b1917" /><stop offset="1" stopColor="#0b0a09" /></radialGradient>
        <radialGradient id="ghCore" cx="45%" cy="35%" r="70%"><stop offset="0" stopColor="#4a443d" /><stop offset="1" stopColor="#14120f" /></radialGradient>
      </defs>
      <circle cx="200" cy="200" r="196" fill="#090808" stroke="#3b342c" strokeWidth="2" />
      {Array.from({ length: 72 }, (_, i) => <line key={i} x1="200" y1="8" x2="200" y2={i % 6 ? 16 : 24} stroke={i % 6 ? "#4a4036" : "#b69262"} strokeWidth="1.2" transform={`rotate(${i * 5} 200 200)`} />)}
      {bolts.map(a => (
        <g key={a} transform={`rotate(${a} 200 200)`}>
          <motion.rect x="190" y="26" width="20" height="34" rx="3" fill="#2d2925" stroke="#6b5c49" strokeWidth="1"
            animate={{ y: opening ? 52 : 26 }} transition={{ duration: .5, delay: .05 + (a / 36) * .04, ease: [0.76, 0, 0.24, 1] }} />
        </g>
      ))}
      <circle cx="200" cy="200" r="150" fill="url(#ghSteel)" stroke="#5a4d3e" strokeWidth="2" />
      <circle cx="200" cy="200" r="132" fill="none" stroke="#2c2722" strokeWidth="10" />
      <circle cx="200" cy="200" r="118" fill="none" stroke="#6d5b45" strokeWidth=".8" strokeDasharray="2 6" />
      <motion.g style={{ originX: "200px", originY: "200px" }} animate={{ rotate: opening ? 540 : 0 }} transition={{ duration: 1.6, delay: .45, ease: [0.65, 0, 0.35, 1] }}>
        {[0, 60, 120, 180, 240, 300].map(a => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <rect x="196" y="98" width="8" height="70" rx="4" fill="#4a4038" />
            <circle cx="200" cy="96" r="11" fill="#2a2622" stroke="#b69262" strokeWidth="1.4" />
          </g>
        ))}
        <circle cx="200" cy="200" r="44" fill="url(#ghCore)" stroke="#b69262" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="30" fill="none" stroke="#6b5c49" strokeWidth="1" />
      </motion.g>
      <circle cx="200" cy="200" r="9" className={`gh-door-led gh-door-led--${state}`} />
    </svg>
  );
}

/** The vault: scroll brings the door to you, the keypad decides whether it opens. */
export function GeheimVault() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const doorScale = useTransform(p, [0, 0.6], [0.55, 1]);
  const doorRotate = useTransform(p, [0, 0.6], [-120, 0]);
  const panelOpacity = useTransform(p, [0.45, 0.65], [0, 1]);
  const panelY = useTransform(p, [0.45, 0.7], [50, 0]);

  const [code, setCode] = useState("");
  const [state, setState] = useState<State>("idle");
  const [attempts, setAttempts] = useState(0);
  const [lockLeft, setLockLeft] = useState(0);
  const shake = useAnimationControls();

  // Lockout survives a reload within the session.
  useEffect(() => {
    try {
      const until = Number(sessionStorage.getItem("gh-lock") || 0);
      if (until > Date.now()) { setState("locked"); setLockLeft(Math.ceil((until - Date.now()) / 1000)); }
    } catch { /* storage unavailable */ }
  }, []);
  useEffect(() => {
    if (state !== "locked") return;
    const id = setInterval(() => setLockLeft(s => {
      if (s <= 1) { clearInterval(id); setState("idle"); setAttempts(0); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [state]);

  const submit = useCallback(async (value: string) => {
    if (value.length !== vault.codeLength) return;
    setState("checking");
    const ok = (await sha256(`LZ-GEHEIM:${value}`)) === vault.codeHash;
    await new Promise(r => setTimeout(r, 650));
    if (ok) {
      setState("opening");
      setTimeout(() => setState("open"), reduced ? 100 : 2600);
      return;
    }
    const next = attempts + 1;
    setAttempts(next);
    setCode("");
    if (!reduced) shake.start({ x: [0, -16, 14, -10, 8, -4, 0], transition: { duration: .55 } });
    if (next >= vault.maxAttempts) {
      try { sessionStorage.setItem("gh-lock", String(Date.now() + vault.lockSeconds * 1000)); } catch { /* storage unavailable */ }
      setLockLeft(vault.lockSeconds);
      setState("locked");
    } else setState("denied");
  }, [attempts, reduced, shake]);

  const press = useCallback((key: string) => {
    if (state === "checking" || state === "locked" || state === "opening" || state === "open") return;
    if (key === "del") { setCode(c => c.slice(0, -1)); setState("idle"); return; }
    if (key === "ok") { void submit(code); return; }
    setCode(c => {
      const next = (c + key).slice(0, vault.codeLength);
      if (state === "denied") setState("idle");
      if (next.length === vault.codeLength) setTimeout(() => void submit(next), 180);
      return next;
    });
  }, [code, state, submit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * .5 || r.bottom < window.innerHeight * .5) return;
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") press("del");
      else if (e.key === "Enter") press("ok");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  const status = {
    idle: "Code eingeben",
    checking: "Prüfung läuft",
    denied: `Zugriff verweigert. Noch ${vault.maxAttempts - attempts} ${vault.maxAttempts - attempts === 1 ? "Versuch" : "Versuche"}`,
    locked: `Gesperrt. Neuer Versuch in ${lockLeft} s`,
    opening: "Freigabe erteilt",
    open: "Freigabe erteilt",
  }[state];
  const opened = state === "opening" || state === "open";

  return (
    <section ref={ref} id="tresor" className={`gh-vault gh-vault--${state}`} aria-labelledby="gh-vault-title">
      <div className="gh-vault-stage">
        <div className="gh-vault-glow" aria-hidden="true" />
        <div className="gh-door-wrap">
          <motion.div className="gh-door" style={reduced ? undefined : { scale: doorScale, rotate: doorRotate }}>
            <motion.div className="gh-door-leaf" animate={{ rotateY: state === "open" ? -104 : 0 }} transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}>
              <Door state={state} />
            </motion.div>
            <AnimatePresence>
              {state === "open" && (
                <motion.div className="gh-inside" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: .5 }}>
                  <span>LZ-0X</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div className="gh-panel" style={reduced ? undefined : { opacity: panelOpacity, y: panelY }} animate={shake}>
          <AnimatePresence mode="wait">
            {state !== "open" ? (
              <motion.div key="pad" exit={{ opacity: 0, y: -20, transition: { duration: .4 } }}>
                <p className="gh-small"><LockKeyhole size={14} aria-hidden="true" /> Tresor</p>
                <h2 id="gh-vault-title">Der Rest liegt hinter dieser Tür</h2>
                <div className="gh-display" role="status" aria-live="polite">
                  <div className="gh-slots" aria-label={`${code.length} von ${vault.codeLength} Ziffern`}>
                    {Array.from({ length: vault.codeLength }, (_, i) => <span key={i} className={i < code.length ? "is-filled" : i === code.length && state === "idle" ? "is-next" : ""} />)}
                  </div>
                  <p className="gh-status">{status}</p>
                </div>
                <div className="gh-pad">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"].map(k => (
                    <button key={k} type="button" onClick={() => press(k)} disabled={state === "locked" || state === "checking" || opened}
                      className={k === "ok" ? "gh-key gh-key--ok" : "gh-key"} aria-label={k === "del" ? "Letzte Ziffer löschen" : k === "ok" ? "Code bestätigen" : k}>
                      {k === "del" ? <Delete size={18} /> : k === "ok" ? "Öffnen" : k}
                    </button>
                  ))}
                </div>
                <a className="gh-request" href={`mailto:${site.email}?subject=${encodeURIComponent("Freigabe angefragt: Projekt LZ-0X")}`}>Keinen Code? Freigabe anfragen <ArrowUpRight size={15} aria-hidden="true" /></a>
              </motion.div>
            ) : (
              <motion.div key="granted" className="gh-granted" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .9, ease: [0.22, 1, 0.36, 1] }}>
                <p className="gh-small gh-small--ok">Freigabe erteilt</p>
                <h2>Du bist drin. Das heisst, wir kennen uns schon</h2>
                <p>Was hinter LZ-0X steckt, zeige ich nicht auf einer Webseite. Lass uns sprechen, dann öffne ich die Akte persönlich.</p>
                <a className="hall-link" href={`mailto:${site.email}?subject=${encodeURIComponent("Projekt LZ-0X")}`}>Gespräch vereinbaren <ArrowUpRight size={16} aria-hidden="true" /></a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
