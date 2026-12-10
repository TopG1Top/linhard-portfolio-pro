import { PageIntro } from "@/components/page-intro";
import { Timeline } from "@/components/timeline";

const EXPERIENCE = [
  {
    role: "Applikationsentwickler EFZ · Berufsmaturität Wirtschaft",
    company: "Ausbildung",
    period: "2023 bis heute",
    points: [
      "OOP, Datenbanken, Netzwerke und moderne Webentwicklung in Theorie und Praxis",
      "Arbeit mit MySQL, MongoDB, CouchDB, JavaScript, TypeScript, PHP und Python",
      "Clean Code, User-Centered Design, Testing und Performance als feste Qualitätskriterien",
    ],
  },
  {
    role: "Eigene Produkte & Kundenlösungen",
    company: "Independent",
    period: "2021 bis heute",
    points: [
      "Web-Apps, Dashboards, PWA-Prototypen und interaktive Browser-Experiences",
      "Von UI-Konzept und Datenmodell bis Deployment, Domain und laufender Verbesserung",
      "Fehleranalyse und Weiterentwicklung anhand echter Nutzung statt nur theoretischer Anforderungen",
    ],
  },
  {
    role: "Open Source & Product Experiments",
    company: "GitHub · TopG1Top",
    period: "laufend",
    points: [
      "Eigene Repositories mit nachvollziehbarer Dokumentation und reproduzierbaren Builds",
      "Kontinuierliche Experimente mit Datenschutz, Visualisierung, Game Loops und Produkt-UX",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <div className="subpage">
      <PageIntro
        index="03"
        eyebrow="Erfahrung"
        title="Lernen, anwenden, ausliefern."
        description="Meine Erfahrung wächst nicht nur über Zeit, sondern über echte Builds: Anforderungen verstehen, Entscheidungen treffen und funktionierende Ergebnisse liefern."
      />
      <dl className="facts">
        {[
          ["2021", "Erste eigene Builds"],
          ["2023", "Start EFZ und BM"],
          ["8", "Umgesetzte Projekte"],
          ["∞", "Die Lernkurve"],
        ].map(([value, label]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <Timeline items={EXPERIENCE} />
    </div>
  );
}
