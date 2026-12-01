import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-reifendruck-pruefen";

const faqs = [
  {
    question: "Wie oft sollte man den Reifendruck prüfen?",
    answer: "Mindestens einmal im Monat und vor längeren Fahrten. Reifen verlieren auch ohne Loch allmählich Luft; zusätzlich verändert die Außentemperatur den Druck. Regelmäßige Kontrollen helfen, Veränderungen frühzeitig zu erkennen.",
  },
  {
    question: "Was bedeutet Reifendruck bei kalten Reifen?",
    answer: "Damit ist der Druck gemeint, bevor sich der Reifen durch die Fahrt erwärmt hat - typischerweise nach mindestens drei Stunden Standzeit. Die Herstellerangaben beziehen sich auf diesen Zustand. Eine Messung direkt nach der Fahrt kann einen zu hohen Wert anzeigen.",
  },
  {
    question: "Wie viel bar oder PSI sollte mein Reifen haben?",
    answer: "Den korrekten Wert findest du auf dem Fahrzeugaufkleber, häufig im Türrahmen auf der Fahrerseite, oder in der Betriebsanleitung. Nutze **nicht** den Maximaldruck auf der Reifenflanke. Vorder- und Hinterräder können verschiedene Werte haben; Beladung und Reifengröße spielen ebenfalls eine Rolle.",
  },
  {
    question: "Wie beeinflusst die Temperatur den Reifendruck?",
    answer: "Als grobe physikalische Faustregel verändert sich der Druck um etwa **1 PSI (rund 0,07 bar) pro 5,5 °C Temperaturänderung**. Deshalb kann der im Sommer korrekte Druck bei kaltem Herbst- oder Winterwetter deutlich zu niedrig sein.",
  },
  {
    question: "Welche Risiken hat zu niedriger Reifendruck?",
    answer: "Die stärkere Verformung erzeugt Wärme, erhöht den Verschleiß und kann Bremsverhalten und Lenkpräzision verschlechtern. Außerdem steigt der Kraftstoffverbrauch. Bei schwerer Unterfüllung ist sogar ein Reifenplatzer möglich.",
  },
  {
    question: "Welche Risiken hat zu hoher Reifendruck?",
    answer: "Ein überfüllter Reifen kann weniger gleichmäßig auf der Straße aufliegen, schlechter haften und empfindlicher auf harte Stöße reagieren. Häufig verschleißt die Mitte der Lauffläche schneller. Maßgeblich bleibt der für dein Fahrzeug angegebene Betriebsdruck.",
  },
  {
    question: "Wie halte ich Reifendruckkontrollen fest?",
    answer: "Trage Datum, überprüfte Reifen und eventuelle Korrekturen ein. Mit CarCare Diary kannst du Reifenarbeiten und Kontrollen mit Notizen dokumentieren und sie später zusammen mit der übrigen Fahrzeugwartung wiederfinden.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Reifendruck prüfen",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Wann sollte man den Reifendruck prüfen?",
    lede: "Der Reifendruck wird bei der regelmäßigen Fahrzeugpflege leicht vergessen, obwohl er sich direkt auf Sicherheit, Kraftstoffverbrauch, Fahrverhalten und Reifenverschleiß auswirkt. Kontrolliere ihn mindestens einmal im Monat und vor längeren Fahrten. Entscheidend ist der vom Fahrzeughersteller empfohlene Wert auf dem Aufkleber an der Fahrertür oder in der Betriebsanleitung - nicht der auf der Reifenflanke angegebene Maximaldruck.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Prüfe den Reifendruck **mindestens einmal im Monat** und **vor längeren Fahrten**. Orientiere dich am **vorgeschriebenen Druck für dein Fahrzeug**, den du meist im Bereich der Fahrertür oder in der Betriebsanleitung findest. Der Wert auf der Reifenflanke ist nicht automatisch der richtige Betriebsdruck.",
  },
  blocks: [
    { type: "heading", text: "Wann solltest du den Reifendruck kontrollieren?" },
    { type: "subheading", text: "Einmal im Monat" },
    { type: "paragraph", text: "Reifen verlieren mit der Zeit auch ohne sichtbare Beschädigung etwas Luft. Eine monatliche Kontrolle dauert nur wenige Minuten und hilft, einen schleichenden Druckverlust zu erkennen, bevor er das Fahrverhalten oder die Abnutzung beeinträchtigt." },
    { type: "subheading", text: "Vor längeren Fahrten" },
    { type: "paragraph", text: "Prüfe den Druck vor einer langen Strecke, besonders wenn das Fahrzeug zuvor länger gestanden hat. Korrekt befüllte Reifen reduzieren den Rollwiderstand und die Wärmeentwicklung bei längeren Autobahnfahrten." },
    { type: "subheading", text: "Bei größeren Temperaturwechseln" },
    { type: "paragraph", text: "Bei Kälte sinkt der Reifendruck, bei Wärme steigt er. Gerade beim Übergang zu Winter oder Sommer lohnt es sich, alle vier Reifen zu kontrollieren und gegebenenfalls anzupassen." },
    { type: "subheading", text: "Wenn die Reifendruck-Warnleuchte aufleuchtet" },
    { type: "paragraph", text: "Viele Fahrzeuge besitzen ein Reifendruckkontrollsystem (RDKS, englisch TPMS). Die Warnleuchte meldet, wenn der Druck deutlich unter den Sollwert fällt. Prüfe dann alle Reifen. Je nach System wird der betroffene Reifen nicht einzeln angezeigt. Warte nicht erst auf eine Warnung, um regelmäßig nachzumessen." },
    { type: "heading", text: "Warum bei kalten Reifen messen?" },
    { type: "paragraph", text: "Die Herstellervorgaben gelten für **kalte Reifen**. Das bedeutet in der Regel, dass das Fahrzeug seit mindestens drei Stunden nicht gefahren wurde oder nur eine sehr kurze Strecke von weniger als ungefähr 1,6 km langsam zurückgelegt hat." },
    { type: "paragraph", text: "Während der Fahrt erwärmen sich Reifen und Luft. Der angezeigte Druck steigt dadurch vorübergehend. Wenn du direkt nach einer längeren Fahrt misst, kann der Wert höher sein als der eigentliche Kaltluftdruck." },
    { type: "paragraph", text: "Am einfachsten misst du morgens vor der ersten Fahrt. Nutze die Einheit der Herstellerangabe - in Deutschland oft **bar** oder **kPa**, andernorts **PSI**. Zur Orientierung: **1 bar entspricht ungefähr 14,5 PSI**. Vorder- und Hinterachse können unterschiedliche Sollwerte haben; bei voller Beladung gelten unter Umständen andere Werte." },
    { type: "heading", text: "Anzeichen für zu niedrigen Reifendruck" },
    { type: "subheading", text: "Die RDKS-Warnleuchte leuchtet" },
    { type: "paragraph", text: "Das System hat einen auffälligen Druckverlust festgestellt. Prüfe alle vier Reifen, denn eine allgemeine Warnleuchte zeigt nicht immer den betroffenen Reifen an." },
    { type: "subheading", text: "Das Auto fährt oder lenkt sich anders" },
    { type: "paragraph", text: "Ein schwammiges, schwerfälliges oder unpräzises Lenkgefühl kann auf einen oder mehrere Reifen mit zu wenig Druck hindeuten. Bei deutlich unterschiedlichem Druck links und rechts kann das Fahrzeug leicht zur Seite ziehen." },
    { type: "subheading", text: "Ein Reifen sieht sichtbar weich aus" },
    { type: "paragraph", text: "Starker Druckverlust kann als abgeflachte Aufstandsfläche erkennbar sein. Allerdings kann ein Reifen auch mit erheblich zu niedrigem Druck äußerlich normal aussehen. Eine Sichtprüfung ersetzt deshalb kein Messgerät." },
    { type: "subheading", text: "Der Kraftstoffverbrauch steigt" },
    { type: "paragraph", text: "Zu wenig Luft erhöht den Rollwiderstand. Wenn der Verbrauch ohne erkennbaren anderen Grund zunimmt, lohnt sich eine Druckkontrolle." },
    { type: "heading", text: "Was passiert, wenn du den Reifendruck ignorierst?" },
    { type: "paragraph", text: "Bei zu niedrigem Druck verformt sich der Reifen während der Fahrt stärker und erwärmt sich übermäßig. Mögliche Folgen:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ungleichmäßiger oder beschleunigter Profilverschleiß und kürzere Reifenlebensdauer",
        "Schlechtere Bremsleistung und weniger präzises Fahrverhalten",
        "Höherer Kraftstoffverbrauch durch mehr Rollwiderstand",
        "Größere Anfälligkeit für Reifenschäden durch starke Verformung",
        "Bei massivem Druckverlust ein erhöhtes Risiko für einen Reifenschaden bis hin zum Platzen während der Fahrt",
      ],
    },
    { type: "paragraph", text: "Auch **zu hoher** Reifendruck ist ungünstig: Die Aufstandsfläche kann kleiner werden, der Grip sinken und die Profilmitte schneller verschleißen. Pumpe Reifen nicht routinemäßig über den vom Fahrzeughersteller vorgesehenen Wert hinaus auf." },
    { type: "heading", text: "Reifendruckkontrollen dokumentieren" },
    { type: "paragraph", text: "Notiere bei jeder Kontrolle:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Das Datum der Messung",
        "Welche Reifen auf welchen Wert korrigiert wurden",
        "Auffälligkeiten wie wiederholten Druckverlust, der auf eine schleichende Undichtigkeit hinweisen kann",
      ],
    },
    { type: "paragraph", text: "In CarCare Diary kannst du Reifenkontrollen, Reifenwechsel und andere Reifenarbeiten mit Datum und Notizen pro Fahrzeug speichern. So bleibt die Wartung nachvollziehbar." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-reifendruck-pruefen",
  cta: {
    kind: "interval",
    headline: "Halte deine Reifendruckkontrollen fest",
    endHeadline: "Deine Reifenwartung auf einen Blick",
    image: "log",
    subtitle: "Dokumentiere Reifenkontrollen, Reifenwechsel und Wartung mit Datum und Notizen an einem Ort.",
    endSubtitle: "Behalte Reifenarbeiten und die gesamte Wartungshistorie deines Autos im Blick.",
    imageAlt: "CarCare Diary: Fahrzeugwartung dokumentieren",
  },
  seo: {
    title: "Reifendruck prüfen: Wie oft, welcher Druck und worauf achten? | CarCare Diary",
    description: "Wie oft solltest du den Reifendruck prüfen? Erfahre, warum kalte Reifen wichtig sind, wo der richtige Wert steht und welche Warnzeichen du beachten solltest.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-check-tire-pressure" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-check-tire-pressure" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToCheckTirePressureDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
