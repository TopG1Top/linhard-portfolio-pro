import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Impressum | ${site.name}`,
  description: `Anbieterinformationen und Kontaktangaben von ${site.name}.`,
};

export default function ImpressumPage() {
  return <article className="legal-page">
    <header className="legal-page-header">
      <Link href="/" aria-label="Zurück zur Startseite"><ArrowLeft aria-hidden="true" /> Startseite</Link>
      <span>RECHTLICH / 01</span>
    </header>

    <div className="legal-page-intro">
      <p>ANGABEN ZUM ANBIETER</p>
      <h1>Impressum</h1>
      <p>Verantwortung beginnt mit Klarheit. Hier findest du die Angaben zur Person hinter dieser Website.</p>
    </div>

    <div className="legal-page-grid">
      <section>
        <span>01 / VERANTWORTLICH</span>
        <h2>Linhard Zejneli</h2>
        <div><p>Portfolio und persönliche Projektpräsentation<br />Standort: Schweiz</p><a href={`mailto:${site.email}`}><Mail aria-hidden="true" /> {site.email}</a></div>
      </section>
      <section>
        <span>02 / INHALTE</span>
        <h2>Inhaltliche Verantwortung</h2>
        <p>Linhard Zejneli ist für die redaktionellen Inhalte dieser Website verantwortlich. Die Website dient der persönlichen Vorstellung, der Präsentation eigener Arbeiten und der Kontaktaufnahme.</p>
      </section>
      <section>
        <span>03 / HAFTUNG</span>
        <h2>Haftungsausschluss</h2>
        <p>Die Inhalte werden mit Sorgfalt erstellt und regelmässig überprüft. Es wird dennoch keine Gewähr für Vollständigkeit, Richtigkeit oder dauernde Verfügbarkeit übernommen. Für Inhalte externer Websites sind ausschliesslich deren Betreiber verantwortlich.</p>
      </section>
      <section>
        <span>04 / URHEBERRECHT</span>
        <h2>Geistiges Eigentum</h2>
        <p>Texte, Gestaltung, Animationen, Grafiken und eigene Projektinhalte dieser Website unterliegen dem Urheberrecht. Eine Verwendung, Bearbeitung oder Weitergabe ausserhalb der gesetzlichen Schranken bedarf der vorherigen Zustimmung.</p>
      </section>
    </div>

    <p className="legal-page-date">Stand: Oktober 2026</p>
  </article>;
}
