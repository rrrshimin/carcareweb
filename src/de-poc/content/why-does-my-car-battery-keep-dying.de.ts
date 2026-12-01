import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/autobatterie-immer-wieder-leer";

const faqs = [
  {
    question: "Woran erkenne ich, ob die Batterie oder die Lichtmaschine defekt ist?",
    answer: "Wenn das Auto nach Starthilfe oder Laden anspringt, die Batterie aber trotz anschließender Fahrt schnell wieder leer wird, lädt die Lichtmaschine möglicherweise nicht ausreichend. Bleibt der Ladezustand über mehrere Fahrten stabil, könnte zuvor ein einmaliger Verbraucher, etwa eine angelassene Leuchte, die Batterie entladen haben. Eine sichere Unterscheidung ermöglicht die Prüfung beider Komponenten mit geeigneten Mess- und Belastungsgeräten.",
  },
  {
    question: "Was ist Kriechstrom bei einem Auto?",
    answer: "Damit ist der Strom gemeint, den das Fahrzeug bei ausgeschalteter Zündung im Ruhezustand aufnimmt. Eine geringe Stromaufnahme ist normal, etwa für Uhr, Alarmanlage und Speicherfunktionen. Als grober Richtwert gilt **typischerweise unter 50 mA**, der je nach Fahrzeug abweichen kann. Ein deutlich höherer Wert kann auf ein nicht abschaltendes Steuergerät, Relais oder Zubehörteil hinweisen. Zur Fehlersuche wird der Ruhestrom mit geeignetem Messgerät und systematischer Stromkreisprüfung ermittelt.",
  },
  {
    question: "Können viele Kurzstrecken die Autobatterie entladen?",
    answer: "Ja. Jeder Start benötigt viel Energie. Die Lichtmaschine braucht danach Fahrzeit, um die Batterie aufzuladen. Wenn fast alle Strecken kürzer als zehn Minuten sind, kann sich über Wochen oder Monate ein Ladedefizit aufbauen. Für ein vorwiegend kurzstreckengenutztes Fahrzeug kann ein geeignetes Erhaltungsladegerät hilfreich sein.",
  },
  {
    question: "Wie lange hält eine Autobatterie?",
    answer: "Üblich sind etwa **drei bis fünf Jahre**, abhängig von Klima, Fahrverhalten, elektrischen Verbrauchern und Batteriequalität. Hohe Temperaturen beschleunigen den Verschleiß. Wiederholte Tiefentladung verkürzt die Lebensdauer zusätzlich. Das dokumentierte Einbaudatum hilft einzuschätzen, wann die Batterie geprüft oder ersetzt werden sollte.",
  },
  {
    question: "Leuchtet die Batteriewarnlampe immer bei einem Lichtmaschinendefekt?",
    answer: "Nein. Eine Lichtmaschine kann teilweise noch laden, aber nicht genug liefern, ohne sofort eine Warnung auszulösen. Dadurch kann sich die Batterie langsam entladen, bevor die Warnleuchte erscheint. Bei wiederholter Entladung ohne andere erkennbare Ursache ist ein Test des Ladesystems sinnvoll.",
  },
  {
    question: "Wie dokumentiere ich Batterie und Ladesystem?",
    answer: "Erfasse Batteriewechsel mit Datum, Kilometerstand, Marke und Spezifikation. Notiere außerdem Starthilfen, Ladesystemtests und Arbeiten an der Lichtmaschine. In CarCare Diary kannst du diese Vorgänge und zugehörige Beobachtungen pro Fahrzeug festhalten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Autobatterie ständig leer",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum ist meine Autobatterie ständig leer?",
    lede: "Eine einmal entladene Batterie kann einfach alt sein. Wenn sie sich jedoch nach dem Laden oder nach einer Starthilfe immer wieder entlädt, steckt möglicherweise etwas anderes dahinter: ein Problem mit der Lichtmaschine, ein erhöhter Ruhestrom oder viele kurze Fahrten, bei denen die Batterie nie ausreichend nachgeladen wird. Wer die Ursachen systematisch prüft, spart Zeit und vermeidet den unnötigen Austausch einer funktionierenden Batterie.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dieser Text erklärt mögliche Ursachen und ersetzt keine elektrische Diagnose. Batterie und Ladesystem sollten bei wiederholtem Ausfall mit geeigneten Mess- und Belastungsgeräten in einer Werkstatt geprüft werden.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "Häufige Ursachen sind **eine alte oder schwache Batterie, korrodierte Pole, eine defekte Lichtmaschine, ungewollte Stromaufnahme im Stand, Kurzstrecken oder extreme Temperaturen**. Ist die Batterie nach vollständigem Laden oder nach Starthilfe wieder leer, sollte als Nächstes das Ladesystem beziehungsweise der Ruhestrom geprüft werden.",
  },
  blocks: [
    { type: "heading", text: "Häufige Ursachen für eine sich wiederholt entladende Batterie" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Alte oder geschwächte Batterie:** Viele Starterbatterien halten etwa **3–5 Jahre**. Mit zunehmendem Alter sinkt die Kapazität. Eine Batterie kann bei einer reinen Spannungsprüfung noch „voll“ erscheinen, unter der hohen Belastung des Anlassers aber zusammenbrechen. Ein Belastungstest zeigt mehr als eine Spannungsmessung.",
        "**Lockere, korrodierte oder beschädigte Batterieanschlüsse:** Schlechte Kontakte behindern den Stromfluss zum Anlasser und von der Lichtmaschine zurück zur Batterie. Starke Korrosion kann das Laden beeinträchtigen, selbst wenn die übrigen Komponenten in Ordnung sind. Anschlüsse fachgerecht prüfen, reinigen und sicher befestigen.",
        "**Defekte Lichtmaschine:** Sie lädt die Batterie während der Fahrt. Lädt sie nicht ausreichend, nimmt die Batterieladung nach jeder Fahrt weiter ab. Hinweise sind Batteriewarnleuchte, dunkler werdende Scheinwerfer im Leerlauf oder auffälliges Verhalten elektrischer Verbraucher. Wiederholte Entladung nach dem Laden ist ein möglicher Hinweis, aber keine eindeutige Diagnose.",
        "**Erhöhter Ruhestrom (Kriechstrom):** Auch bei abgestelltem Auto brauchen Uhr, Speicher oder Alarmanlage etwas Strom. Ein defektes Relais, ein nicht einschlafendes Steuergerät oder falsch angeschlossenes Zubehör kann jedoch übermäßig Strom ziehen und selbst eine gute Batterie über Nacht entladen. Die Suche erfordert Strommessungen und eine systematische Prüfung der Stromkreise.",
        "**Viele Kurzstrecken:** Ein Kaltstart entnimmt der Batterie viel Strom. Wenn die meisten Fahrten **kürzer als 10–15 Minuten** sind, reicht die Fahrzeit möglicherweise nicht aus, um diese Energie wieder nachzuladen. Über Wochen sinkt der Ladezustand. Gelegentlich längere Fahrten oder ein geeignetes Ladegerät können helfen.",
        "**Extreme Temperaturen:** Bei Kälte steht weniger nutzbare Batterieleistung zur Verfügung. Hitze beschleunigt die Alterung. Eine bereits geschwächte Batterie, die im Sommer gerade noch funktioniert, kann im Winter ausfallen.",
        "**Licht oder Zubehör angelassen:** Innenraum-, Kofferraum- oder Handschuhfachleuchten sowie Zubehör können die Batterie über Nacht entladen. Manche Fahrzeuge schalten solche Verbraucher automatisch ab, andere nicht. Nachgerüstete Geräte sind eine häufige Fehlerquelle.",
      ],
    },
    { type: "heading", text: "Was zuerst prüfen?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Alter der Batterie:** Ist sie älter als drei bis vier Jahre, gehört sie zu den ersten Verdächtigen.",
        "**Anschlüsse:** Gibt es Korrosion oder lockere Polklemmen?",
        "**Verbraucher:** Wurden Leuchten, Ladegeräte oder andere Geräte eingeschaltet gelassen?",
        "**Standzeit:** Tritt das Problem besonders nach mehreren Tagen ohne Fahrt auf?",
        "**Nach dem Laden:** Entlädt sich die Batterie selbst nach vollständiger Aufladung und üblichen Fahrten erneut?",
      ],
    },
    { type: "heading", text: "Was die Wartungshistorie verraten kann" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des letzten Batteriewechsels, Marke und Spezifikation",
        "Frühere Starthilfen und deren Häufigkeit",
        "Arbeiten an Lichtmaschine oder Ladesystem",
        "Nachgerüstete elektrische Geräte und kürzlich vorgenommene Elektrikarbeiten",
      ],
    },
    { type: "heading", text: "Batteriewechsel und Reparaturen dokumentieren" },
    { type: "paragraph", text: "Notiere in CarCare Diary den Batteriewechsel mit Datum, Kilometerstand und Batterieangaben. Auch Starthilfeereignisse, Lichtmaschinenprüfungen und elektrische Reparaturen können dokumentiert werden. Das Batteriealter ist bei wiederholter Entladung eine besonders wichtige Information." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "autobatterie-immer-wieder-leer",
  cta: {
    kind: "symptom",
    headline: "Batterie- und Lichtmaschinenreparaturen dokumentieren",
    endHeadline: "Deine Batterie-Historie an einem Ort",
    image: "log",
    subtitle: "Speichere Batteriewechsel, Starthilfen und Reparaturen mit Kilometerstand und Notizen.",
    endSubtitle: "Wann wurde die Batterie eingebaut und welche Probleme traten auf? Behalte alles im Blick.",
    imageAlt: "Batteriewechsel und Ladeprobleme in CarCare Diary dokumentieren",
  },
  seo: {
    title: "Autobatterie ständig leer: Ursachen | CarCare Diary",
    description: "Autobatterie nach dem Laden wieder leer? Häufige Ursachen wie Lichtmaschine, Kriechstrom und Kurzstrecken sowie erste Prüfschritte.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-battery-keep-dying" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-battery-keep-dying" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyDoesMyCarBatteryKeepDyingDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
