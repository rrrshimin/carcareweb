import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-zahnriemen-wechseln";

const faqs = [
  {
    question: "Wie oft muss der Zahnriemen gewechselt werden?",
    answer: "Viele Hersteller nennen ungefähr 97.000 bis 161.000 km und zusätzlich ein Höchstalter, oft 5 bis 7 Jahre. Das sind lediglich Beispiele; einige Motoren haben ganz andere Werte. Wer wenig fährt, kann den Zahnriemen trotzdem wegen seines Alters wechseln müssen. Nur der Wartungsplan für deinen Motor ist verbindlich.",
  },
  {
    question: "Was unterscheidet Zahnriemen und Steuerkette?",
    answer: "Ein Zahnriemen besteht aus verstärktem Gummi und hat gewöhnlich ein vom Hersteller festgelegtes Wechselintervall. Eine Steuerkette besteht aus Metall, wird geschmiert und soll oft lange halten. Auch Steuerketten können sich längen oder durch defekte Spanner Probleme machen. Prüfe anhand der Motordaten, welche Variante verbaut ist.",
  },
  {
    question: "Was ist ein Interferenzmotor?",
    answer: "Bei einem Interferenzmotor nutzen Kolben und Ventile zu verschiedenen Zeitpunkten denselben Raum im Zylinder. Der Steuertrieb sorgt dafür, dass sie sich nicht berühren. Reißt der Zahnriemen, können sie zusammenstoßen und schwere Schäden verursachen. Bei einem Freiläufermotor ist konstruktiv mehr Abstand vorhanden; der Motor bleibt dennoch stehen.",
  },
  {
    question: "Kündigt sich ein Zahnriemenriss an?",
    answer: "Oft nicht. Manche Motoren zeigen Geräusche oder Startprobleme, häufig gibt es aber keine eindeutigen Symptome. Deshalb darf man den Zahnriemen nicht erst bei hörbarem Verschleiß wechseln. Die Herstellerintervalle müssen eingehalten werden.",
  },
  {
    question: "Sollte man den kompletten Zahnriemensatz wechseln?",
    answer: "Viele Werkstätten empfehlen, Spanner und Umlenkrollen sowie gegebenenfalls die Wasserpumpe im selben Arbeitsgang zu ersetzen. Diese Teile sind oft ähnlich alt, und erneuter Ausbau würde zusätzliche Arbeitskosten verursachen. Ob die Wasserpumpe dazugehört, hängt von der Motorkonstruktion ab.",
  },
  {
    question: "Wie kann ich den Zahnriemenwechsel nachhalten?",
    answer: "Speichere Datum, Kilometerstand und Informationen zu mitgewechselten Rollen, Wasserpumpe oder Dichtungen. CarCare Diary unterstützt Erinnerungen nach Zeit und Kilometerstand, damit du keine der beiden Grenzen übersiehst.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Zahnriemen wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man den Zahnriemen wechseln?",
    lede: "Bei Motoren mit Zahnriemen gehört der rechtzeitige Wechsel zu den wichtigsten Wartungsarbeiten. Viele Hersteller legen sowohl eine Kilometergrenze als auch ein maximales Alter fest, denn Gummi altert auch bei niedriger Laufleistung. **Das genaue Intervall steht im Wartungsplan deines Motors.** Reißt der Zahnriemen bei einem sogenannten Interferenzmotor, können Ventile und Kolben kollidieren. Dadurch droht ein schwerer Motorschaden.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Viele Hersteller nennen als grobe Orientierung **60.000 bis 100.000 Meilen (rund 97.000 bis 161.000 km)** und zusätzlich ein Höchstalter, häufig **5 bis 7 Jahre**. Diese Zahlen sind kein allgemeingültiges Wechselintervall. Prüfe unbedingt die Vorgaben für deinen Motor und halte die jeweils zuerst erreichte Grenze ein.",
  },
  blocks: [
    { type: "heading", text: "Zahnriemen oder Steuerkette?" },
    { type: "paragraph", text: "Bevor du ein Wechselintervall suchst, prüfe, welchen Antrieb dein Motor besitzt:" },
    {
      type: "table",
      headers: ["Bauteil", "Eigenschaften"],
      rows: [
        ["**Zahnriemen**", "Aus verstärktem Gummi. Wird nach Herstellerangaben je nach Kilometerstand und Alter gewechselt. Läuft meist leiser als eine Kette. Ein unterlassener Austausch kann zu einem plötzlichen Ausfall führen."],
        ["**Steuerkette**", "Besteht aus Metallgliedern und wird durch Motoröl geschmiert. Sie ist häufig für eine lange Lebensdauer ausgelegt und hat oft kein fixes Wechselintervall. Auch Ketten und Spanner können jedoch verschleißen; bei Problemen gelten die Herstellervorgaben."],
      ],
    },
    { type: "heading", text: "Typische Zahnriemen-Wechselintervalle" },
    { type: "paragraph", text: "Die Intervalle unterscheiden sich je nach Hersteller und Motor. Kilometergrenze und Altersgrenze gelten parallel; entscheidend ist die zuerst erreichte." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Kilometergrenze:** Häufig werden etwa 60.000 bis 100.000 Meilen (97.000 bis 161.000 km) genannt. Ältere Motoren können kürzere, manche neuere längere Intervalle haben. Maßgeblich ist nur der konkrete Wartungsplan.",
        "**Altersgrenze:** Viele Hersteller nennen 5 bis 7 Jahre. Selbst bei jährlich nur wenigen Kilometern kann der Zahnriemen wegen Materialalterung fällig werden.",
        "**Zahnriemensatz:** Werkstätten empfehlen oft, Spannrollen, Umlenkrollen und bei entsprechender Konstruktion die Wasserpumpe mitzuwechseln. Der Zugang ist bereits geöffnet, und die Bauteile altern ebenfalls.",
      ],
    },
    { type: "heading", text: "Mögliche Warnzeichen für Zahnriemenprobleme" },
    { type: "paragraph", text: "Der Zahnriemen kann **ohne Vorwarnung** reißen. Das zuverlässigste Warnsignal ist ein überschrittenes Herstellungsintervall. Weitere Auffälligkeiten können sein:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tickern aus dem Motorraum:** Ein falsch gespannter oder alternder Zahnriemen kann rhythmische Geräusche verursachen. Ähnliche Geräusche entstehen aber auch durch Ventiltrieb, Ölmangel oder andere Komponenten.",
        "**Schlechter Motorstart:** Springt der Zahnriemen über, kann die Steuerzeit der Ventile nicht mehr stimmen. Der Motor startet dann schlecht oder läuft nach dem Start ungewöhnlich rau.",
        "**Zündaussetzer:** Falsche Ventilsteuerzeiten können Fehlzündungen begünstigen; Zündung und Kraftstoffversorgung kommen ebenfalls als Ursache infrage.",
        "**Ölverlust im Bereich der Zahnriemenabdeckung:** Undichte Kurbel- oder Nockenwellendichtungen können den Riemen mit Öl verunreinigen und seine Lebensdauer verkürzen. Dichtung und Riemen müssen zusammen beurteilt werden.",
        "**Fälligkeit laut Wartungsplan:** Ist die Kilometer- oder Altersgrenze überschritten, sollte der Wechsel unabhängig von spürbaren Symptomen eingeplant werden.",
      ],
    },
    { type: "heading", text: "Was passiert, wenn man den Zahnriemenwechsel verpasst?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ein Riemen kann plötzlich und ohne erkennbares Vorzeichen reißen.",
        "Bei **Interferenzmotoren** können Kolben und Ventile zusammenstoßen. Verbogene Ventile, beschädigte Kolben und schwere Schäden an Zylinderkopf oder Motorblock sind möglich.",
        "Bei **Freiläufermotoren** stoppt der Motor in der Regel ebenfalls und lässt sich bis zur Reparatur nicht starten, auch wenn eine Kollision von Kolben und Ventilen konstruktiv vermieden wird.",
        "Abschleppen und Notfallreparatur erhöhen die Kosten.",
        "Fällt der Motor während der Fahrt aus, kann eine gefährliche Verkehrssituation entstehen.",
      ],
    },
    { type: "heading", text: "Zahnriemenwechsel dokumentieren" },
    { type: "paragraph", text: "Bei Zahnriemen sind **Datum und Kilometerstand gleichermaßen wichtig**. Lege einen Wartungseintrag in CarCare Diary an und erfasse:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Wechsels, um die Altersgrenze zu verfolgen",
        "Kilometerstand beim Wechsel",
        "Ob Spannrollen, Umlenkrollen und Wasserpumpe ebenfalls ersetzt wurden",
        "Zusätzliche Arbeiten, etwa an Dichtungen oder anderen Motorkomponenten",
      ],
    },
    { type: "paragraph", text: "Mit Datums- und Kilometererinnerungen kannst du beide Grenzwerte im Blick behalten." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-zahnriemen-wechseln",
  cta: {
    kind: "replacement",
    headline: "Zahnriemenwechsel rechtzeitig planen",
    endHeadline: "Deine Zahnriemenhistorie immer parat",
    image: "log",
    subtitle: "Speichere Datum, Kilometerstand und mitgewechselte Teile in deiner Fahrzeughistorie.",
    endSubtitle: "Prüfe jederzeit, wann der letzte Wechsel war und welches Intervall als Nächstes gilt.",
    imageAlt: "CarCare Diary mit Zahnriemenwechsel im Wartungsprotokoll",
  },
  seo: {
    title: "Zahnriemen wechseln: Wann ist er fällig? | CarCare Diary",
    description: "Wann Zahnriemen wechseln? Warum Kilometerstand und Alter zählen, welche Warnzeichen auftreten und wie du den Wechsel rechtzeitig planst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-timing-belt" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-timing-belt" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whenToReplaceTimingBeltDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
