import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-vibriert-ursachen";

const faqs = [
  {
    question: "Warum vibriert mein Auto nur bei hoher Geschwindigkeit?",
    answer: "Tritt das Zittern vor allem in einem bestimmten höheren Geschwindigkeitsbereich auf, ist eine Radunwucht eine häufige Ursache. Sie lässt sich durch Auswuchten prüfen. Auch Reifen mit Strukturunterschieden, verschlissene Radlager oder Probleme an der Antriebswelle kommen infrage.",
  },
  {
    question: "Warum vibriert mein Auto beim Bremsen?",
    answer: "Pulsieren im Pedal oder Lenkrad beim Bremsen hängt häufig mit ungleichmäßiger Bremsscheibendicke oder Ablagerungen auf der Oberfläche zusammen. Dadurch greifen die Beläge abwechselnd stärker und schwächer. Lass die Bremsanlage kontrollieren.",
  },
  {
    question: "Warum ruckelt mein Auto im Leerlauf?",
    answer: "Bei laufendem Motor im Stand kommen vor allem Verbrennungsaussetzer, undichte Ansaugschläuche, verschmutzte Drosselklappe oder defekte Motorlager infrage. Zündkerzen, Zündspulen oder Einspritzdüsen können ungleichmäßige Verbrennung verursachen.",
  },
  {
    question: "Warum vibriert mein Auto beim Beschleunigen?",
    answer: "Mögliche Ursachen sind Zündaussetzer unter Last, verschlissene Gleichlaufgelenke, Probleme an Antriebswellen oder Motorlagern sowie Reifen- und Radfehler. Tritt Klicken insbesondere beim Beschleunigen in einer Kurve auf, sollten auch die Antriebsgelenke geprüft werden.",
  },
  {
    question: "Können Reifen ein Auto zum Vibrieren bringen?",
    answer: "Ja. Unwucht, ungleichmäßiger Verschleiß, Standplatten, Alterung oder innere Reifenschäden gehören zu den häufigen Ursachen. Eine Sichtprüfung und das Auswuchten sind mögliche erste Schritte, ersetzen aber keine Fachkontrolle bei ernsthaften Symptomen.",
  },
  {
    question: "Wie halte ich Reparaturen wegen Vibrationen fest?",
    answer: "Erfasse Beschreibung, Zeitpunkt und Kilometerstand sowie die Fahrsituation, in der das Problem auftritt. Nach der Reparatur notiere die gefundene Ursache und die verwendeten Teile. CarCare Diary unterstützt solche Informationen als Notizen zu Serviceeinträgen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Auto vibriert",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum vibriert oder ruckelt mein Auto?",
    lede: "Vibrationen können je nach Zeitpunkt ganz unterschiedliche Ursachen haben. Ein Auto, das bei hoher Geschwindigkeit zittert, hat möglicherweise ein anderes Problem als eines, das **beim Bremsen, im Leerlauf oder beim Beschleunigen** ruckelt. Der wichtigste erste Hinweis ist deshalb, wann und wie die Vibration auftritt.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dieser Ratgeber liefert mögliche Ursachen, keine Diagnose. Beeinträchtigen die Vibrationen Bremsen, Lenkung oder Fahrstabilität oder treten sie plötzlich und stark auf, sicher anhalten und das Fahrzeug prüfen lassen.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "- **Bei hohem Tempo:** Oft Radunwucht oder Reifenprobleme. - **Beim Bremsen:** Häufig ungleichmäßige Bremsscheibenoberflächen oder Bremsprobleme. - **Im Leerlauf:** Möglicherweise Verbrennungsaussetzer oder verschlissene Motorlager. - **Beim Beschleunigen:** Unter anderem Gleichlaufgelenke, Antriebswelle, Zündaussetzer oder Reifen.",
  },
  blocks: [
    { type: "heading", text: "Wann du nicht weiterfahren solltest" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Die Vibration setzt plötzlich oder sehr stark ein.",
        "Gleichzeitig erscheint eine Warnleuchte.",
        "Die Bremswirkung ist beeinträchtigt, das Auto zieht zur Seite oder das Pedal pulsiert deutlich.",
        "Das Lenkrad fühlt sich instabil oder schwer beherrschbar an.",
        "Schleifende, klickende oder dumpf schlagende Geräusche begleiten das Zittern.",
      ],
    },
    { type: "heading", text: "Häufige Ursachen nach Situation" },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Vibrationen bei hoher Geschwindigkeit",
          items: [
            "**Radunwucht:** Unterschiedliche Massenverteilung erzeugt eine Schwingung, die mit der Geschwindigkeit zunimmt. Oft ist sie in einem bestimmten Geschwindigkeitsbereich besonders spürbar. Räder auswuchten lassen.",
            "**Reifen mit Höhenschlag oder Strukturfehler:** Unterschiede in Steifigkeit oder Form können unter Fahrtlast Vibrationen auslösen, auch wenn äußerlich wenig sichtbar ist.",
            "**Verschlissenes Radlager:** Kann Dröhnen oder Brummen und geschwindigkeitsabhängige Vibrationen verursachen. Das Geräusch kann sich bei Gewichtsverlagerung verändern.",
            "**Antriebswelle oder Gelenke:** Beschädigte, verbogene Wellen oder verschlissene Gelenke können bei bestimmten Geschwindigkeiten schwingen.",
          ],
        },
        {
          title: "Vibrationen beim Bremsen",
          items: [
            "**Bremsscheibe mit ungleichmäßiger Dicke oder Ablagerungen:** Die Bremsbeläge greifen während der Umdrehung ungleichmäßig. Das fühlt sich als Pulsieren im Pedal oder Lenkrad an; häufig vereinfacht als „verzogene Bremsscheibe“ bezeichnet.",
            "**Klemmender Bremssattel:** Wenn die Bremse nicht vollständig löst, können ungleichmäßige Bremskräfte, Vibrationen und Wärme entstehen, manchmal mit Brandgeruch am Rad.",
          ],
        },
        {
          title: "Ruckeln im Leerlauf",
          items: [
            "**Zünd- oder Verbrennungsaussetzer:** Defekte Zündkerze, Zündspule oder Einspritzdüse kann dazu führen, dass ein Zylinder nicht richtig arbeitet. Der Motor läuft unruhig.",
            "**Verschlissenes Motorlager:** Es überträgt dann die normalen Motorschwingungen stärker in die Karosserie, besonders im Stand.",
            "**Falschluft im Ansaugsystem:** Eine Undichtigkeit kann das Luft-Kraftstoff-Verhältnis stören und unruhigen Leerlauf auslösen.",
          ],
        },
        {
          title: "Vibrationen beim Beschleunigen",
          items: [
            "**Gleichlaufgelenk oder Antriebsachse:** Vor allem bei Frontantrieb können verschlissene Gelenke unter Last vibrieren; beim Beschleunigen in Kurven ist mitunter Klicken zu hören.",
            "**Verbrennungsaussetzer unter Last:** Ein Zündproblem kann bei höherer Last deutlich stärker auftreten als im Leerlauf.",
            "**Reifen oder Rad unter Last:** Unwucht oder innere Reifenschäden können sich beim Beschleunigen verstärken.",
          ],
        },
      ],
    },
    { type: "heading", text: "Welche früheren Wartungen helfen bei der Ursachenfindung?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Wann Reifen zuletzt ausgewuchtet oder ihre Positionen getauscht wurden.",
        "Reifenalter und Laufleistung; mit zunehmendem Alter können Probleme wahrscheinlicher werden.",
        "Frühere Arbeiten an Bremsscheiben und Belägen.",
        "Wartungen an Zündkerzen und Zündanlage.",
        "Arbeiten an Fahrwerk und Lenkung.",
        "Frühere Reparaturen an Antriebswelle oder Gleichlaufgelenken.",
      ],
    },
    { type: "heading", text: "Symptome und Reparaturen dokumentieren" },
    { type: "paragraph", text: "Notiere neue Vibrationen mit Datum, Kilometerstand und der genauen Situation: bei welchem Tempo, nur beim Bremsen, im Stand, beim Beschleunigen oder in Kurven. Wenn der Fehler behoben wurde, halte Diagnose, Arbeit und Teile fest. In CarCare Diary kannst du diese Notizen in der Fahrzeugwartungshistorie speichern." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-vibriert-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Auto vibriert: Ursachen beim Fahren & Bremsen | CarCare Diary",
    description: "Dein Auto ruckelt oder vibriert? Unterschiede bei Autobahntempo, Bremsen, Leerlauf und Beschleunigung und wann du anhalten solltest.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-shaking" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-shaking" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsMyCarShakingDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
