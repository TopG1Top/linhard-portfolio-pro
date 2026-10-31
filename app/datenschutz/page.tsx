import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Datenschutz | ${site.name}`,
  description: `Datenschutzerklärung der Website von ${site.name}.`,
};

const sections = [
  { index: "01", title: "Verantwortliche Person", content: <><p>Verantwortlich für die Bearbeitung von Personendaten auf dieser Website ist:</p><p><strong>Linhard Zejneli</strong><br />Schweiz</p><a href={`mailto:${site.email}`}><Mail aria-hidden="true" /> {site.email}</a></> },
  { index: "02", title: "Bereitstellung und Hosting", content: <p>Diese Website wird über Vercel bereitgestellt. Beim Aufruf können technisch erforderliche Daten verarbeitet werden. Dazu gehören insbesondere IP Adresse, Zeitpunkt des Zugriffs, aufgerufene Seite, übertragene Datenmenge, Browser, Betriebssystem und die zuvor besuchte Seite. Diese Bearbeitung dient der sicheren und zuverlässigen Bereitstellung, der Fehleranalyse und dem Schutz vor Missbrauch. Dabei kann eine Bearbeitung in Staaten ausserhalb der Schweiz stattfinden. Vercel verarbeitet diese Daten als technischer Dienstleister nach den anwendbaren vertraglichen und gesetzlichen Schutzvorgaben.</p> },
  { index: "03", title: "Lokale Browserspeicherung", content: <><p>Die Website verwendet keine Werbe Cookies und kein personenbezogenes Marketing Tracking. Einzelne Funktionen speichern Informationen ausschliesslich lokal in deinem Browser. Dazu können die gewählte Sprache, ein Spiel Highscore, Einstellungen und Notizen im Portfolio OS sowie ein technischer Sitzungsstatus gehören.</p><p>Diese Angaben werden nicht zu Werbezwecken ausgewertet und nicht durch diese Website an einen zentralen Server übertragen. Du kannst sie jederzeit über die Einstellungen deines Browsers löschen.</p></> },
  { index: "04", title: "CityPulse und externe Datenquellen", content: <><p>Beim Öffnen von CityPulse werden Wetter, Luftqualitäts und Geocoding Daten direkt von Open Meteo abgerufen. Eine Karte wird von OpenStreetMap eingebunden. Dabei erhalten diese Anbieter technisch bedingt insbesondere deine IP Adresse, Browserinformationen und die angefragten Orts beziehungsweise Kartendaten.</p><p>Die Einbindung dient der Darstellung des interaktiven Projekts. Für die weitere Bearbeitung gelten die Datenschutzbestimmungen der jeweiligen Anbieter.</p></> },
  { index: "05", title: "Kontaktaufnahme", content: <p>Die Kontaktlinks öffnen dein eigenes E Mail Programm. Wenn du Kontakt aufnimmst, werden die von dir übermittelten Angaben zur Bearbeitung deiner Anfrage und für eine mögliche Zusammenarbeit verwendet. Die Daten werden nur so lange aufbewahrt, wie dies für die Kommunikation, gesetzliche Pflichten oder die Wahrung berechtigter Interessen erforderlich ist.</p> },
  { index: "06", title: "Externe Links", content: <p>Diese Website enthält Links zu GitHub, LinkedIn, externen Projektdemos und weiteren Websites. Erst wenn du einen solchen Link öffnest, werden Daten an den jeweiligen Anbieter übermittelt. Ab diesem Zeitpunkt gelten dessen Datenschutzbestimmungen.</p> },
  { index: "07", title: "Startsequenz und lokale Signatur", content: <p>Die animierte Startsequenz erzeugt mit den Sicherheitsfunktionen deines Browsers einen zufälligen Wert und eine technische Signatur. Die Berechnung findet lokal auf deinem Gerät statt. Es werden dabei keine biometrischen Daten erfasst, gespeichert oder übertragen.</p> },
  { index: "08", title: "Deine Rechte", content: <p>Im Rahmen des anwendbaren Schweizer Datenschutzrechts kannst du insbesondere Auskunft über deine Personendaten sowie deren Berichtigung oder Löschung verlangen. Du kannst einer Bearbeitung widersprechen oder die Herausgabe bestimmter Daten verlangen, soweit die gesetzlichen Voraussetzungen erfüllt sind. Sende deine Anfrage an die oben genannte E Mail Adresse. Zudem kannst du dich an den Eidgenössischen Datenschutz und Öffentlichkeitsbeauftragten wenden.</p> },
  { index: "09", title: "Sicherheit und Aktualisierung", content: <p>Es werden angemessene technische und organisatorische Massnahmen eingesetzt, um Personendaten vor Verlust, Missbrauch und unberechtigtem Zugriff zu schützen. Diese Erklärung kann angepasst werden, wenn sich die Website, eingesetzte Dienste oder rechtliche Anforderungen ändern. Es gilt die jeweils auf dieser Seite veröffentlichte Fassung.</p> },
];

export default function DatenschutzPage() {
  return <article className="legal-page legal-privacy-page">
    <header className="legal-page-header">
      <Link href="/" aria-label="Zurück zur Startseite"><ArrowLeft aria-hidden="true" /> Startseite</Link>
      <span>RECHTLICH / 02</span>
    </header>
    <div className="legal-page-intro">
      <p>TRANSPARENZ DER DATENBEARBEITUNG</p>
      <h1>Datenschutz</h1>
      <p>Welche Daten entstehen, wofür sie benötigt werden und welche Kontrolle du darüber behältst.</p>
    </div>
    <div className="legal-page-grid">
      {sections.map(section => <section key={section.index}>
        <span>{section.index} / INFORMATION</span>
        <h2>{section.title}</h2>
        <div>{section.content}</div>
      </section>)}
    </div>
    <p className="legal-page-date">Stand: Oktober 2026</p>
  </article>;
}
