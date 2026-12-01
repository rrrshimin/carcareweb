import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-motoroel-wechseln";

const faqs = [
  {
    question: "Wie oft sollte man das Motoröl wechseln?",
    answer: "Das hängt von Fahrzeug, Motor und Öltyp ab. Bei vielen modernen Fahrzeugen mit vollsynthetischem Öl liegen die Richtwerte bei rund 12.000 bis 16.000 km oder 12 Monaten. Bei älteren Fahrzeugen oder Mineralöl können 5.000 bis 8.000 km angemessen sein. Halte dich an die Vorgaben des Herstellers für dein Fahrzeug.",
  },
  {
    question: "Kann man zu lange ohne Ölwechsel fahren?",
    answer: "Ja. Mit zunehmender Zeit und Laufleistung verliert das Öl seine Schutz- und Schmiereigenschaften. Ein deutlich überzogenes Intervall kann Ablagerungen, erhöhten Verschleiß und schließlich Motorschäden verursachen.",
  },
  {
    question: "Hält synthetisches Öl länger als Mineralöl?",
    answer: "Im Allgemeinen ja. Vollsynthetisches Öl ist darauf ausgelegt, auch bei höheren Temperaturen und über längere Zeit stabil zu bleiben. Wie lange es im konkreten Motor verwendet werden darf, bestimmt jedoch der Hersteller.",
  },
  {
    question: "Beeinflusst die Fahrweise das Ölwechselintervall?",
    answer: "Ja. Häufige Kurzstrecken, Stop-and-go-Verkehr, Anhängerbetrieb, extreme Temperaturen und viel Staub gelten häufig als erschwerte Einsatzbedingungen. Dann können kürzere Intervalle nötig sein als bei überwiegenden Autobahnfahrten unter milden Bedingungen.",
  },
  {
    question: "Wie behalte ich den nächsten Ölwechsel im Blick?",
    answer: "Erfasse jeden Ölwechsel mit Datum und Kilometerstand und lege eine Erinnerung nach Zeit oder Laufleistung fest. In CarCare Diary kannst du die Serviceeinträge dokumentieren und so sehen, wann der nächste Ölwechsel ansteht.",
  },
  {
    question: "Kann ich mich auf die Ölzustandsanzeige im Auto verlassen?",
    answer: "Viele Systeme schätzen die Öllebensdauer anhand der Fahrbedingungen, messen aber nicht direkt die Ölqualität. Nutze die Anzeige zusammen mit den maximalen Wartungsintervallen des Herstellers und setze sie nach jedem Ölwechsel korrekt zurück.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Motoröl wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man das Motoröl wechseln?",
    lede: "Bei modernen Fahrzeugen sind die Ölwechselintervalle deutlich länger geworden. Viele Hersteller empfehlen bei vollsynthetischem Motoröl Intervalle zwischen 10.000 und 16.000 km (6.000 bis 10.000 Meilen). Herkömmliches Mineralöl muss meist häufiger gewechselt werden. Entscheidend sind sowohl die Kilometerleistung als auch die verstrichene Zeit - je nachdem, welcher Grenzwert zuerst erreicht wird. Verbindlich ist der Wartungsplan für dein konkretes Fahrzeug in der Betriebsanleitung.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bei vielen modernen Fahrzeugen mit vollsynthetischem Öl liegt das Intervall bei **etwa 12.000 bis 16.000 km (7.500 bis 10.000 Meilen)** oder **12 Monaten**, je nachdem, was zuerst eintritt. Bei herkömmlichem Motoröl sind häufig etwa 5.000 bis 8.000 km (3.000 bis 5.000 Meilen) vorgesehen. Maßgeblich ist immer die Vorgabe deines Fahrzeugherstellers. *Diese Angaben dienen nur zur Orientierung. Prüfe die Wartungsvorgaben für dein Fahrzeug.*",
  },
  blocks: [
    { type: "heading", text: "Übliche Ölwechselintervalle" },
    { type: "paragraph", text: "Ein allgemeingültiges Intervall gibt es nicht. Öltyp, Motorkonstruktion und Fahrbedingungen spielen eine wichtige Rolle. Die folgenden Werte sind grobe Anhaltspunkte:" },
    { type: "subheading", text: "Herkömmliches Motoröl (Mineralöl)" },
    { type: "paragraph", text: "**Intervall:** Meist etwa 5.000 bis 8.000 km (3.000 bis 5.000 Meilen) oder 3 bis 6 Monate." },
    { type: "paragraph", text: "Mineralöl ist bei hohen Temperaturen weniger beständig als synthetisches Öl. Deshalb sind häufigere Wechsel nötig." },
    { type: "subheading", text: "Teilsynthetisches Motoröl" },
    { type: "paragraph", text: "**Intervall:** Meist etwa 8.000 bis 12.000 km (5.000 bis 7.500 Meilen) oder 6 Monate." },
    { type: "paragraph", text: "Ein Mittelweg: stabiler als Mineralöl, aber häufig mit kürzeren Wechselintervallen als vollsynthetisches Öl." },
    { type: "subheading", text: "Vollsynthetisches Motoröl" },
    { type: "paragraph", text: "**Intervall:** Meist etwa 12.000 bis 16.000 km (7.500 bis 10.000 Meilen) oder 12 Monate." },
    { type: "paragraph", text: "Viele moderne Fahrzeuge verwenden vollsynthetisches Öl. Manche Hersteller erlauben sogar bis zu rund 24.000 km (15.000 Meilen). Prüfe aber unbedingt die Vorgaben in deiner Betriebsanleitung." },
    { type: "paragraph", text: "Falls dein Fahrzeug eine Ölzustands- oder Ölwechselanzeige besitzt, schätzt diese anhand der Fahrbedingungen die verbleibende Öllebensdauer. Das ist hilfreich, ersetzt aber nicht die vom Hersteller festgelegten Höchstintervalle." },
    { type: "heading", text: "Erschwerte Einsatzbedingungen: Wann das Intervall kürzer sein kann" },
    { type: "paragraph", text: "Viele Hersteller unterscheiden zwischen normalen und erschwerten Betriebsbedingungen. Unter erschwerten Bedingungen kann ein früherer Ölwechsel nötig sein. Dazu zählen beispielsweise:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Häufige Kurzstrecken unter etwa 8 km, bei denen der Motor nicht richtig warm wird",
        "Überwiegender Stadtverkehr mit häufigem Anhalten und Anfahren",
        "Regelmäßiges Ziehen von Anhängern oder Transport schwerer Lasten",
        "Dauerhafte Fahrten bei extremer Hitze oder Kälte",
        "Staubige, sandige oder unbefestigte Strecken",
        "Langes Laufenlassen des Motors im Stand, etwa bei Lieferdiensten oder Flottenfahrzeugen",
      ],
    },
    { type: "paragraph", text: "Trifft das regelmäßig auf dich zu, beachte den Wartungsplan für erschwerte Einsatzbedingungen. Das Intervall kann dann auf etwa 50 bis 75 % des normalen Werts sinken." },
    { type: "heading", text: "Anzeichen, dass das Öl früher kontrolliert werden sollte" },
    { type: "paragraph", text: "Auch zwischen den geplanten Ölwechseln können Hinweise auf gealtertes Öl oder ein anderes Problem auftreten:" },
    { type: "subheading", text: "Sehr dunkles oder schwarzes Öl am Ölmessstab" },
    { type: "paragraph", text: "Frisches Öl ist bernsteinfarben. Dass es mit der Zeit dunkler wird, ist normal. Wirkt es jedoch ungewöhnlich dick, körnig oder stark verschmutzt, sollte es geprüft werden." },
    { type: "subheading", text: "Sinkender Ölstand zwischen den Wechseln" },
    { type: "paragraph", text: "Ein gewisser Ölverbrauch kann insbesondere bei älteren Motoren vorkommen. Größere Verluste können aber auf Undichtigkeiten oder Ölverbrennung hinweisen und sollten abgeklärt werden." },
    { type: "subheading", text: "Aufleuchtende Öldruck-Warnleuchte" },
    { type: "paragraph", text: "Diese Warnung kann auf zu geringen Öldruck hinweisen, nicht nur auf einen niedrigen Ölstand. Halte so bald wie sicher möglich an, stelle den Motor ab und prüfe die Ursache. Fahre bei anhaltender Warnung nicht weiter." },
    { type: "subheading", text: "Der Motor läuft lauter als sonst" },
    { type: "paragraph", text: "Bei unzureichender Schmierung steigt die Reibung. Neue Tick- oder Klopfgeräusche können ein frühes Warnsignal sein." },
    { type: "subheading", text: "Brandgeruch aus dem Motorraum" },
    { type: "paragraph", text: "Möglicherweise gelangt Öl auf heiße Motorteile. Prüfe das Fahrzeug auf sichtbare Undichtigkeiten, statt einfach bis zum nächsten Ölwechsel zu warten." },
    { type: "heading", text: "Was passiert, wenn man den Ölwechsel zu lange hinauszögert?" },
    { type: "paragraph", text: "Durch Hitze, Oxidation und Verunreinigungen verliert Motoröl nach und nach seine Schmiereigenschaften. Es kann sich Schlamm bilden, der wichtige Ölkanäle zusetzt. Mögliche Folgen sind:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Mehr Reibung zwischen beweglichen Motorteilen",
        "Ablagerungen, die den Ölfluss behindern",
        "Erhöhter Verschleiß an Lagern, Nockenwellen und Zylinderwänden",
        "Steigender Kraftstoffverbrauch durch höhere innere Reibung",
        "Überhitzung, wenn das Öl Wärme nicht mehr ausreichend abführt",
        "Teure Motorschäden",
      ],
    },
    { type: "paragraph", text: "Ein regelmäßiger Ölwechsel ist im Vergleich zu möglichen Motorschäden kostengünstig. Ein dokumentiertes Wartungsintervall hilft dabei, ihn nicht zu vergessen." },
    { type: "heading", text: "Ölwechsel richtig dokumentieren" },
    { type: "paragraph", text: "Trage jeden Ölwechsel möglichst direkt nach der Durchführung ein. Notiere den Kilometerstand, die verwendete Ölspezifikation und den Termin für den nächsten Wechsel. Pro Eintrag sind besonders wichtig:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Ölwechsels",
        "Kilometerstand zum Zeitpunkt des Service",
        "Öltyp und Viskosität, zum Beispiel vollsynthetisches 5W-30",
      ],
    },
    { type: "paragraph", text: "Mit CarCare Diary kannst du Ölwechsel samt Datum, Kilometerstand und Notizen festhalten und für das nächste Intervall eine zeit- oder kilometerabhängige Erinnerung einstellen. So entsteht eine nachvollziehbare Ölwechselhistorie, die beim Fahrzeugverkauf oder beim nächsten Werkstattbesuch hilfreich sein kann." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-motoroel-wechseln",
  cta: {
    kind: "interval",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Alle Ölwechsel an einem Ort",
    image: "log",
    endSubtitle: "Erfasse Wartungen, behalte den Kilometerstand im Blick und speichere die Fahrzeughistorie auf deinem Smartphone.",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Motoröl wechseln: Intervalle, Kilometer und Warnzeichen | CarCare Diary",
    description: "Wann ist ein Ölwechsel fällig? Erfahre, welche Kilometer- und Zeitintervalle gelten, welche Warnzeichen wichtig sind und wie du Ölwechsel dokumentierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-engine-oil" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-engine-oil" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whenToChangeEngineOilDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
