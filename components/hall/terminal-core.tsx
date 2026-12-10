"use client";

import { useRouter } from "next/navigation";
import { site } from "@/lib/site";
import { go } from "@/lib/nav";

export type Line = { t: string; kind?: "cmd" | "ok" | "bad" | "dim" | "out" };

const HELP: Line[] = [
  { t: "Verfügbare Befehle", kind: "dim" },
  { t: "whoami      wer hier arbeitet", kind: "out" },
  { t: "projekte    die Arbeiten in der Halle", kind: "out" },
  { t: "skills      der Werkzeugkasten", kind: "out" },
  { t: "kontakt     direkter Draht", kind: "out" },
  { t: "arbeiten    zu den Exponaten springen", kind: "out" },
  { t: "konsole     zur Labor-Sitzung springen", kind: "out" },
  { t: "geheim      der gesperrte Bereich", kind: "out" },
  { t: "clear       Bildschirm leeren", kind: "out" },
];

export function useCommands() {
  const router = useRouter();
  return (raw: string): Line[] | "clear" => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return [];
    if (cmd === "help" || cmd === "hilfe" || cmd === "?") return HELP;
    if (cmd === "clear" || cmd === "cls") return "clear";
    if (cmd === "whoami") return [{ t: "linhard zejneli · applikationsentwickler in ausbildung · schweiz", kind: "out" }, { t: "fokus: web-apps, daten, privacy by design", kind: "dim" }];
    if (cmd === "projekte" || cmd === "ls projekte" || cmd === "ls") return [{ t: "calc-private-vault  signal  citypulse  luxe-noir", kind: "out" }, { t: "grade-engine  shooterball  fc-brugg  portfolio-os", kind: "out" }, { t: "aegis-lab (privat)  nexus (privat)  lz-0x (gesperrt)", kind: "dim" }];
    if (cmd === "skills") return [{ t: "TypeScript · React · Next.js · Node · Python · SQL", kind: "out" }, { t: "Web Crypto · IndexedDB · Docker · Linux · Wireshark", kind: "out" }];
    if (cmd === "kontakt" || cmd === "contact") { window.location.href = `mailto:${site.email}`; return [{ t: `öffne mail an ${site.email}`, kind: "ok" }]; }
    if (cmd === "geheim" || cmd === "cd geheim") { setTimeout(() => go(router, "/geheim"), 500); return [{ t: "Zugang wird vorbereitet ...", kind: "bad" }]; }
    if (cmd === "barcola" || cmd === "29" || cmd === "cd tribuene") { setTimeout(() => go(router, "/barcola"), 600); return [{ t: "Flutlicht an. Tribüne geöffnet.", kind: "ok" }]; }
    const jump = (id: string, label: string): Line[] => {
      const el = document.getElementById(id);
      if (!el) return [{ t: `${label} gibt es nur auf der Startseite`, kind: "dim" }];
      const lenis = (window as unknown as { __lenis?: { scrollTo(t: HTMLElement, o: object): void } }).__lenis;
      setTimeout(() => lenis ? lenis.scrollTo(el, { duration: 2.2 }) : el.scrollIntoView({ behavior: "smooth" }), 300);
      return [{ t: `springe zu: ${label}`, kind: "ok" }];
    };
    if (cmd === "konsole" || cmd === "labor") return jump("konsole", "Konsole");
    if (cmd === "arbeiten" || cmd === "cd arbeiten") return jump("selected", "Arbeiten");
    if (cmd === "archiv") return jump("archiv", "Archiv");
    if (cmd.startsWith("sudo")) return [{ t: "Netter Versuch. Root gibt es hier nur mit Handschlag.", kind: "bad" }];
    if (cmd.startsWith("rm ")) return [{ t: "Nein.", kind: "bad" }];
    if (cmd === "hack" || cmd === "hack nasa") return [{ t: "Ich teste nur Systeme, für die ich eine Freigabe habe.", kind: "dim" }];
    if (cmd === "exit") return [{ t: "Es gibt keinen Ausgang. Nur weiterscrollen.", kind: "dim" }];
    return [{ t: `befehl nicht gefunden: ${cmd} · tippe help`, kind: "bad" }];
  };
}
