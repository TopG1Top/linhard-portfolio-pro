/**
 * Tresor der Seite /geheim.
 *
 * Der Code wird nur als SHA-256-Prüfsumme gespeichert (mit Präfix "LZ-GEHEIM:").
 * Neuen Code setzen:  node -e "console.log(require('crypto').createHash('sha256').update('LZ-GEHEIM:' + '123456').digest('hex'))"
 * und das Ergebnis unten bei codeHash eintragen.
 *
 * Wichtig: Das ist eine Inszenierung im Browser, kein echter Zugriffsschutz.
 * Was hinter dem Tresor steht, ist für technisch versierte Besucher im Quelltext lesbar.
 */
export const vault = {
  codeLength: 6,
  codeHash: "57a009f60680462d5e888eead78595d6935b6a542bcd0f081ea23501eb7764e4",
  maxAttempts: 3,
  lockSeconds: 30,
};

export const dossier = {
  file: "AKTE LZ-0X",
  level: "Stufe 4",
  rows: [
    { label: "Projekt", value: "████████", redact: true },
    { label: "Status", value: "Aktiv, nicht öffentlich", redact: false },
    { label: "Beginn", value: "2026", redact: false },
    { label: "Umfang", value: "███ Module, ██ Schnittstellen", redact: true },
    { label: "Zweck", value: "██████████████████████", redact: true },
    { label: "Zugriff", value: "Nur mit persönlicher Freigabe", redact: false },
  ],
  lines: [
    "Was hier entsteht, ist grösser als alles, was du bisher auf dieser Seite gesehen hast.",
    "Die Architektur ist abgeschlossen. Die Details bleiben unter Verschluss.",
    "Kein Repository. Keine Demo. Kein Screenshot.",
    "Wer mehr wissen will, braucht den Code.",
  ],
};
