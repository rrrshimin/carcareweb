import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-stossdaempfer-federbeine-wechseln";

const faqs = [
  {
    question: "Wie lange halten Stoßdämpfer und Federbeine?",
    answer: "Es gibt kein festes Wechselintervall. Ab etwa 80.000 bis 100.000 km ist eine Zustandsprüfung sinnvoll; bei häufigen Fahrten auf schlechten Straßen, Schotter oder über Bodenwellen früher. Symptome und Messergebnisse sind aussagekräftiger als die Laufleistung allein.",
  },
  {
    question: "Was ist der Unterschied zwischen Stoßdämpfer und Federbein?",
    answer: "Ein separater Stoßdämpfer übernimmt die Dämpfung neben einer eigenständigen Feder. Ein Federbein ist dagegen Teil einer tragenden Fahrwerksbaugruppe und kann Feder und Dämpfer kombinieren; es beeinflusst auch die Geometrie der Radaufhängung. Viele Fahrzeuge haben vorne Federbeine und hinten separate Dämpfer, aber das ist modellabhängig.",
  },
  {
    question: "Muss man Stoßdämpfer paarweise wechseln?",
    answer: "Ja, im Regelfall beide auf derselben Achse. Ein neuer und ein stark verschlissener Dämpfer rechts und links können das Fahrverhalten ungleichmäßig machen. Da beide Seiten ähnlichen Belastungen ausgesetzt sind, sollte die Gegenseite immer mitgeprüft werden.",
  },
  {
    question: "Können verschlissene Stoßdämpfer den Bremsweg verlängern?",
    answer: "Ja, stark verschlissene Dämpfer können den Reifenkontakt auf unebener Fahrbahn verschlechtern. Wenn Räder springen statt gleichmäßig abzurollen, kann die wirksame Bremsleistung sinken. Stoßdämpfer sind deshalb auch ein Sicherheitsthema.",
  },
  {
    question: "Kann ich Stoßdämpfer selbst prüfen?",
    answer: "Ein vorsichtiger Wipptest am stehenden Fahrzeug und ein Blick auf sichtbare Ölspuren geben erste Hinweise, ersetzen aber keine Werkstattdiagnose. Domlager, Buchsen, Anschläge und andere Fahrwerksteile sollten bei Bedarf auf der Hebebühne untersucht werden.",
  },
  {
    question: "Braucht das Auto nach dem Wechsel eine Achsvermessung?",
    answer: "Nach einem Federbeinwechsel ist eine Prüfung der Achsgeometrie oft sinnvoll oder nötig, weil die Befestigung die Spur- und Sturzwerte beeinflussen kann. Beim Austausch einzelner hinterer Dämpfer ist es nicht immer erforderlich. Frage die Werkstatt nach den Vorgaben für dein Fahrzeug.",
  },
  {
    question: "Wie dokumentiere ich Stoßdämpfer- und Fahrwerksservice?",
    answer: "Notiere Datum, Kilometerstand, betroffene Achse beziehungsweise Radposition, verbaute Teile und Befunde. Ergänze Hinweise auf Reifenverschleiß. In CarCare Diary kannst du diese Einträge in der Fahrzeughistorie sammeln.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Stoßdämpfer und Federbeine wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man Stoßdämpfer und Federbeine wechseln?",
    lede: "Stoßdämpfer und Federbeine verschleißen meist schleichend über viele Zehntausend Kilometer. Viele Fahrer bemerken die Veränderung erst, wenn Fahrverhalten, Komfort und Reifenbild deutlich schlechter geworden sind. Anders als beim Ölwechsel gilt häufig kein festes Wechselintervall. Entscheidend sind Zustand, Fahrleistung und erkennbare Warnzeichen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Für Stoßdämpfer gibt es keinen universellen Austausch-Kilometerstand. Lass sie ungefähr ab **80.000 bis 100.000 km** prüfen, bei Symptomen früher. Warnzeichen sind deutliches Nachschwingen, starkes Eintauchen beim Bremsen, übermäßige Seitenneigung, welliger Reifenverschleiß oder sichtbare Ölspuren am Dämpfer. Werden Stoßdämpfer ersetzt, geschieht das üblicherweise **paarweise pro Achse**.",
  },
  blocks: [
    { type: "heading", text: "Was Stoßdämpfer und Federbeine machen" },
    { type: "paragraph", text: "Die Fahrwerksfedern nehmen Stöße auf und schwingen danach zurück. Stoßdämpfer bremsen diese Bewegung, damit das Rad möglichst gleichmäßig auf der Fahrbahn bleibt. Federbeine verbinden je nach Konstruktion Dämpfer und tragende Fahrwerksfunktionen. Sind Dämpfer verschlissen, kann das Fahrzeug aufschaukeln, in Kurven stärker wanken, beim Bremsen eintauchen und über Unebenheiten den Straßenkontakt schlechter halten." },
    { type: "heading", text: "Typische Warnzeichen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Starkes Eintauchen beim Bremsen:** Die Fahrzeugfront geht beim kräftigen Bremsen ungewöhnlich weit nach unten. Verschlissene vordere Dämpfer können die Lastverlagerung nicht mehr ausreichend kontrollieren. Das kann das Bremsverhalten verschlechtern.",
        "**Starke Seitenneigung in Kurven:** Das Auto schaukelt beim Spurwechsel oder in schnellen Kurven deutlich. Die Lenkung fühlt sich unpräzise und das Fahrzeug instabil an.",
        "**Mehrfaches Nachschwingen nach Bodenwellen:** Nach einer Bodenwelle sollte sich das Fahrzeug rasch beruhigen. Wiederholtes Hüpfen oder anhaltendes Schaukeln kann auf zu wenig Dämpfung hinweisen.",
        "**Sägezahnartiger oder welliger Reifenverschleiß:** Wenn das Rad über Unebenheiten hüpft, können ungleichmäßige Verschleißbereiche entstehen. Solcher *Auswaschungsverschleiß* kann ein Hinweis auf schlechte Dämpfung sein, hat aber auch andere mögliche Ursachen.",
        "**Lenkradvibrationen:** Bei höherem Tempo können defekte Dämpfer Vibrationen verstärken. Unwucht, Reifen- oder Fahrwerksprobleme können ähnlich wirken.",
        "**Öl am Stoßdämpfergehäuse:** Deutliche nasse Ölspuren oder austretendes Dämpferöl sprechen für eine undichte Dichtung und eingeschränkte Funktion. Eine leichte Oberflächenbenetzung muss fachlich eingeordnet werden.",
        "**Poltern oder Klopfen über Unebenheiten:** Defekte Domlager, Anschlagpuffer, Gelenke oder ein stark verschlissener Dämpfer können Geräusche verursachen. Eine Werkstatt sollte die tatsächliche Ursache bestimmen.",
      ],
    },
    { type: "heading", text: "Wann sollte man nicht weiterfahren?" },
    { type: "paragraph", text: "Halte an und lass das Fahrzeug prüfen, wenn:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "das Fahrverhalten stark beeinträchtigt ist, etwa durch heftiges Wanken, Instabilität bei Tempo oder unberechenbare Lenkreaktionen;",
        "laute Schlag- oder Klopfgeräusche aus dem Fahrwerk plötzlich deutlich schlimmer werden;",
        "nach einem Aufprall sichtbare Rad- oder Fahrwerksschäden vorliegen oder Bauteile strukturell beschädigt erscheinen.",
      ],
    },
    { type: "heading", text: "Allgemeine Orientierung für den Austausch" },
    {
      type: "table",
      headers: ["Situation", "Empfehlung"],
      rows: [
        ["Hohe Laufleistung, mehr als 100.000 km", "Stoßdämpfer und Federbeine beim nächsten Service prüfen lassen"],
        ["Welliger oder fleckiger Reifenverschleiß", "Dämpfung und Fahrwerk als mögliche Ursache untersuchen"],
        ["Sichtbarer deutlicher Ölverlust am Dämpfer", "Werkstattprüfung und in der Regel Austausch des defekten Dämpfers"],
        ["Mehrfaches Nachschwingen nach einer Bodenwelle", "Dämpfer fachgerecht prüfen lassen; ein einfacher Wipptest ist nur ein grober Hinweis"],
        ["Federbein erneuert", "Spur und Achsgeometrie anschließend prüfen beziehungsweise einstellen lassen"],
        ["Ein Dämpfer muss ersetzt werden", "Dämpfer derselben Achse paarweise erneuern, damit die Dämpfungswirkung ausgeglichen bleibt"],
      ],
    },
    { type: "heading", text: "Welche Wartungsdaten helfen?" },
    { type: "paragraph", text: "Wenn du die Fahrwerkshistorie nachvollziehen kannst, lassen sich Verschleiß und Folgeschäden besser bewerten. Sinnvoll sind:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Kilometerstände früherer Prüfungen und Dämpferwechsel",
        "Notizen zu Reifenverschleiß, insbesondere welligen Stellen",
        "Frühere Fahrwerksarbeiten an Querlenkerbuchsen, Traggelenken oder Radlagern",
        "Bekannte Schlagloch-, Bordstein- oder Geländebelastungen",
      ],
    },
    { type: "heading", text: "Fahrwerksarbeiten dokumentieren" },
    { type: "paragraph", text: "Halte bei jeder Kontrolle oder Reparatur Datum, Kilometerstand, die betroffenen Räder/Achsen und den Zustand alter Teile fest. CarCare Diary ermöglicht Wartungseinträge mit ausführlichen Notizen pro Fahrzeug; zusammen mit Reifenwechseln und Achsvermessungen ergibt sich eine nachvollziehbare Fahrwerkshistorie." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-stossdaempfer-federbeine-wechseln",
  cta: {
    kind: "replacement",
    headline: "Stoßdämpferwechsel festhalten",
    endHeadline: "Deine Fahrwerkshistorie auf einen Blick",
    image: "log",
    subtitle: "Dokumentiere Fahrwerksarbeiten, Kilometerstand und betroffene Achse an einem Ort.",
    endSubtitle: "Sieh nach, wann Stoßdämpfer und Federbeine zuletzt geprüft oder ersetzt wurden.",
    imageAlt: "Wartungseintrag für Stoßdämpfer in CarCare Diary",
  },
  seo: {
    title: "Stoßdämpfer wechseln: Symptome und Zeitpunkt | CarCare Diary",
    description: "Wann Stoßdämpfer oder Federbeine wechseln? Warnzeichen wie Nachschwingen, Ölverlust und ungleichmäßiger Reifenverschleiß erkennen.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-shocks-and-struts" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-shocks-and-struts" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whenToReplaceShocksAndStrutsDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
