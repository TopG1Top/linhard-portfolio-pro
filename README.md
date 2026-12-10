# Linhard Zejneli – Portfolio (Pro)

## Version "Die Halle" (Dezember 2026)
Die Startseite erzählt das Portfolio als Gang durch eine Halle voller Objekte:
Kamerafahrt in den Monolithen, Wort-für-Wort-Statement, zwei ausführliche Exponate
(Calc Private Vault, SIGNAL) mit gepinnten Szenen, Übergang in den Sicherheitsteil,
horizontale "lange Wand" mit allen weiteren Projekten (anklickbar, mit Szenen-Viewer)
und ein Finale mit Kontakt.

- Smooth Scrolling: `lenis` (components/smooth-scroll.tsx), respektiert "Bewegung reduzieren"
- Schriften lokal gehostet: Newsreader + Instrument Sans (@fontsource-variable)
- Design-Layer: `app/hall.css`, Komponenten: `components/hall/*`
- Intro einmal pro Sitzung: `components/intro-curtain.tsx`


- Next.js 14 (App Router, TS), Tailwind, framer-motion
- Dark/Light Mode (hydration-sicher)
- DE/EN Umschaltung (leichte i18n)
- Schöner Hero (Aurora + Tech Marquee)
- Projekte mit Hinweis-Badge
- Kontaktformular `/api/contact` mit Nodemailer (klare Fehlermeldungen)
- **Game:** `/game` – Jump Runner (über Fussbälle)

## Setup (npm)
```bash
npm install
# .env setzen
Copy-Item .env.example .env.local  # PowerShell
npm run dev
```

### SMTP (Outlook Beispiel)
In `.env.local` setzen (siehe `.env.example`), dann Server neustarten.

### Build/Start
```bash
npm run build
npm start
```

### Deploy
Vercel: Repo verbinden, Environment Variables setzen, deployen.
