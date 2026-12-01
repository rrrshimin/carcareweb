import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-autoreifen-wechseln";

const faqs = [
  {
    question: "Woran erkenne ich, dass Reifen ersetzt werden müssen?",
    answer: "Miss die Profiltiefe und prüfe die Reifenflanken. Verschleißstege in den Rillen zeigen die Mindestgrenze an; ein Profil-Tiefenmesser ist genauer. Beulen, tiefe Risse, beschädigte Flanken oder anhaltende Vibrationen müssen ebenfalls untersucht werden.",
  },
  {
    question: "Wie lange halten Autoreifen?",
    answer: "Die Lebensdauer variiert stark. Für manche Reifen werden 40.000 bis 70.000 Meilen (rund 64.000 bis 113.000 km) als grobe Laufleistung genannt. Reale Werte hängen von Last, Luftdruck, Fahrweise, Spur, Fahrbahn und Rotation ab. Auch bei wenig Nutzung altern Reifen: Ab etwa fünf Jahren regelmäßiger prüfen und um zehn Jahre ab Herstellung ersetzen.",
  },
  {
    question: "Was ist die Mindestprofiltiefe?",
    answer: "Für viele Pkw-Sommerreifen sind **1,6 mm** gesetzliche Mindestprofiltiefe. Bei Nässe nimmt die Leistung aber oft schon deutlich davor ab, deshalb empfehlen viele Sicherheitshinweise etwa **3 mm** als frühere Austauschschwelle. **Bei Winterreifen und in einzelnen Ländern können höhere gesetzliche Mindestwerte gelten.** Informiere dich über die Vorschriften am Einsatzort.",
  },
  {
    question: "Wie alt dürfen Autoreifen sein?",
    answer: "Gummi altert durch Wärme, UV-Licht und Oxidation. Viele Hersteller empfehlen ab etwa fünf Jahren eine jährliche Prüfung und um zehn Jahre nach Herstellung den Ersatz, auch wenn noch viel Profil vorhanden ist. Die vierstellige DOT-Wochen-/Jahresangabe, zum Beispiel **2423** für die 24. Kalenderwoche 2023, hilft beim Alterscheck.",
  },
  {
    question: "Muss man alle vier Reifen gleichzeitig wechseln?",
    answer: "Vier gleichartige Reifen sorgen für einheitliches Fahrverhalten. Wird nur ein Teil ersetzt, erfolgt das in der Regel achsweise und gemäß Herstellerempfehlung. Vor allem bei Allradantrieben können unterschiedliche Abrollumfänge das Antriebssystem belasten. Prüfe die zulässigen Kombinationen in den Fahrzeugvorgaben.",
  },
  {
    question: "Wie dokumentiere ich Reifenwechsel?",
    answer: "Halte Datum, Kilometerstand, Marke, Modell, Größe und gegebenenfalls DOT-Code fest. Erweitere die Historie um Reifendruck, Positionstausch und Achsvermessung. CarCare Diary speichert die Angaben als Wartungseinträge pro Fahrzeug.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Autoreifen wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man Autoreifen ersetzen?",
    lede: "Neue Reifen sind nötig, wenn die Profiltiefe nicht mehr ausreicht, Schäden sichtbar sind, das Reifenalter kritisch wird oder die Haftung deutlich nachlässt. Eine feste Kilometergrenze gibt es nicht: Reifenverschleiß hängt von Reifentyp, Fahrweise, Luftdruck, Achsgeometrie, Beladung, Fahrbahn und Klima ab. Schlechte Reifen können Bremsweg, Fahrstabilität und Aquaplaningrisiko erheblich beeinflussen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Ersetze Reifen, wenn die **Verschleißanzeiger erreicht sind**, Schäden wie Beulen vorliegen oder das Alter zur Gefahr wird. Für Pkw-Sommerreifen gilt vielerorts eine gesetzliche Mindestprofiltiefe von **1,6 mm**; für mehr Sicherheitsreserve bei Nässe werden häufig **3 mm** empfohlen. Reifen, die **10 Jahre** seit Herstellung alt sind, sollten unabhängig vom Profil nicht weiterverwendet werden. **Wichtig:** Je nach Land und Reifentyp, besonders bei Winterreifen, gelten andere Mindestwerte und Pflichten.",
  },
  blocks: [
    { type: "heading", text: "Wann ist ein Reifenwechsel nötig?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Profiltiefe am Verschleißanzeiger:** In den Profilrillen liegen erhabene Verschleißstege, häufig bei 1,6 mm. Ist das umgebende Profil ebenso hoch, ist die Verschleißgrenze erreicht. Für nasse Straßen ist ein früherer Wechsel, etwa um 3 mm, oft sinnvoll.",
        "**Sichtbare Schäden:** Eine Beule an der Reifenflanke deutet auf innere Strukturverletzung hin und ist akut gefährlich. Auch tiefe Schnitte, starke Risse oder Durchstiche müssen fachlich bewertet werden. Mit einer sichtbaren Beule nicht weiterfahren.",
        "**Alter:** Viele Hersteller und Sicherheitsorganisationen raten ab etwa fünf Jahren zu regelmäßiger fachlicher Prüfung und spätestens um zehn Jahre nach Herstellung zum Austausch. Die DOT-Kennzeichnung auf der Flanke enthält das Herstellungsdatum.",
        "**Ungleichmäßiger Verschleiß:** Einseitig, mittig oder wellig abgenutzte Laufflächen können von falschem Luftdruck, verstellter Spur oder Fahrwerksproblemen kommen. Behebe die Ursache beim oder vor dem Reifenwechsel.",
      ],
    },
    { type: "heading", text: "Warnzeichen für Reifenprobleme" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Verschleißindikatoren bündig mit dem Profil:** Ein klarer Hinweis, dass die gesetzliche Verschleißgrenze der entsprechenden Reifenart erreicht ist.",
        "**Beule oder Blase an der Flanke:** Möglicher innerer Karkassenschaden mit Risiko eines plötzlichen Reifenausfalls. Nicht weiterfahren, sondern fachgerecht ersetzen lassen.",
        "**Risse in Flanke oder Lauffläche:** Oberflächliche Alterung kann zunächst kosmetisch wirken, tiefe oder großflächige Risse erfordern dringend eine Prüfung beziehungsweise Ersatz.",
        "**Anhaltende Vibrationen bei Tempo:** Wenn Auswuchten nicht hilft, können Reifenschäden, Standplatten oder ungleichmäßige Abnutzung vorliegen.",
        "**Schwächere Nasshaftung:** Bei geringer Profiltiefe sinkt die Wasserverdrängung. Verschlechtert sich das Brems- oder Kurvenverhalten bei Regen, prüfe Reifenprofil und Zustand.",
        "**Nagel oder Schnitt:** Ein kleiner Einstich in der Lauffläche kann je nach Lage und Größe von einem Fachbetrieb repariert werden. Flankenschäden lassen sich in der Regel nicht sicher reparieren.",
      ],
    },
    { type: "heading", text: "Folgen eines verspäteten Reifenwechsels" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Schlechterer Grip auf nasser Fahrbahn, längerer Bremsweg und höheres Aquaplaningrisiko",
        "Erhöhtes Risiko eines Reifenschadens, besonders bei Tempo und Hitze",
        "Verschlechterte Kurvenstabilität und Lenkpräzision",
        "Mögliche Bußgelder oder Versicherungsprobleme bei Unterschreitung gesetzlicher Mindestanforderungen",
      ],
    },
    { type: "heading", text: "Reifenwechsel dokumentieren" },
    { type: "paragraph", text: "In CarCare Diary kannst du Reifenwechsel, Reifendruckprüfungen, Achsvermessungen und saisonale Wartung protokollieren. Sinnvolle Angaben sind:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand beim Einbau",
        "Reifenmarke, Modell und Dimension",
        "DOT-Herstellungsdatum zur Alterskontrolle",
        "Datum von Positionswechseln und Druckprüfungen",
        "Auswuchten und Achsvermessung",
      ],
    },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-autoreifen-wechseln",
  cta: {
    kind: "replacement",
    headline: "Jeden Reifenwechsel dokumentieren",
    endHeadline: "Deine Reifenhistorie an einem Ort",
    image: "log",
    subtitle: "Erfasse Reifen, Kilometerstand und Einbaudatum in deiner Fahrzeughistorie.",
    endSubtitle: "Behalte Reifenalter, Wechseltermine und frühere Wartung im Blick.",
    imageAlt: "Reifenwechsel als Wartungseintrag in CarCare Diary",
  },
  seo: {
    title: "Wann Autoreifen wechseln? Profiltiefe und Alter | CarCare Diary",
    description: "Wann sind neue Autoreifen nötig? Profiltiefe, Reifenalter, sichtbare Schäden und Warnzeichen erkennen und Reifenwechsel dokumentieren.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-tires" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-tires" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceTiresDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
