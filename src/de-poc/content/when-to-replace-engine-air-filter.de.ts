import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-motorluftfilter-wechseln";

const faqs = [
  {
    question: "Wie oft sollte man den Motorluftfilter wechseln?",
    answer: "Viele Hersteller nennen unter normalen Bedingungen etwa 19.000 bis 24.000 km. Staubige Straßen, Baustellen und hohe Luftverschmutzung können eine frühere Kontrolle und einen früheren Wechsel erfordern. Der Serviceplan deines Modells ist entscheidend.",
  },
  {
    question: "Woran erkenne ich, dass der Motorluftfilter gewechselt werden muss?",
    answer: "Nimm den Filter nach Herstellervorgabe heraus und prüfe die Falten. Wenig Staub und helles Filtermaterial sind meist unproblematisch. Ist das Element stark mit Schmutz zugesetzt, braun oder dunkelgrau und lässt kaum noch Licht hindurch, ist ein Austausch sinnvoll. Optischer Zustand und Serviceintervall sollten gemeinsam bewertet werden.",
  },
  {
    question: "Welche Symptome kann ein verstopfter Luftfilter verursachen?",
    answer: "Möglicherweise träge Beschleunigung, unruhiger Leerlauf oder ein leicht erhöhter Verbrauch. Bei extrem eingeschränktem Luftstrom kann auch eine Motorkontrollleuchte auftreten. Andere Fehler an Sensoren, Zündanlage oder Kraftstoffsystem verursachen ähnliche Probleme. Deshalb erst prüfen, nicht raten.",
  },
  {
    question: "Kann ich den Motorluftfilter reinigen statt wechseln?",
    answer: "Manche dafür vorgesehenen wiederverwendbaren Sportluftfilter lassen sich reinigen und neu ölen. **Normale Papier- oder Faltenfilter** sind in der Regel Einwegteile und sollten ersetzt werden. Druckluft entfernt höchstens losen Oberflächenstaub und stellt die feine Filterwirkung nicht zuverlässig wieder her.",
  },
  {
    question: "Ist der Motorluftfilter leicht selbst zu wechseln?",
    answer: "Bei vielen Fahrzeugen befindet er sich in einem Kunststoffgehäuse am Ansaugtrakt, das mit Klammern oder Schrauben befestigt ist. Oft sind kaum Werkzeuge nötig. Die Ersatzteilnummer und die Einbauweise müssen genau passen. Folge der Betriebsanleitung.",
  },
  {
    question: "Wie kann ich Motorluftfilterwechsel dokumentieren?",
    answer: "Notiere Datum, Kilometerstand, Filtermodell und gegebenenfalls besondere Verschmutzung. In CarCare Diary kannst du den Wechsel speichern und eine Erinnerung für das nächste Laufleistungsintervall einrichten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Motorluftfilter wechseln",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Wann sollte man den Motorluftfilter wechseln?",
    lede: "Der **Motorluftfilter** hält Staub, Schmutz und andere Partikel aus dem Ansaugtrakt fern. Viele Hersteller nennen unter normalen Bedingungen einen Wechsel nach ungefähr **19.000 bis 24.000 km** (12.000 bis 15.000 Meilen). Auf staubigen oder unbefestigten Straßen, bei starker Luftverschmutzung oder häufigem Stop-and-go-Verkehr kann er schneller zusetzen. Eine Sichtprüfung hilft, seinen Zustand einzuschätzen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bei normaler Nutzung wird oft ein Intervall von **rund 19.000 bis 24.000 km** genannt. Bei viel Staub, Schotterstraßen oder stark belasteter Stadtluft solltest du den Filter öfter prüfen und gegebenenfalls früher ersetzen. Für dein Fahrzeug gilt der Wartungsplan des Herstellers.",
  },
  blocks: [
    { type: "heading", text: "Was der Motorluftfilter macht" },
    { type: "paragraph", text: "Die Verbrennung im Motor benötigt Luft. Bevor diese in den Ansaugtrakt gelangt, entfernt der Filter einen großen Teil der mitgeführten Staub- und Schmutzpartikel. Das schützt empfindliche Motorbauteile vor abrasiven Verunreinigungen. Mit der Zeit sammeln sich Partikel im Filtermaterial und können die Luftzufuhr einschränken." },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Der Motorluftfilter ist nicht mit dem **Innenraumfilter bzw. Pollenfilter** identisch. Letzterer filtert die Luft für die Fahrzeuginsassen." },
    { type: "heading", text: "Übliche Wechselintervalle" },
    { type: "subheading", text: "Normale Fahrbedingungen" },
    { type: "paragraph", text: "**Etwa 19.000 bis 24.000 km** ist ein häufiger Richtwert bei überwiegend asphaltierten Straßen und üblicher Luftqualität. Die Vorgabe deines Fahrzeugherstellers kann abweichen." },
    { type: "subheading", text: "Staubige oder unbefestigte Straßen" },
    { type: "paragraph", text: "Schotterpisten, Feldwege, Baustellen und sehr trockene Gegenden lassen den Filter schneller verschmutzen. Wenn das zu deinem Alltag gehört, prüfe ihn am besten bei jedem Ölwechsel." },
    { type: "subheading", text: "Dichter Stadtverkehr und starke Luftverschmutzung" },
    { type: "paragraph", text: "Feine Partikel aus belasteter Umgebungsluft können den Filter bei gleicher Kilometerleistung stärker beanspruchen als Fahrten auf weniger belasteten Strecken. Ein früherer Ersatz kann erforderlich sein." },
    { type: "heading", text: "Motorluftfilter optisch prüfen" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Stelle den Motor ab und suche den Luftfilterkasten am Ansaugschlauch. Schlage bei Bedarf in der Betriebsanleitung nach.",
        "Öffne die Halteklammern oder Schrauben und nimm das Filterelement vorsichtig heraus. Achte darauf, dass kein Schmutz in den Ansaugkanal gelangt.",
        "Betrachte Filtermaterial und Falten auf Staub, Blätter, Beschädigungen und zugesetzte Bereiche.",
        "**Weiß oder cremefarben:** meist neu oder nur leicht gebraucht; kein sofortiger Handlungsbedarf.",
        "**Leicht grau mit etwas Schmutz:** gebraucht, aber möglicherweise noch einsatzfähig; Intervall und Zustand berücksichtigen.",
        "**Dunkelgrau oder braun, stark zugesetzte Falten oder kaum Lichtdurchlass:** Filter ersetzen. Sichtprüfung ist nur eine Orientierung; Materialart und Herstellerangaben zählen ebenfalls.",
      ],
    },
    { type: "paragraph", text: "Beim Einbau muss das richtige Ersatzteil sauber und dicht sitzen. Bei Unsicherheit die Werkstatt prüfen lassen." },
    { type: "heading", text: "Mögliche Anzeichen eines stark verschmutzten Filters" },
    { type: "paragraph", text: "Die folgenden Symptome haben **mehrere mögliche Ursachen**. Der Luftfilter ist lediglich ein leicht zu kontrollierender Ausgangspunkt." },
    { type: "subheading", text: "Schlechtere Gasannahme oder träge Beschleunigung" },
    { type: "paragraph", text: "Ein stark eingeschränkter Luftstrom kann die Motorreaktion beeinträchtigen. Ähnliche Symptome verursachen aber auch Zündkerzen, Kraftstoffversorgung oder Sensoren." },
    { type: "subheading", text: "Unruhiger Leerlauf" },
    { type: "paragraph", text: "Schwankende Drehzahl oder unruhiger Motorlauf können mit der Luftversorgung zusammenhängen, sind aber nicht spezifisch für einen verschmutzten Filter." },
    { type: "subheading", text: "Leicht erhöhter Kraftstoffverbrauch" },
    { type: "paragraph", text: "Unter bestimmten Umständen kann ein zugesetzter Filter den Verbrauch beeinflussen. Wie stark, hängt von Motorsteuerung und Grad der Verstopfung ab. Ein schlechterer Verbrauch allein beweist keinen Filterdefekt." },
    { type: "subheading", text: "Motorkontrollleuchte" },
    { type: "paragraph", text: "In einzelnen Fällen kann stark eingeschränkte Ansaugluft einen Fehler auslösen. **Lass den Fehlerspeicher auslesen**, statt anzunehmen, dass ein neuer Filter die Warnleuchte automatisch beseitigt." },
    { type: "heading", text: "Folgen, wenn der Filter stark zugesetzt bleibt" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Die Luftversorgung kann zunehmend eingeschränkt werden.",
        "Bei Überlastung des Filtermediums können im ungünstigen Fall feinere Partikel in den Ansaugtrakt gelangen.",
        "Motorleistung und Kraftstoffverbrauch können unter bestimmten Bedingungen leiden.",
        "Komponenten im Ansaugsystem können stärker belastet werden.",
      ],
    },
    { type: "paragraph", text: "Wechsel den Filter passend zum Fahrzeug, statt ihn ohne Notwendigkeit übermäßig häufig zu ersetzen." },
    { type: "heading", text: "Motorluftfilterwechsel dokumentieren" },
    { type: "paragraph", text: "Halte in CarCare Diary fest:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Wechsels",
        "Kilometerstand",
        "Filtermarke oder Teilenummer",
        "Zustand des alten Filters und besondere Einsatzbedingungen",
        "Nächsten geplanten Prüftermin oder Wechsel nach Herstellerplan",
      ],
    },
    { type: "paragraph", text: "So bleibt klar, wann der Luftfilter zuletzt ersetzt wurde. Eine Erinnerung nach Kilometerstand kann helfen, den nächsten Service nicht zu übersehen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-motorluftfilter-wechseln",
  cta: {
    kind: "replacement",
    headline: "Motorluftfilterwechsel festhalten",
    endHeadline: "Behalte jeden Filterwechsel im Blick",
    image: "log",
    subtitle: "Speichere Datum, Kilometerstand und Filtertyp und plane die nächste Kontrolle.",
    endSubtitle: "Dokumentiere deine Wartungen und nutze Erinnerungen nach Kilometerstand.",
    imageAlt: "CarCare Diary: Motorluftfilterwechsel als Wartungseintrag",
  },
  seo: {
    title: "Motorluftfilter wechseln: Wann und wie erkennen? | CarCare Diary",
    description: "Wie oft sollte der Motorluftfilter gewechselt werden? Erfahre, wann staubige Fahrbedingungen einen früheren Wechsel erfordern und wie du den Filter kontrollierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-engine-air-filter" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-engine-air-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceEngineAirFilterDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
