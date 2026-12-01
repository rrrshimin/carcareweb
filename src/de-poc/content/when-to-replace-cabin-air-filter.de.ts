import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-innenraumfilter-wechseln";

const faqs = [
  {
    question: "Wie oft muss man den Innenraumfilter wechseln?",
    answer: "Einmal jährlich oder nach rund 19.000 bis 24.000 km ist ein häufiger Ausgangspunkt bei normalen Bedingungen. Bei hohem Pollenaufkommen, Staub, Rauch und starker Abgasbelastung kann früherer Ersatz nötig sein. Der Fahrzeughersteller gibt das maßgebliche Intervall vor.",
  },
  {
    question: "Woran erkennt man einen verschmutzten Innenraumfilter?",
    answer: "Ein schwacher Luftstrom, unangenehmer Geruch aus der Lüftung, mehr Staub im Innenraum oder länger beschlagene Scheiben sind mögliche Zeichen. Die Ursache kann aber auch an anderer Stelle im Klimasystem liegen. Prüfe den Filter zunächst optisch.",
  },
  {
    question: "Wo sitzt der Innenraumfilter?",
    answer: "Häufig hinter dem Handschuhfach, unter dem Armaturenbrett oder im Bereich unterhalb der Windschutzscheibe. Die Position unterscheidet sich je nach Modell. Die Betriebsanleitung erklärt den Zugang.",
  },
  {
    question: "Beeinflusst ein schmutziger Innenraumfilter die Klimaanlage?",
    answer: "Ja. Ein stark verstopfter Filter begrenzt den Luftstrom. Dadurch kann das System den Innenraum langsamer kühlen oder heizen. Der Filterwechsel verbessert den Luftdurchsatz, wenn der Filter tatsächlich die Ursache war.",
  },
  {
    question: "Ist der Innenraumfilter dasselbe wie der Motorluftfilter?",
    answer: "Nein. Der Motorluftfilter reinigt Ansaugluft für den Motor. Der Innenraumfilter filtert Luft, die über das Belüftungssystem in den Fahrgastraum gelangt. Beide haben unterschiedliche Einbauorte und Wechselpläne.",
  },
  {
    question: "Wie kann ich Innenraumfilterwechsel nachhalten?",
    answer: "Erfasse Datum, Kilometerstand, Filtertyp und Notizen. CarCare Diary ermöglicht Serviceeinträge und Erinnerungen nach Laufleistung oder Zeit.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Innenraumfilter wechseln",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Wann sollte man den Innenraumfilter wechseln?",
    lede: "Der **Innenraumfilter**, auch Pollenfilter genannt, reinigt die Luft, die über Lüftung, Heizung und Klimaanlage in den Fahrgastraum gelangt. Bei vielen Autos ist ein Wechsel etwa **einmal im Jahr oder nach rund 19.000 bis 24.000 km** (12.000 bis 15.000 Meilen) ein guter Ausgangspunkt. Starker Pollenflug, staubige Strecken, dichter Stadtverkehr und Rauch können einen früheren Austausch notwendig machen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bei normalen Bedingungen ist **jährlich oder nach etwa 19.000 bis 24.000 km** ein häufiger Orientierungswert. Bei viel Pollen, Staub, Rauch oder Abgasbelastung sollte der Filter früher geprüft und bei Bedarf gewechselt werden. Das genaue Intervall steht im Wartungsplan deines Fahrzeugs.",
  },
  blocks: [
    { type: "heading", text: "Was der Innenraumfilter macht" },
    { type: "paragraph", text: "Der Filter sitzt im Luftführungssystem von Heizung, Lüftung und Klimaanlage (HVAC). Die über die Lüftungsdüsen einströmende Außenluft passiert den Filter, bevor sie die Insassen erreicht. Er hält unter anderem Pollen, Staub, einen Teil feiner Partikel und weitere Verunreinigungen zurück. Je nach Filtertyp kann Aktivkohle zusätzlich bestimmte Gerüche reduzieren." },
    { type: "paragraph", text: "**Nicht verwechseln:** Der Innenraumfilter schützt vor allem die Luftqualität im Fahrzeug. Der **Motorluftfilter** schützt den Ansaugtrakt und den Motor. Es sind zwei verschiedene Bauteile mit getrennten Wechselintervallen." },
    { type: "heading", text: "Typische Wechselintervalle" },
    { type: "subheading", text: "Normale Nutzung" },
    { type: "paragraph", text: "**Einmal jährlich oder nach 19.000 bis 24.000 km** ist ein verbreiteter Richtwert bei überwiegend befestigten Straßen und normaler Luftqualität. Das ist keine feste Vorgabe für jedes Modell." },
    { type: "subheading", text: "Starker Pollenflug" },
    { type: "paragraph", text: "Bei häufigen Fahrten durch Gegenden mit starkem Pollenflug kann der Filter schneller zusetzen. Eine Kontrolle nach der Pollensaison ist sinnvoll." },
    { type: "subheading", text: "Staub, Baustellen oder Rauch" },
    { type: "paragraph", text: "Unbefestigte Straßen, Baustellen und Rauchbelastung können große Partikelmengen in kurzer Zeit im Filter sammeln. Prüfe ihn öfter und wechsle ihn bei Bedarf früher." },
    { type: "subheading", text: "Dichter Stadtverkehr" },
    { type: "paragraph", text: "Bei häufigem Stop-and-go-Verkehr mit hoher Partikelbelastung aus dem Straßenverkehr kann der Filter schneller verschmutzen als unter weniger belasteten Bedingungen." },
    { type: "heading", text: "Anzeichen für einen verschmutzten Innenraumfilter" },
    { type: "paragraph", text: "Diese Symptome können auch andere Ursachen in der Lüftung oder Klimaanlage haben. Der Innenraumfilter ist jedoch ein guter erster Prüfpunkt, weil er in vielen Fahrzeugen leicht zugänglich ist." },
    { type: "subheading", text: "Schwächerer Luftstrom aus den Düsen" },
    { type: "paragraph", text: "Ist der Filter stark zugesetzt, kann das Gebläse weniger Luft hindurchdrücken. Besonders auf höchster Lüfterstufe fällt ein schwächerer Luftstrom auf." },
    { type: "subheading", text: "Muffiger oder staubiger Geruch bei laufender Lüftung" },
    { type: "paragraph", text: "Ein stark belasteter Filter kann Feuchtigkeit und Schmutz ansammeln. Daraus können unangenehme Gerüche entstehen; manchmal sind zusätzlich die Luftkanäle oder der Verdampfer verschmutzt." },
    { type: "subheading", text: "Mehr Staub im Innenraum" },
    { type: "paragraph", text: "Ein Filter, dessen Wirkung nachgelassen hat, kann feine Partikel schlechter zurückhalten. Wenn Armaturenbrett und andere Oberflächen ungewöhnlich schnell verstauben, lohnt sich eine Kontrolle." },
    { type: "subheading", text: "Scheiben beschlagen länger" },
    { type: "paragraph", text: "Die Entfeuchtungs- und Defrost-Funktion benötigt genügend Luftstrom. Ein zugesetzter Filter kann das Entfeuchten und Enteisen der Windschutzscheibe verlangsamen." },
    { type: "subheading", text: "Mehr Reizungen durch Pollen oder Staub" },
    { type: "paragraph", text: "Bei Allergikern kann eine geringere Filterwirkung während der Pollensaison stärker auffallen. Die Luftqualität hängt aber auch vom Filtertyp und den übrigen Umgebungsbedingungen ab." },
    { type: "heading", text: "Was passiert, wenn man den Wechsel zu lange hinauszögert?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Der Luftstrom durch Lüftung, Heizung und Klimaanlage wird zunehmend eingeschränkt.",
        "Die Luftqualität im Fahrzeuginnenraum kann abnehmen.",
        "Das Gebläse muss gegen einen höheren Widerstand arbeiten, was seine Belastung erhöhen kann.",
        "Bei Feuchtigkeit können sich Gerüche und mikrobielle Beläge im Filterbereich bilden.",
        "Das Entfeuchten und Enteisen der Scheiben kann schlechter funktionieren.",
      ],
    },
    { type: "paragraph", text: "Der Wechsel ist vergleichsweise einfach und bei vielen Fahrzeugen kostengünstig. Er wirkt sich direkt auf Lüftungskomfort und Luftstrom aus." },
    { type: "heading", text: "Innenraumfilterwechsel dokumentieren" },
    { type: "paragraph", text: "Speichere in CarCare Diary:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand beim Wechsel",
        "Verwendeten Filtertyp oder Hersteller: Partikelfilter bzw. Aktivkohlefilter",
        "Zustand des ausgebauten Filters und besondere Verschmutzung",
        "Nächsten vorgesehenen Termin oder Kilometerstand",
      ],
    },
    { type: "paragraph", text: "Die nächste Erinnerung kannst du nach Datum oder Kilometerstand einrichten, etwa passend zur jährlichen Wartung oder zur Pollensaison." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-innenraumfilter-wechseln",
  cta: {
    kind: "replacement",
    headline: "Innenraumfilterwechsel einfach festhalten",
    endHeadline: "Verpasse keinen Innenraumfilterwechsel",
    image: "log",
    subtitle: "Notiere Filtertyp, Datum und Kilometerstand und plane den nächsten Wechsel.",
    endSubtitle: "Führe deine Filter- und Wartungshistorie in einer App.",
    imageAlt: "CarCare Diary: Innenraumfilterwechsel im Wartungsprotokoll",
  },
  seo: {
    title: "Innenraumfilter wechseln: Intervall und Anzeichen | CarCare Diary",
    description: "Wie oft muss man den Innenraumfilter wechseln? Erfahre, was Pollenfilter leisten, welche Symptome auf einen verstopften Filter hindeuten und wie du den Wechsel planst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-cabin-air-filter" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-cabin-air-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceCabinAirFilterDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
