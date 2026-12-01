import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-wartungsplan-kilometer";

const faqs = [
  {
    question: "Gilt ein kilometerbasierter Wartungsplan für jedes Auto?",
    answer: "Nein. Jeder Hersteller legt eigene Intervalle für Motor, Getriebe und Antrieb fest. Fahrbedingungen wie Anhängerbetrieb, Stadtverkehr, hohe oder niedrige Temperaturen beeinflussen die Wartung zusätzlich. Die Betriebsanleitung ist die wichtigste Quelle.",
  },
  {
    question: "Sollte ich Kilometer- oder Zeitintervalle beachten?",
    answer: "Beide. Bei vielen Wartungsarbeiten gilt: Kilometerstand oder Zeitspanne, je nachdem, was zuerst erreicht wird. Werden beispielsweise 12.000 km oder 12 Monate vorgegeben, ist bei geringer Fahrleistung der Kalendereintrag entscheidend. Beim Zahnriemen ist das Alter besonders wichtig.",
  },
  {
    question: "Braucht man bei erschwerten Fahrbedingungen einen anderen Wartungsplan?",
    answer: "Ja. Dazu können schwere Lasten, Anhänger, Offroad-Fahrten, sehr kurze Strecken, viel Stadtverkehr, extreme Temperaturen und staubige Umgebungen gehören. Unter solchen Bedingungen sind häufig kürzere Intervalle notwendig.",
  },
  {
    question: "Woran erkenne ich, wann Bremsbeläge fällig sind?",
    answer: "Bremsbeläge sollten regelmäßig anhand der tatsächlichen Belagstärke geprüft werden. Viele Beläge haben einen akustischen Verschleißanzeiger, manche Fahrzeuge einen elektronischen Sensor. Ein Werkstatttermin kann die Stärke genau bestimmen.",
  },
  {
    question: "Wie behalte ich einen Wartungsplan am besten im Blick?",
    answer: "Trage jeden Service direkt mit Datum und Kilometerstand ein und lege die nächste Fälligkeit entsprechend dem Wartungsintervall fest. Eine vollständige Historie mit den durchgeführten Arbeiten hilft auch beim späteren Fahrzeugverkauf.",
  },
  {
    question: "Kann ich eine Wartung verschieben, wenn das Auto normal fährt?",
    answer: "Das ist nicht generell sicher. Manche überfälligen Arbeiten verursachen erkennbare Symptome, andere können ohne Vorwarnung zu teuren Schäden führen. Besonders ein überfälliger Zahnriemen kann ohne vorherige Anzeichen reißen. Deshalb sollte man sich an den Wartungsplan halten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Wartungsplan nach Kilometerstand",
  hero: {
    category: "Wartung",
    readTime: "6 Min. Lesezeit",
    title: "Auto-Wartungsplan nach Kilometerstand",
    lede: "Autowartung lässt sich leichter planen, wenn du weißt, welche Arbeiten ungefähr in welchen Kilometerbereichen anfallen. Diese Übersicht deckt häufige Wartungen ab: vom Ölwechsel über Filter und Bremsen bis hin zu Zündkerzen und Zahnriemen. Die genauen Intervalle hängen von Fahrzeug, Motor, Flüssigkeitstyp und Herstellervorgaben ab. Nutze die Tabelle als Orientierung, nicht als Ersatz für das Serviceheft.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Typische Wartungsbereiche sind: Ölwechsel häufig **alle 8.000 bis 12.000 km (5.000 bis 7.500 Meilen)**, Filter je nach Bauart ungefähr **24.000 bis 48.000 km (15.000 bis 30.000 Meilen)**, bestimmte Flüssigkeiten etwa **48.000 bis 96.000 km (30.000 bis 60.000 Meilen)** und Zündkerzen beziehungsweise Zahnriemen je nach Fahrzeug **96.000 bis 160.000 km (60.000 bis 100.000 Meilen)**. Maßgeblich sind die Herstellerintervalle für deinen Motor. *Alle Zahlen sind allgemeine Richtwerte. Prüfe den individuellen Wartungsplan deines Fahrzeugs.*",
  },
  blocks: [
    { type: "heading", text: "So verwendest du diesen Wartungsplan" },
    { type: "paragraph", text: "Die Tabelle ordnet häufige Arbeiten groben Kilometerbereichen zu. Die angegebenen Werte gelten nicht für jedes Fahrzeug." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Die Intervalle dienen nur zur Orientierung; viele Fahrzeuge haben abweichende Wartungspläne.",
        "Wenn Kilometer- **oder** Zeitlimit vorgesehen sind, zählt der Wert, der zuerst erreicht wird.",
        "Unter erschwerten Fahrbedingungen sind oft kürzere Intervalle nötig.",
        "Beim Zahnriemen ist die Prüfung besonders wichtig. Viele Fahrzeuge besitzen stattdessen eine Steuerkette.",
      ],
    },
    { type: "heading", text: "Wartungstabelle nach Kilometerstand" },
    {
      type: "table",
      headers: ["Ungefährer Kilometerbereich", "Wartungsarbeit", "Hinweise"],
      rows: [
        ["Alle **8.000–12.000 km** (5.000–7.500 Meilen)", "Motoröl und Ölfilter", "Abhängig von Öltyp, Motor und Fahrbedingungen. Betriebsanleitung beachten."],
        ["Alle **8.000–12.000 km**", "Reifenpositionen tauschen", "Manche Hersteller empfehlen das Umsetzen bei jedem Ölwechsel. Beachte vorgeschriebene Laufrichtung und Antriebsart."],
        ["Regelmäßig im selben Bereich", "Reifendruck, Füllstände, Beleuchtung", "Schnelle Sicht- und Funktionskontrollen. Der Reifendruck beeinflusst Sicherheit, Verbrauch und Verschleiß."],
        ["Alle **19.000–24.000 km** (12.000–15.000 Meilen)", "Motorluftfilter prüfen", "Häufig wird ein Wechsel bei 24.000–48.000 km genannt. Staubige Strecken erfordern frühere Prüfung."],
        ["Alle **19.000–24.000 km**", "Innenraumfilter prüfen", "Beeinflusst Luftdurchsatz der Klimaanlage und Luftqualität im Innenraum. Bei Verschmutzung wechseln."],
        ["Alle **19.000–24.000 km**", "Sichtprüfung der Bremsen", "Belagstärke, Bremsscheiben und Bremsflüssigkeitsstand prüfen."],
        ["Etwa **40.000–80.000 km** (25.000–50.000 Meilen)", "Bremsbeläge prüfen oder wechseln", "Tatsächlicher Verschleiß hängt stark von Fahrstil und Fahrzeug ab. Belagstärke messen statt nur Kilometer zählen."],
        ["Etwa **40.000–80.000 km**", "Reifenwechsel beurteilen", "Profiltiefe, Alter, Beschädigungen und Verschleißbild prüfen. Viele Reifen besitzen integrierte Verschleißanzeiger."],
        ["Etwa **48.000–96.000 km** (30.000–60.000 Meilen)", "Bremsflüssigkeit", "Viele Hersteller nennen zusätzlich einen Zeitabstand, häufig etwa zwei Jahre. Bremsflüssigkeit nimmt mit der Zeit Feuchtigkeit auf."],
        ["Etwa **48.000–96.000 km**", "Kühlmittel/Frostschutz", "Intervall unterscheidet sich stark nach Kühlmitteltyp. Langzeit-Kühlmittel haben teils deutlich andere Vorgaben."],
        ["Etwa **48.000–96.000 km**", "Getriebeöl", "Abhängig von Schalt-, Automatik-, CVT- oder Doppelkupplungsgetriebe und Fahrbedingungen."],
        ["Etwa **48.000–96.000 km**", "Servolenkungsöl, falls hydraulisch", "Nicht bei jedem Fahrzeug im Wartungsplan vorgesehen."],
        ["Etwa **96.000–160.000 km** (60.000–100.000 Meilen)", "Zündkerzen", "Abhängig vom Typ: Kupfer oft rund 48.000 km, Platin etwa 96.000 km, Iridium teils 160.000 km oder mehr. Herstellerangabe geht vor."],
        ["Etwa **96.000–160.000 km**", "Zahnriemen, falls vorhanden", "Nur bei Zahnriemenmotoren; oftmals zusätzlich ein Zeitlimit (beispielsweise 5–7 Jahre). **Sicherheitskritisches Wartungsteil für den Motor.**"],
        ["Etwa **96.000–160.000 km**", "Kühlschläuche und Riemen prüfen", "Bei Rissen, Aufquellen oder anderen Alterungszeichen unabhängig vom Kilometerstand ersetzen lassen."],
      ],
    },
    { type: "heading", text: "Warum der Kilometerstand allein nicht ausreicht" },
    { type: "paragraph", text: "Kilometer sind ein nützlicher Anhaltspunkt für Verschleiß, erzählen aber nicht die ganze Geschichte. Weitere Faktoren können genauso wichtig sein." },
    { type: "subheading", text: "Fahrzeugalter und Zeit" },
    { type: "paragraph", text: "Gummiteile wie Zahnriemen, Schläuche und Dichtungen sowie Kühlmittel und Bremsflüssigkeit altern auch dann, wenn wenig gefahren wird. Wenig genutzte Autos brauchen deshalb ebenfalls zeitabhängige Wartung." },
    { type: "subheading", text: "Fahrbedingungen" },
    { type: "paragraph", text: "Anhängerbetrieb, Bergstrecken, große Hitze oder Kälte, sehr kurze Fahrten und Stop-and-go-Verkehr können Teile und Flüssigkeiten stärker belasten als lange Autobahnstrecken. Hersteller unterscheiden häufig zwischen normalen und erschwerten Einsatzbedingungen." },
    { type: "subheading", text: "Verwendete Flüssigkeiten" },
    { type: "paragraph", text: "Mineralöl und vollsynthetisches Motoröl haben unterschiedliche Wechselintervalle. Langzeit-Kühlmittel benötigen andere Wartung als herkömmliche Varianten. Auch CVT-Öl unterscheidet sich von klassischem Automatikgetriebeöl. Die richtige Spezifikation ist entscheidend." },
    { type: "subheading", text: "Fahrzeug- und Motorkonstruktion" },
    { type: "paragraph", text: "Ein älterer Motor mit Kupferzündkerzen kann ganz andere Wartungsanforderungen haben als ein moderner Motor mit Iridiumkerzen und anders aufgebautem Getriebe. Einen universellen Plan gibt es nicht." },
    { type: "heading", text: "Dokumentiere, wann die Wartung tatsächlich durchgeführt wurde" },
    { type: "paragraph", text: "Ein Wartungsplan zeigt dir, **wann** du eine Arbeit prüfen solltest. Ein Wartungsprotokoll hält fest, **wann du sie tatsächlich durchgeführt hast**. Beides gehört zusammen." },
    { type: "paragraph", text: "In CarCare Diary kannst du jeden Service mit Datum, Kilometerstand und Notizen dokumentieren und Erinnerungen nach Zeit oder Kilometerstand festlegen. Mehrere Fahrzeuge lassen sich getrennt verwalten, jeweils mit ihrer eigenen Wartungshistorie. Die verfügbare Fahrzeuganzahl hängt vom Tarif ab." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-wartungsplan-kilometer",
  cta: {
    kind: "interval",
    headline: "Deinen Wartungsplan in einer App verwalten",
    endHeadline: "Jede Wartung nach Datum und Kilometerstand dokumentieren",
    image: "log",
    subtitle: "Halte jede Prüfung mit Datum, Kilometerstand und Notizen fest und lass dich an die nächste Wartung erinnern.",
    endSubtitle: "Erfasse Services und Kilometerstände und speichere deine Fahrzeughistorie auf dem Smartphone.",
    imageAlt: "CarCare Diary: Fahrzeugwartung eintragen",
  },
  seo: {
    title: "Auto-Wartungsplan nach Kilometerstand: Tabelle | CarCare Diary",
    description: "Welche Wartung ist bei welchem Kilometerstand fällig? Übersicht zu Ölwechsel, Reifen, Bremsen, Flüssigkeiten, Zündkerzen und Zahnriemen.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/car-maintenance-schedule-by-mileage" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/car-maintenance-schedule-by-mileage" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const carMaintenanceScheduleByMileageDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
