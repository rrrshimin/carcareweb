import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/was-gehoert-in-auto-servicehistorie";

const faqs = [
  {
    question: "Was sollte in einer Auto-Servicehistorie stehen?",
    answer: "Ein vollständiger Eintrag enthält Art und Datum der Wartung, Kilometerstand, verwendete Ersatzteile und Flüssigkeiten sowie Notizen zu Auffälligkeiten und geplanten Folgearbeiten. Je genauer die Angaben, desto nützlicher wird die Historie.",
  },
  {
    question: "Muss ich bei jedem Service den Kilometerstand notieren?",
    answer: "Ja, wenn möglich. So kannst du Wartungsintervalle berechnen und erkennen, wie viele Kilometer zwischen zwei Terminen gefahren wurden. Ein Datum allein zeigt zwar die Chronologie, aber nicht die Laufleistung zwischen den Arbeiten.",
  },
  {
    question: "Sollte ich verwendete Teile und Flüssigkeiten dokumentieren?",
    answer: "Ja. Ölviskosität, Filternummer oder Reifenmarke sind später wertvoll. Wenn eine Arbeit erneut fällig wird, kannst du auf die vorhandenen Angaben zurückgreifen.",
  },
  {
    question: "Kann ich eine digitale Servicehistorie fürs Auto führen?",
    answer: "Ja. In CarCare Diary kannst du Wartungen auf deinem Smartphone erfassen - mit Datum, Kilometerstand, Teilen, Flüssigkeiten und Notizen. Daraus entsteht eine nach Kategorien geordnete Fahrzeughistorie, die du bei Bedarf teilen kannst.",
  },
  {
    question: "Hilft eine Servicehistorie beim Autoverkauf?",
    answer: "Ja. Eine gut dokumentierte Historie kann potenziellen Käufern zeigen, welche Arbeiten durchgeführt wurden und welche noch offen sind. Das schafft Vertrauen und macht den Zustand des Fahrzeugs besser nachvollziehbar.",
  },
  {
    question: "Ist CarCare Diary kostenlos?",
    answer: "Für **ein Fahrzeug** kannst du die Wartungshistorie und Kilometerstände kostenlos erfassen und einen teilbaren Serviceverlauf nutzen. Für mehrere Fahrzeuge stehen kostenpflichtige Tarife zur Verfügung: Base mit bis zu 3 Fahrzeugen und Pro für größere Bestände.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Vollständige Servicehistorie",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Was gehört in eine vollständige Auto-Servicehistorie?",
    lede: "Jeder gute Serviceeintrag enthält die Art der Arbeit, Datum, Kilometerstand, ausgetauschte Teile, verwendete Flüssigkeiten, Hinweise der Werkstatt, den ausführenden Betrieb und eventuell offene Folgearbeiten. Hier erfährst du, welche Angaben wichtig sind, wie vollständige Einträge aussehen und welche Details oft vergessen werden.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  blocks: [
    { type: "heading", text: "Warum eine vollständige Servicehistorie wichtig ist" },
    { type: "paragraph", text: "Eine vollständige Servicehistorie hält fest, **was** am Fahrzeug gemacht wurde, **wann** es passiert ist und **bei welchem Kilometerstand**. Genau danach fragen Werkstätten, Kaufinteressenten und oft auch du selbst bei der nächsten Wartung. Die Unterschiede zwischen lückenhaften und detaillierten Einträgen fallen besonders dann auf, wenn du prüfen willst, ob ein Service überfällig ist, welches Öl zuletzt verwendet wurde oder wie das Auto bisher gepflegt wurde." },
    { type: "paragraph", text: "Viele Autofahrer notieren zumindest einzelne Wartungen. Doch oft fehlen entscheidende Angaben. Die folgenden Abschnitte zeigen, was in einen Eintrag gehört." },
    { type: "heading", text: "Diese acht Angaben gehören in jeden größeren Serviceeintrag" },
    { type: "paragraph", text: "Nicht jedes Feld ist bei jeder Kleinigkeit nötig. Für eine größere Wartung sollten aber möglichst alle relevanten Angaben festgehalten werden." },
    { type: "subheading", text: "1. Art der Wartung" },
    { type: "paragraph", text: "Was wurde genau gemacht? „Ölwechsel“ ist ein Anfang. „Ölwechsel mit vollsynthetischem 0W-30 und Bosch-Ölfilter“ ist viel hilfreicher. Je genauer der Eintrag ist, desto weniger musst du später rekonstruieren." },
    { type: "subheading", text: "2. Datum" },
    { type: "paragraph", text: "Notiere den genauen Tag, an dem die Arbeit durchgeführt wurde. Ungefähre Monats- oder Jahresangaben verlieren schnell an Wert. Mit konkreten Daten kannst du Intervalle genau berechnen und eine nachvollziehbare Chronologie aufbauen." },
    { type: "subheading", text: "3. Kilometerstand" },
    { type: "paragraph", text: "Der Kilometerstand zum Zeitpunkt des Service ist für kilometerabhängige Wartungen entscheidend. Ohne ihn weißt du zwar, wann etwas gemacht wurde, aber nicht, nach welcher Fahrstrecke die nächste Wartung ansteht." },
    { type: "subheading", text: "4. Ausgetauschte Teile" },
    { type: "paragraph", text: "Halte die Bezeichnung fest und, wenn sinnvoll, Teilenummer oder Hersteller: etwa Ölfilter, Bremsbelagmodell, Batteriespezifikation sowie Reifenmarke und -größe. Das erleichtert die spätere Ersatzteilwahl." },
    { type: "subheading", text: "5. Verwendete Flüssigkeiten" },
    { type: "paragraph", text: "Dokumentiere Ölviskosität, Kühlmitteltyp, Bremsflüssigkeit und gegebenenfalls Getriebeölspezifikation. Die Verträglichkeit ist wichtig; die genaue Angabe kann ein falsches Nachfüllen verhindern." },
    { type: "subheading", text: "6. Notizen und Beobachtungen" },
    { type: "paragraph", text: "Notiere, was die Werkstatt angesprochen hat oder dir selbst aufgefallen ist: zum Beispiel Bremsbeläge mit noch 40 % Reststärke, geringes Spiel an einem Gelenk oder ein anstehender Reifenwechsel. Solche Hinweise gehen in reinen Zahlenfeldern verloren." },
    { type: "subheading", text: "7. Wer die Arbeit durchgeführt hat" },
    { type: "paragraph", text: "Werkstattname oder „selbst durchgeführt“. Das kann bei Rückfragen, Gewährleistung und beim Fahrzeugverkauf wichtig sein." },
    { type: "subheading", text: "8. Empfohlene Folgearbeiten" },
    { type: "paragraph", text: "Wenn die Werkstatt auf einen alternden Riemen, bald fällige Bremsen oder einen empfohlenen Flüssigkeitswechsel hingewiesen hat, gehört diese Information in den Eintrag. So wird sie bei der nächsten Inspektion nicht vergessen." },
    { type: "heading", text: "Beispiele für gute Serviceeinträge" },
    { type: "paragraph", text: "Diese sechs Beispiele zeigen, wie ein vollständiger Eintrag aussehen kann. Sie sind realistisch, aber nicht abschließend." },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Ölwechsel",
          items: [
            "**Service:** Motoröl- und Ölfilterwechsel",
            "**Datum:** 14. März 2025",
            "**Kilometerstand:** 62.400 km",
            "**Öl:** Vollsynthetisches 0W-30, 5 l",
            "**Filter:** Bosch 3323",
            "**Notiz:** Nächster Wechsel bei 70.000 km oder nach 12 Monaten",
          ],
        },
        {
          title: "Bremsbeläge vorne",
          items: [
            "**Service:** Vordere Bremsbeläge ersetzt",
            "**Datum:** 8. November 2024",
            "**Kilometerstand:** 59.800 km",
            "**Teile:** Brembo P50037, beide Seiten",
            "**Notiz:** Hintere Beläge noch bei etwa 40 %; beim nächsten Service prüfen",
          ],
        },
        {
          title: "Luftfilter",
          items: [
            "**Service:** Motorluftfilter ersetzt",
            "**Datum:** 22. Juli 2024",
            "**Kilometerstand:** 57.100 km",
            "**Filter:** Mann C2594",
            "**Notiz:** Innenraumfilter beim selben Termin ebenfalls gewechselt",
          ],
        },
        {
          title: "Jährliche Fahrzeugprüfung",
          items: [
            "**Service:** Jährliche Verkehrssicherheitsprüfung",
            "**Datum:** 15. Januar 2025",
            "**Kilometerstand:** 61.500 km",
            "**Ergebnis:** Bestanden",
            "**Hinweis:** Scheibenwischer verschlissen, noch am selben Tag ersetzt",
            "**Notiz:** Reifen gleichmäßig abgenutzt; keine Beanstandungen am Fahrwerk",
          ],
        },
        {
          title: "Kühlmittelwechsel",
          items: [
            "**Service:** Kühlsystem gespült und neu befüllt",
            "**Datum:** 3. April 2024",
            "**Kilometerstand:** 55.200 km",
            "**Flüssigkeit:** OAT-Kühlmittel, 50:50-Gemisch, 6 l",
            "**Notiz:** Druckprüfung durchgeführt, keine Undichtigkeiten festgestellt",
          ],
        },
        {
          title: "Reifen umgesetzt",
          items: [
            "**Service:** Reifenpositionen vorne/hinten nach geeignetem Tauschmuster gewechselt",
            "**Datum:** 22. Juli 2024",
            "**Kilometerstand:** 57.100 km",
            "**Notiz:** Gleichmäßiger Verschleiß, vorne 5 mm und hinten 6 mm Profil",
            "**Notiz:** Reifendruck an allen vier Rädern auf etwa 2,2 bar (32 psi) eingestellt",
          ],
        },
      ],
    },
    { type: "heading", text: "Was in Serviceeinträgen besonders häufig fehlt" },
    { type: "paragraph", text: "Fünf Angaben wirken im Moment der Wartung nebensächlich, sind später aber oft entscheidend. Meist dauert es nur wenige Sekunden, sie zusätzlich zu speichern." },
    { type: "subheading", text: "Der genaue Kilometerstand" },
    { type: "paragraph", text: "Viele notieren die Wartung, vergessen aber den Tachostand. Dann lässt sich das nächste kilometerabhängige Intervall nicht sauber berechnen. Selbst ein geschätzter Stand ist besser als gar keine Angabe." },
    { type: "subheading", text: "Öl- und Flüssigkeitsspezifikationen" },
    { type: "paragraph", text: "Steht nur „Ölwechsel“ im Protokoll, muss die nächste Werkstatt die verwendete Sorte erneut ermitteln. Öl- und Flüssigkeitsspezifikationen können für die Kompatibilität entscheidend sein." },
    { type: "subheading", text: "Hersteller oder Teilenummer" },
    { type: "paragraph", text: "Wer beim Bremsbelagwechsel Marke und Teilenummer notiert, kann später besser nachvollziehen, welche Komponenten verbaut wurden. Das ist besonders bei Fahrzeugen mit unterschiedlichen Ersatzteilvarianten hilfreich." },
    { type: "subheading", text: "Beobachtungen und Hinweise" },
    { type: "paragraph", text: "Werkstätten erwähnen bei Terminen oft kleinere Auffälligkeiten: einen älteren Riemen, einen etwas zu niedrigen Reifendruck oder eine Kontrolle beim nächsten Service. Ohne Notiz gehen solche Hinweise verloren." },
    { type: "subheading", text: "Wer den Service durchgeführt hat" },
    { type: "paragraph", text: "Vertragshändler, freie Werkstatt oder Eigenarbeit: Diese Angabe erleichtert Rückfragen und macht die Wartungshistorie nachvollziehbarer." },
    { type: "heading", text: "Die App: So organisiert CarCare Diary deine Servicehistorie" },
    { type: "paragraph", text: "In CarCare Diary kannst du Serviceart, Datum, Kilometerstand, Teile, Flüssigkeiten und Notizen in getrennten Protokollen für jedes Fahrzeug erfassen. Die Einträge werden nach Kategorien geordnet und bilden im Laufe der Zeit eine chronologische Wartungshistorie." },
    { type: "paragraph", text: "Wenn du die Historie einer Werkstatt oder einem Kaufinteressenten zeigen möchtest, kannst du einen öffentlichen, schreibgeschützten Link zum Serviceverlauf erstellen. Der Empfänger benötigt dafür kein eigenes Konto. Prüfe vor dem Teilen, welche Informationen in der öffentlichen Ansicht sichtbar sind." },
    { type: "paragraph", text: "Verwandte Themen: Fahrzeugwartung dokumentieren · Wartungsunterlagen organisieren · Auto-Servicehistorie · Digitales Wartungsprotokoll." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "was-gehoert-in-auto-servicehistorie",
  cta: {
    kind: "interval",
    headline: "Baue Schritt für Schritt eine vollständige Servicehistorie auf",
    endHeadline: "Deine Servicehistorie jederzeit griffbereit",
    image: "log",
    subtitle: "Dokumentiere jede Wartung, halte den Kilometerstand aktuell und teile deine Historie bei Bedarf über einen Link.",
    endSubtitle: "Erfasse Wartungen und Kilometerstände und speichere deine Fahrzeughistorie auf deinem Smartphone.",
    imageAlt: "CarCare Diary: Fahrzeugservice-Eintrag hinzufügen",
  },
  seo: {
    title: "Servicehistorie fürs Auto: Was gehört hinein? | CarCare Diary",
    description: "Was gehört in die Servicehistorie eines Autos? Checkliste mit Datum, Kilometerstand, Teilen, Flüssigkeiten und Beispielen für vollständige Wartungseinträge.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/what-to-include-in-a-car-service-history" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/what-to-include-in-a-car-service-history" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whatToIncludeInACarServiceHistoryDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
