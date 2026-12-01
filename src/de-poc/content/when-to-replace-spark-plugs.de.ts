import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-zuendkerzen-wechseln";

const faqs = [
  {
    question: "Wie oft müssen Zündkerzen gewechselt werden?",
    answer: "Das hängt von Motor und Kerzentyp ab. Manche konventionellen Kerzen haben Wechselintervalle um 48.000 km, Platinmodelle grob um 97.000 km und langlebige Iridium- oder Doppelplatinkerzen oft um 161.000 km oder mehr. Diese Werte stammen aus allgemeinen Beispielen. Verbindlich ist der Wartungsplan deines Motors.",
  },
  {
    question: "Woran erkennt man verschlissene Zündkerzen?",
    answer: "Zu den Anzeichen gehören Startschwierigkeiten, unrunder Leerlauf, Vibrationen, Ruckeln beim Beschleunigen, Leistungsverlust, Mehrverbrauch und Motorkontrollleuchte mit Fehlzündungscodes. Dieselben Symptome können auch durch Zündspulen, Einspritzdüsen oder andere Motorprobleme entstehen.",
  },
  {
    question: "Können defekte Zündkerzen Zündaussetzer verursachen?",
    answer: "Ja. Abgenutzte Elektroden, Ablagerungen oder ein falscher Elektrodenabstand können verhindern, dass ein Zylinder zuverlässig zündet. Diagnosecodes helfen bei der Eingrenzung; auch Zündspule, Injektor oder Kompression müssen gegebenenfalls geprüft werden.",
  },
  {
    question: "Können verschlissene Zündkerzen den Katalysator schädigen?",
    answer: "Ja. Bei dauerhaften Zündaussetzern kann unverbrannter Kraftstoff in die Abgasanlage gelangen, den Katalysator überhitzen und beschädigen. Eine rechtzeitige Diagnose ist deutlich sinnvoller, als nur auf das nächste Wartungsintervall zu warten.",
  },
  {
    question: "Muss man alle Zündkerzen gleichzeitig wechseln?",
    answer: "Üblicherweise ja: Alle Zündkerzen eines Motors haben meist dieselbe Laufleistung und ähnliche Betriebsbedingungen. Ein kompletter Satz trägt zu gleichmäßiger Zündung bei. Halte dich an die Herstellervorgaben.",
  },
  {
    question: "Wie erfasse ich Zündkerzenwechsel?",
    answer: "Speichere Datum, Kilometerstand, Kerzenmarke und -typ sowie die Teilenummer. In CarCare Diary lassen sich Wartungseinträge mit diesen Notizen erfassen und Erinnerungen für das nächste Intervall einrichten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Zündkerzen wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man Zündkerzen wechseln?",
    lede: "Der Wechselintervall hängt vor allem von der Zündkerzenbauart und den Vorgaben des Motorherstellers ab. Konventionelle Kupfer-/Nickelzündkerzen können schon nach einigen Zehntausend Kilometern fällig sein, hochwertige Iridium- oder Platinzündkerzen halten in vielen Motoren deutlich länger. Verschlissene Kerzen können zu Zündaussetzern, unrundem Leerlauf, Startproblemen und höherem Verbrauch führen. Entscheidend sind **die passende Spezifikation und der Wartungsplan deines Motors**.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Als grobe Orientierung gelten bei herkömmlichen Kerzen etwa **30.000 Meilen (rund 48.000 km)**, bei einfachen Platinkerzen etwa **60.000 Meilen (rund 97.000 km)** und bei Iridium- oder Doppelplatinkerzen häufig **100.000 Meilen (rund 161.000 km) oder mehr**. Die vom Hersteller für deinen Motor vorgeschriebene Kerzenart und Laufleistung haben immer Vorrang.",
  },
  blocks: [
    { type: "heading", text: "Typische Intervalle nach Kerzentyp" },
    {
      type: "table",
      headers: ["Typ", "Grober Richtwert", "Besonderheit"],
      rows: [
        ["Kupfer-/Nickellegierung", "etwa 30.000 Meilen / 48.000 km", "Häufig in älteren Motoren; die Elektroden verschleißen vergleichsweise schnell"],
        ["Einfach-Platin", "etwa 60.000 Meilen / 97.000 km", "Härteres Elektrodenmaterial reduziert den Abbrand"],
        ["Doppel-Platin oder Iridium", "etwa 100.000 Meilen / 161.000 km", "In vielen modernen Motoren ab Werk; manche Hersteller erlauben längere Intervalle"],
      ],
    },
    { type: "paragraph", text: "Verwende ausschließlich die für den Motor vorgesehenen Zündkerzen. **Wärmewert, Elektrodenabstand, Gewindemaß und Bauform** müssen stimmen. Ungeeignete Zündkerzen können Leistungsprobleme oder Motorschäden verursachen." },
    { type: "heading", text: "Symptome verschlissener Zündkerzen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Schwieriger Motorstart:** Ein schwacher Zündfunke kann besonders den Kaltstart erschweren. Auch Batterie, Anlasser oder Zündspule können die Ursache sein.",
        "**Unruhiger Leerlauf oder Vibrationen:** Unregelmäßige Zündung führt möglicherweise dazu, dass der Motor im Stand ruckelt oder rau klingt.",
        "**Ruckeln oder Verzögerung beim Beschleunigen:** Unter Last können einzelne Zylinder aussetzen. Auch Einspritzung, Kraftstoffversorgung und Sensorik kommen infrage.",
        "**Steigender Kraftstoffverbrauch:** Unvollständige Verbrennung durch Zündaussetzer kann den Verbrauch erhöhen. Ein Verbrauchsanstieg allein beweist aber keinen Zündkerzendefekt.",
        "**Motorkontrollleuchte und Fehlzündungscodes:** Steuergeräte erkennen Zündaussetzer, etwa P0300 (mehrere/zufällige Fehlzündungen) oder P0301 bis P0312 (bestimmte Zylinder). Ein Diagnosegerät hilft, die Ursache einzugrenzen.",
      ],
    },
    { type: "heading", text: "Was passiert, wenn Zündkerzen zu lange drinbleiben?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Der Motor läuft zunehmend unrund; Zündaussetzer können häufiger werden.",
        "Unverbrannter Kraftstoff kann den Katalysator stark aufheizen und beschädigen.",
        "Kraftstoffverbrauch und Emissionen können steigen.",
        "Zündspulen können durch eine verschlechterte Zündsituation stärker belastet werden.",
        "Bei anhaltenden schweren Fehlzündungen sind weitere Motorschäden möglich.",
      ],
    },
    { type: "paragraph", text: "Zündaussetzer sollten deshalb zeitnah abgeklärt werden. Bei blinkender Motorkontrollleuchte und stark unrundem Motorlauf nicht weiterfahren, wenn das Fahrzeug dadurch gefährdet wird oder Folgeschäden drohen." },
    { type: "heading", text: "Zündkerzenwechsel dokumentieren" },
    { type: "paragraph", text: "Trage in CarCare Diary den Wechsel mit Datum, Kilometerstand und Notizen ein. Notiere insbesondere:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand",
        "Zündkerzentyp, Hersteller und idealerweise Teilenummer",
        "Anzahl der gewarteten Zylinder beziehungsweise gewechselten Kerzen",
        "Zustand der alten Kerzen und beobachtete Symptome",
      ],
    },
    { type: "paragraph", text: "Eine kilometerbasierte Erinnerung hilft, das nächste vom Hersteller vorgegebene Intervall nicht zu übersehen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-zuendkerzen-wechseln",
  cta: {
    kind: "replacement",
    headline: "Zündkerzenwechsel dokumentieren",
    endHeadline: "Deine Zündkerzenhistorie an einem Ort",
    image: "log",
    subtitle: "Speichere Zündkerzentyp, Kilometerstand und Wechseltermin in deinem Wartungsprotokoll.",
    endSubtitle: "Sieh jederzeit nach, welche Kerzen eingebaut wurden und wann der Wechsel war.",
    imageAlt: "Zündkerzenwechsel als Wartungseintrag in CarCare Diary",
  },
  seo: {
    title: "Zündkerzen wechseln: Wann und welche Anzeichen? | CarCare Diary",
    description: "Wie oft Zündkerzen wechseln? Intervalle für Kupfer, Platin und Iridium, typische Symptome und Tipps zur Wartungsdokumentation.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-spark-plugs" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-spark-plugs" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whenToReplaceSparkPlugsDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
