"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BarcolaHero, BarcolaNumbers, BarcolaPath, BarcolaSeconds } from "@/components/barcola/sections";
import { BarcolaRun } from "@/components/barcola/run";

export default function BarcolaPage() {
  return (
    <div className="bc">
      <BarcolaHero />
      <BarcolaRun />
      <BarcolaSeconds />
      <BarcolaPath />
      <BarcolaNumbers />
      <footer className="bc-footer">
        <div>
          <p>Du hast die Tribüne gefunden. Erzähl es nicht weiter.</p>
          <Link href="/" className="hall-link"><ArrowLeft size={16} aria-hidden="true" /> Zurück in die Halle</Link>
        </div>
        <div className="bc-footer-meta">
          <p>Inoffizielle Fanseite, ohne Verbindung zum Spieler oder zu einem Verein.</p>
          <p>Quellen:{" "}
            <a href="https://www.psg.fr/en/content/bradley-barcola-signs-for-liverpool-fc" target="_blank" rel="noreferrer">PSG <ArrowUpRight size={12} aria-hidden="true" /></a>{" "}
            <a href="https://en.wikipedia.org/wiki/Bradley_Barcola" target="_blank" rel="noreferrer">Wikipedia <ArrowUpRight size={12} aria-hidden="true" /></a>
          </p>
        </div>
      </footer>
    </div>
  );
}
