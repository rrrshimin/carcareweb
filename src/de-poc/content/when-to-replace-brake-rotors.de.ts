import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-bremsscheiben-wechseln";

const faqs = [
  {
    question: "Wie lange halten Bremsscheiben?",
    answer: "Das hängt stark von Fahrweise, Fahrzeuggewicht, Scheiben- und Belagtyp sowie Einsatzbedingungen ab. Bergfahrten, Anhängerbetrieb und häufiges starkes Bremsen verkürzen häufig die Lebensdauer. Manche Bremsscheiben überstehen mehrere Belagsätze. Ein allgemeines Kilometerintervall ist deshalb nicht zuverlässig.",
  },
  {
    question: "Müssen Bremsscheiben und Bremsbeläge gleichzeitig gewechselt werden?",
    answer: "Nicht zwingend. Sind die Scheiben innerhalb der zulässigen Dicke und in gutem Zustand, können sie gegebenenfalls mit neuen Belägen weiterverwendet werden. Bei starken Riefen, Rissen, Unterschreitung der Mindestdicke oder anderen Schäden ist ein Scheibenwechsel erforderlich. Die Werkstatt muss messen und entscheiden.",
  },
  {
    question: "Kann man Bremsscheiben abdrehen statt wechseln?",
    answer: "Manche Scheiben können bearbeitet werden, wenn sie ausreichend dick, nicht gerissen und nicht stark beschädigt sind. Beim Abdrehen wird Material entfernt. Würde dadurch die Mindestdicke unterschritten, ist das Verfahren nicht zulässig und die Scheibe muss ersetzt werden.",
  },
  {
    question: "Warum „verziehen“ sich Bremsscheiben?",
    answer: "Das als Verziehen empfundene Pulsieren entsteht häufig durch ungleichmäßige Dicke oder Ablagerungen von Bremsbelagmaterial. Starke Hitze, ungleichmäßige Abkühlung oder klemmende Bremssättel können dazu beitragen. Ursache und Zustand müssen gemessen statt nur vermutet werden.",
  },
  {
    question: "Verschleißen vordere und hintere Bremsscheiben gleich schnell?",
    answer: "Meist nicht. Beim Verzögern wird die Vorderachse stärker belastet; deshalb verschleißen vordere Bremsen bei vielen Fahrzeugen schneller. Die genaue Verteilung hängt vom Bremssystem und Fahrzeug ab.",
  },
  {
    question: "Wie dokumentiere ich einen Bremsscheibenwechsel?",
    answer: "Notiere Datum, Kilometerstand, Vorder- oder Hinterachse, Teile und Grund für den Wechsel. CarCare Diary ermöglicht Wartungseinträge mit diesen Angaben und Erinnerungen für künftige Bremsenchecks.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Bremsscheiben wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man Bremsscheiben wechseln?",
    lede: "**Bremsscheiben werden nach Zustand und Messwerten gewechselt, nicht nach einer pauschalen Kilometerzahl.** Maßgeblich sind die vom Hersteller vorgeschriebene Mindestdicke, die Oberfläche und mögliche Schäden. Bei jedem Bremsbelagwechsel sollten die Scheiben geprüft werden. Bremsen sind sicherheitsrelevant: Vibrationen, Schleifgeräusche, Ziehen beim Bremsen oder merklich längere Bremswege müssen **umgehend fachgerecht kontrolliert werden**.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bremsscheiben müssen ersetzt werden, wenn sie **unter der Mindestdicke** liegen, starke Riefen oder Risse aufweisen oder beschädigt sind. Auch Pulsieren, Schleifen oder einseitiges Bremsverhalten sind Gründe für eine sofortige Prüfung. Eine Werkstatt muss die Scheiben messen und bewerten, statt den Wechsel allein vom Kilometerstand abhängig zu machen.",
  },
  blocks: [
    { type: "heading", text: "Wann Bremsscheiben ersetzt werden müssen" },
    { type: "subheading", text: "Mindestdicke unterschritten" },
    { type: "paragraph", text: "Jede Bremsscheibe hat eine **vom Hersteller festgelegte Mindestdicke**. Sie steht häufig auf der Scheibe oder in den Serviceunterlagen. Mit einer Mikrometerschraube misst die Werkstatt an geeigneten Stellen. Unter der zulässigen Grenze fehlt Material, um Bremswärme sicher aufzunehmen und abzuführen: Die Scheibe muss ersetzt werden." },
    { type: "subheading", text: "Beim Bremsbelagwechsel" },
    { type: "paragraph", text: "Neue Beläge bedeuten nicht automatisch neue Scheiben. Allerdings sollte die Werkstatt beim Belagwechsel Dicke, Zustand und Oberfläche der Scheiben beurteilen. Dann wird entschieden, ob sie weiterverwendet, gegebenenfalls bearbeitet oder ausgetauscht werden müssen." },
    { type: "subheading", text: "Bei Bremsproblemen" },
    { type: "paragraph", text: "Pulsieren des Pedals, deutliche Vibrationen, metallisches Schleifen, Ziehen zu einer Seite oder ein längerer Bremsweg sind Warnzeichen. **Nicht bis zur nächsten geplanten Wartung warten**, sondern die Bremsanlage prüfen lassen." },
    { type: "subheading", text: "Bei sichtbaren Schäden" },
    { type: "paragraph", text: "Tiefe Riefen nach Metall-auf-Metall-Kontakt, Risse, stark beschädigte Reibflächen, ausgeprägte Rostnarben oder bläuliche Verfärbungen nach Überhitzung können einen Ersatz erforderlich machen. Leichter oberflächlicher Rost nach Standzeit kann sich dagegen bei normaler Fahrt wieder lösen." },
    { type: "heading", text: "Anzeichen für verschlissene oder beschädigte Bremsscheiben" },
    { type: "subheading", text: "Vibration oder Pulsieren im Bremspedal" },
    { type: "paragraph", text: "Ein rhythmisches Pulsieren beim Bremsen, vor allem bei höherer Geschwindigkeit, kann durch ungleichmäßige Scheibendicke oder Belagablagerungen entstehen. Umgangssprachlich wird das oft als „verzogene Bremsscheibe“ bezeichnet. Manchmal vibriert zusätzlich das Lenkrad." },
    { type: "subheading", text: "Kratzende oder metallische Schleifgeräusche" },
    { type: "paragraph", text: "Wenn der Reibbelag abgenutzt ist und Metall auf die Scheibe trifft, entstehen starke Geräusche und Schäden an der Oberfläche. **Sofort überprüfen lassen.**" },
    { type: "subheading", text: "Spürbar längerer Bremsweg" },
    { type: "paragraph", text: "Braucht das Fahrzeug merklich mehr Strecke zum Anhalten, liegt möglicherweise ein Problem mit der Bremsanlage vor. Das ist ein unmittelbares Sicherheitsrisiko und muss professionell untersucht werden." },
    { type: "subheading", text: "Das Auto zieht beim Bremsen zur Seite" },
    { type: "paragraph", text: "Unterschiedliche Bremskräfte, etwa durch einen festsitzenden Bremssattel, ungleichen Belagverschleiß oder unterschiedliche Scheibenzustände, können das Fahrzeug zur Seite ziehen." },
    { type: "subheading", text: "Tiefe Rillen oder starke Riefen" },
    { type: "paragraph", text: "Beschädigte Scheibenoberflächen können entstehen, wenn eine abgenutzte Belagträgerplatte die Scheibe berührt. Tiefe Riefen sind nicht mit harmlosem, dünnem Flugrost gleichzusetzen." },
    { type: "subheading", text: "Quietschen" },
    { type: "paragraph", text: "Quietschen kann von Verschleißanzeigern, Belagmaterial oder verglasten Oberflächen stammen. Es ist kein eindeutiger Nachweis für defekte Scheiben, sollte bei anhaltendem Auftreten aber geprüft werden." },
    { type: "heading", text: "Risiken bei ignoriertem Bremsscheibenverschleiß" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Metall-auf-Metall-Kontakt kann Scheiben und Beläge in kurzer Zeit stark beschädigen.",
        "Nachlassende Bremswirkung verlängert möglicherweise den Anhalteweg und erhöht das Unfallrisiko.",
        "Stark geschwächte Scheiben können unter thermischer Belastung Risse entwickeln.",
        "Späte Reparaturen können teurer werden, etwa durch Folgeschäden am Bremssattel.",
      ],
    },
    { type: "heading", text: "Bremsscheibenwechsel dokumentieren" },
    { type: "paragraph", text: "Erfasse nach jeder Reparatur:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand",
        "Betroffene Achse: **vorne, hinten oder beide**",
        "Marke, Teilenummer oder Spezifikation der verbauten Scheiben",
        "Ob gleichzeitig Bremsbeläge ersetzt wurden",
        "Symptome, Messergebnisse oder Werkstattnotizen",
      ],
    },
    { type: "paragraph", text: "In CarCare Diary kannst du den Service festhalten und eine Erinnerung für die nächste Bremsenkontrolle nach Datum oder Laufleistung einrichten." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-bremsscheiben-wechseln",
  cta: {
    kind: "replacement",
    headline: "Bremsscheibenwechsel dokumentieren",
    endHeadline: "Alle Bremsenservices übersichtlich an einem Ort",
    image: "log",
    subtitle: "Speichere Bremsarbeiten mit Kilometerstand, verwendeten Teilen und Werkstattnotizen.",
    endSubtitle: "Führe eine nachvollziehbare Wartungshistorie für dein Auto.",
    imageAlt: "CarCare Diary: Eintrag zum Bremsscheibenwechsel",
  },
  seo: {
    title: "Bremsscheiben wechseln: Anzeichen, Verschleiß und Prüfung | CarCare Diary",
    description: "Wann müssen Bremsscheiben ersetzt werden? Erfahre, worauf es bei Mindestdicke, Riefen, Vibrationen und Bremsbelägen ankommt und wie du den Wechsel festhältst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-brake-rotors" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-brake-rotors" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceBrakeRotorsDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
