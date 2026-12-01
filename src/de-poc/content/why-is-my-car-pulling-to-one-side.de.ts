import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-zieht-zur-seite-ursachen";

const faqs = [
  {
    question: "Ist es gefährlich, wenn das Auto zur Seite zieht?",
    answer: "Es kommt auf Ursache und Stärke an. Leichtes Ziehen durch Reifendruck oder Spurabweichungen ist nicht immer unmittelbar gefährlich, muss aber behoben werden. Starkes, plötzliches Ziehen oder Abweichen beim Bremsen ist sicherheitsrelevant und erfordert eine zeitnahe Kontrolle.",
  },
  {
    question: "Kann falscher Reifendruck das Auto zur Seite ziehen lassen?",
    answer: "Ja. Deutlich unterschiedliche Drücke links und rechts können den Rollwiderstand verändern und das Auto zur Seite mit geringerem Druck ziehen lassen. Den Druck zu prüfen und auf den Herstellersollwert zu korrigieren ist ein sinnvoller erster Schritt.",
  },
  {
    question: "Was ist eine Achsvermessung und wie beeinflusst die Spur das Fahrverhalten?",
    answer: "Bei der Achsvermessung werden die Winkel der Räder zur Fahrbahn und zueinander geprüft. Ist beispielsweise die Spur verstellt, laufen Räder etwas nach innen oder außen statt in vorgesehener Richtung. Dadurch kann das Auto ziehen und Reifen schneller verschleißen. Schlaglöcher, Bordsteinkontakt oder Verschleiß sind mögliche Auslöser.",
  },
  {
    question: "Kann ein festsitzender Bremssattel das Auto zur Seite ziehen lassen?",
    answer: "Ja. Ein schwergängiger Sattel kann einen Bremsbelag auch ohne Pedaldruck gegen die Scheibe drücken. Das erzeugt einseitigen Widerstand und gegebenenfalls starke Wärme sowie ungleichmäßigen Belagverschleiß. Es handelt sich um ein sicherheitsrelevantes Bremsenproblem.",
  },
  {
    question: "Warum zieht mein Auto nur beim Bremsen?",
    answer: "Das spricht eher für eine ungleichmäßige Bremswirkung als für eine reine Spurabweichung. Ursachen können ein klemmender Bremssattel, beschädigter Bremsschlauch, ungleiche Beläge oder Probleme an einer Bremsscheibe sein. Bremsen sollten deshalb professionell geprüft werden.",
  },
  {
    question: "Kann die Neigung der Straße das Ziehen verursachen?",
    answer: "Ja. Leicht nach außen geneigte Fahrbahnen können bewirken, dass ein Fahrzeug etwas zum Fahrbahnrand tendiert. Ist die Tendenz auf einer ebenen Strecke genauso stark, liegt wahrscheinlich eine andere Ursache vor.",
  },
  {
    question: "Wie dokumentiere ich Achsvermessung und Reifenservice?",
    answer: "Erfasse das Datum und den Kilometerstand jeder Achsvermessung, die gemessenen oder korrigierten Werte, Reifenpositionswechsel und den Verschleiß. CarCare Diary kann auch Brems- und Fahrwerksarbeiten in der jeweiligen Fahrzeughistorie festhalten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Auto zieht zur Seite",
  hero: {
    category: "Fehlersuche",
    readTime: "4 Min. Lesezeit",
    title: "Warum zieht mein Auto beim Fahren zur Seite?",
    lede: "Wenn dein Auto ständig nach links oder rechts zieht, musst du laufend gegenlenken. Für die Ursachenfindung ist wichtig, **ob das während der Fahrt, nur beim Bremsen oder seit einem Schlagloch beziehungsweise Reifenwechsel passiert**. Einseitiges Ziehen beim Bremsen ist besonders sicherheitsrelevant und sollte zeitnah geprüft werden.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dies ist keine Diagnose. Bei starkem oder plötzlichem Ziehen, insbesondere beim Bremsen, sicher anhalten und vor der Weiterfahrt prüfen lassen.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "Häufige Ursachen sind **unterschiedlicher Reifendruck, verstellte Spur oder Radgeometrie, ungleichmäßiger Reifenverschleiß, ein klemmender Bremssattel sowie beschädigte Reifen oder Fahrwerksteile**. Prüfe zuerst den Reifendruck, weil sich das schnell und einfach ausschließen lässt. Zieht das Auto beim Bremsen zur Seite, ist eine fachliche Kontrolle dringend angezeigt.",
  },
  blocks: [
    { type: "heading", text: "Auto zieht beim normalen Fahren" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Unterschiedlicher Reifendruck:** Starke Druckunterschiede zwischen links und rechts auf derselben Achse erzeugen ungleichen Rollwiderstand. Das Fahrzeug kann zur Seite mit geringerem Druck ziehen. Alle vier Reifen prüfen.",
        "**Falsche Achsgeometrie:** Abweichende Spur- oder Sturzwerte führen dazu, dass die Räder nicht wie vorgesehen geradeaus rollen. Schlaglöcher, Bordsteinkontakt und Verschleiß können die Einstellung verändern.",
        "**Ungleichmäßig abgefahrene Reifen:** Stark unterschiedliche Profile oder Verschleißbilder beeinflussen das Abrollverhalten. Regelmäßiges Tauschen der Radpositionen kann Verschleiß ausgleichen; stark geschädigte Reifen müssen ersetzt werden.",
        "**Straßenneigung:** Viele Fahrbahnen fallen zur Entwässerung leicht zum Rand ab. Ein geringes Abdriften in diese Richtung ist normal. Zieht das Auto auch auf ebener Strecke dauerhaft, erklärt die Fahrbahnneigung das Problem nicht.",
      ],
    },
    { type: "heading", text: "Auto zieht beim Bremsen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Klemmender Bremssattel:** Löst ein Sattel nicht vollständig, schleift der Belag an der Scheibe. Das führt zu einseitigem Widerstand, teils deutlich stärkerem Ziehen beim Bremsen und ungewöhnlicher Wärme am betroffenen Rad.",
        "**Ungleichmäßig verschlissene Bremsbeläge:** Unterschiedliche Belagstärken oder Bremswirkung links und rechts können eine einseitige Bremskraft verursachen.",
        "**Beschädigter Bremsschlauch:** Ein innen beschädigter Schlauch kann hydraulischen Druck halten, obwohl das Pedal losgelassen wurde. Die Bremse löst dann möglicherweise nicht vollständig.",
      ],
    },
    { type: "paragraph", text: "**Einseitiges Ziehen beim Bremsen kann die Kontrolle bei einer Notbremsung beeinträchtigen. Nicht aufschieben.** Heiße Bremsenteile nicht berühren." },
    { type: "heading", text: "Was du zuerst prüfen kannst" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Reifendruck an allen vier Rädern kontrollieren, besonders links und rechts derselben Achse vergleichen.",
        "Reifen von außen auf Beulen, Schäden und deutlich ungleichmäßigen Abrieb ansehen.",
        "Festhalten, ob das Fahrzeug immer oder nur beim Bremsen zieht.",
        "Beobachten, ob das Lenkrad bei Geradeausfahrt mittig steht.",
        "Prüfen, ob kürzlich Reifen gewechselt, ein Schlagloch getroffen oder Fahrwerksteile repariert wurden.",
      ],
    },
    { type: "heading", text: "Welche Wartungseinträge helfen?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Ergebnis der letzten Achsvermessung.",
        "Letzter Reifenpositionswechsel und dokumentierte Abriebauffälligkeiten.",
        "Bremsenservice mit Zustand von Belägen und Bremssätteln.",
        "Schlagloch- oder Bordsteinkontakte, Reifenwechsel und Fahrwerksarbeiten.",
      ],
    },
    { type: "heading", text: "Spur- und Reifenservice dokumentieren" },
    { type: "paragraph", text: "In CarCare Diary kannst du Achsvermessungen, Reifenwechsel, Reifendruckbeobachtungen und Bremsarbeiten pro Fahrzeug mit Datum und Kilometerstand festhalten. So kann eine Werkstatt leichter nachvollziehen, was vor dem Auftreten des Problems geändert wurde." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-zieht-zur-seite-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Auto zieht nach links oder rechts: Ursachen | CarCare Diary",
    description: "Dein Auto zieht zur Seite? Reifendruck, Spur, Reifen und Bremsen als mögliche Ursachen und wann eine Werkstatt dringend nötig ist.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-pulling-to-one-side" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-pulling-to-one-side" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsMyCarPullingToOneSideDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
