import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-scheibenwischer-wechseln";

const faqs = [
  {
    question: "Wie oft sollte man Scheibenwischer wechseln?",
    answer: "Ein verbreiteter Richtwert ist alle 6 bis 12 Monate. Im sonnigen Klima oder bei häufigem Eis- und Schneekontakt kann der Verschleiß schneller auftreten; bei milden Bedingungen halten gute Blätter manchmal länger. Entscheidend ist die Wischleistung. Entstehen Schlieren, Ruckeln oder ungewischte Stellen, ist der Wechsel fällig.",
  },
  {
    question: "Woran erkennt man verschlissene Wischerblätter?",
    answer: "Typische Anzeichen sind Streifen, Schmieren, Rattern, Quietschen, eingerissenes Gummi und Bereiche, die nicht richtig gereinigt werden. Solche Probleme beeinträchtigen die Sicht bei Regen und sollten zeitnah behoben werden.",
  },
  {
    question: "Muss man vordere und hintere Scheibenwischer zusammen wechseln?",
    answer: "Nicht unbedingt. Prüfe den Heckwischer aber bei jeder Kontrolle mit. An Kombis, SUVs und Schrägheckfahrzeugen wird er oft vergessen, obwohl das Gummi ebenfalls altert. Die passende Länge und Befestigung können von den Frontwischern abweichen.",
  },
  {
    question: "Halten verschiedene Wischerblatt-Typen unterschiedlich lange?",
    answer: "Ja. Klassische Bügelwischer sind weit verbreitet und oft günstig. Flachbalkenwischer verteilen den Anpressdruck über einen vorgekrümmten Träger und können unter bestimmten Bedingungen gleichmäßiger wischen. Hybridwischer verbinden Elemente beider Bauformen. Hochwertige Blätter schneiden häufig besser ab als sehr günstige Varianten, unabhängig vom Typ.",
  },
  {
    question: "Kann ich Scheibenwischer selbst wechseln?",
    answer: "In vielen Fällen ja. Die Blätter werden über eine passende Halterung am Wischerarm befestigt und lassen sich innerhalb weniger Minuten ohne Spezialwerkzeug austauschen. Achte auf die korrekte Länge und Befestigung: Fahrer-, Beifahrer- und Heckscheibe können unterschiedliche Größen verwenden. Schütze die Scheibe davor, dass der unbestückte Wischerarm zurückschlägt.",
  },
  {
    question: "Wie erfasse ich einen Scheibenwischerwechsel?",
    answer: "Speichere das Datum, die ausgetauschten Positionen und gegebenenfalls Modell oder Hersteller. In CarCare Diary kannst du einen einfachen Wartungseintrag anlegen und später nachvollziehen, wann die Wischer zuletzt erneuert wurden.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Scheibenwischer wechseln",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Wann sollte man Scheibenwischer wechseln?",
    lede: "Wischerblätter gehören zu den einfachen Wartungsteilen, sind für gute Sicht aber besonders wichtig. Viele Autofahrer ersetzen sie etwa alle **6 bis 12 Monate**. Sonne, Frost, Schmutz und die Qualität des Gummis können die Lebensdauer deutlich verkürzen. Ausschlaggebend ist letztlich, ob der Scheibenwischer die Scheibe zuverlässig sauber bekommt, nicht allein das Einbaudatum.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Als grober Richtwert gelten **6 bis 12 Monate**. Hinterlassen die Wischerblätter Schlieren, ruckeln sie über die Scheibe oder bleiben Bereiche ungeputzt, sollten sie unabhängig vom Alter ersetzt werden.",
  },
  blocks: [
    { type: "heading", text: "Wie lange halten Wischerblätter?" },
    { type: "paragraph", text: "Gummi altert durch UV-Strahlung, Temperaturschwankungen, Ozon und die Reibung an der Scheibe. Je nach Klima unterscheidet sich die Haltbarkeit:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Heißes, sonniges Klima:** UV-Licht und Hitze lassen die Gummilippen schneller verhärten oder reißen. Steht das Auto häufig in direkter Sonne, sind kürzere Prüf- und Wechselintervalle sinnvoll.",
        "**Kälte, Eis und Schnee:** Festgefrorene Wischer, Eisreste und extreme Kälte können die Wischkante beschädigen. Spezielle Winterwischer können unter solchen Bedingungen hilfreich sein.",
        "**Mildes Klima und mäßige Nutzung:** Hochwertige Wischerblätter halten teils zwölf Monate oder länger, solange sie sauber wischen und keine Verschleißerscheinungen zeigen.",
      ],
    },
    { type: "heading", text: "Typische Anzeichen für einen nötigen Wechsel" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Schlieren und Schmierfilm:** Statt das Wasser sauber abzuziehen, bleiben Streifen oder ein dünner Film zurück. Ursache sind oft verhärtete oder verschmutzte Wischlippen.",
        "**Ruckeln oder Springen:** Der Wischer bewegt sich nicht gleichmäßig, sondern hüpft über das Glas. Dahinter können ein verformtes Blatt, zu geringe Federkraft des Wischerarms oder Schmutz stecken.",
        "**Quietschen oder Kreischen:** Ungewöhnliche Geräusche können entstehen, wenn das Gummi trocken oder hart ist, die Scheibe verschmutzt ist oder das Blatt nicht gleichmäßig aufliegt.",
        "**Sichtbar beschädigtes Gummi:** Risse, eingerissene Kanten oder vom Träger gelöste Gummiteile beeinträchtigen die Reinigung.",
        "**Nicht gewischte Bereiche:** Bleiben immer dieselben Stellen nass, hat der Wischer nicht mehr über die gesamte Länge ausreichend Kontakt zur Scheibe.",
      ],
    },
    { type: "heading", text: "Warum gute Scheibenwischer sicherheitsrelevant sind" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Eingeschränkte Sicht bei Regen lässt weniger Zeit, auf Hindernisse zu reagieren.",
        "Schlieren verstärken nachts die Blendung durch entgegenkommende Scheinwerfer.",
        "Bei plötzlichem Starkregen bleibt keine Zeit, verschlissene Blätter unterwegs zu reparieren.",
        "Der rechtzeitige Wischerwechsel ist vergleichsweise günstig und verbessert die Sicht unmittelbar.",
      ],
    },
    { type: "heading", text: "Wischerwechsel dokumentieren" },
    { type: "paragraph", text: "CarCare Diary kann auch kleine Wartungsarbeiten wie Scheibenwischerwechsel speichern. Notiere:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Austauschs",
        "Ob vordere, hintere oder alle Wischer ersetzt wurden",
        "Modell, Größe oder Hersteller der Wischerblätter",
        "Grund des Wechsels, zum Beispiel Winterverschleiß oder Schlieren",
      ],
    },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-scheibenwischer-wechseln",
  cta: {
    kind: "replacement",
    headline: "Scheibenwischerwechsel einfach festhalten",
    endHeadline: "Deine Wischerwechsel an einem Ort",
    image: "log",
    subtitle: "Notiere Wischermodell, Einbaudatum und den Grund für den Austausch.",
    endSubtitle: "Sieh jederzeit, wann vorne oder hinten zuletzt neue Wischer eingebaut wurden.",
    imageAlt: "Scheibenwischerwechsel als Wartungseintrag in CarCare Diary",
  },
  seo: {
    title: "Scheibenwischer wechseln: Wann ist es Zeit? | CarCare Diary",
    description: "Wann Scheibenwischer wechseln? Erfahre, welche Streifen, Geräusche und Schäden für verschlissene Wischerblätter sprechen und wie du den Wechsel notierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-windshield-wipers" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-windshield-wipers" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceWindshieldWipersDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
