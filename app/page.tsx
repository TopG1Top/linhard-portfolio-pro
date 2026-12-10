import { HallHero } from "@/components/hall/hero";
import { HallStatement } from "@/components/hall/statement";
import { Exhibit } from "@/components/hall/exhibit";
import { HallInterlude } from "@/components/hall/interlude";
import { HallArchive } from "@/components/hall/archive";
import { HallFinale } from "@/components/hall/finale";
import { ChapterIndex } from "@/components/hall/chapter-index";
import { HallConsole } from "@/components/hall/console";
import { CyberVault } from "@/components/cyber-vault";
import { HackingExperience } from "@/components/hacking-experience";
import { PrivateDossier } from "@/components/private-projects";

export default function HomePage() {
  return (
    <div className="hall">
      <ChapterIndex />
      <HallHero />
      <HallStatement />

      <div id="selected" className="hall-chapter-mark">
        <p>Ausgewählte Arbeiten</p>
        <span>Zwei Objekte, ausführlich erzählt</span>
      </div>
      <Exhibit index={0} number="01" lead="Ein Taschenrechner mit einem zweiten Zugang. Hinter der PIN liegen private Fotos und Videos, lokal verschlüsselt und als Backup exportierbar." />
      <Exhibit index={7} number="02" lead="Eine Weltkarte für Ereignisse aus Politik, Wirtschaft und IT. Karte und Zeitachse machen die fiktiven Beispieldaten der Demo erkundbar." />

      <HallInterlude part="Zweiter Raum" title="Der Blick hinter die Oberfläche" text="Ein Labor, ein verschlossenes Dossier und eine Haltung. Hier geht es um Systeme, die Vertrauen verdienen müssen." />
      <PrivateDossier index={0} position={3} />
      <CyberVault position={4} />
      <HackingExperience />
      <HallConsole />

      <HallArchive />
      <PrivateDossier index={1} position={11} />
      <HallFinale />
    </div>
  );
}
