import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-kraftstofffilter-wechseln";

const faqs = [
  {
    question: "Wie oft muss der Kraftstofffilter gewechselt werden?",
    answer: "Das hängt vom Fahrzeug ab. Für separat verbaute Filter sind bei manchen Herstellern ungefähr 32.000 bis 48.000 km vorgesehen. Bei integrierten Tankfiltern gibt es häufig keinen regelmäßigen Wechselplan. Die Betriebsanleitung nennt die richtige Vorgehensweise.",
  },
  {
    question: "Hat mein Auto einen leicht zugänglichen Kraftstofffilter?",
    answer: "Ältere und manche neuere Fahrzeuge besitzen einen Leitungsfilter im Motorraum oder unter dem Fahrzeug. Bei vielen modernen Fahrzeugen ist der Filter dagegen Teil der Kraftstoffpumpeneinheit im Tank. Die Betriebsanleitung oder eine fahrzeugspezifische Reparaturanleitung klärt, welcher Typ verbaut ist.",
  },
  {
    question: "Welche Symptome verursacht ein verstopfter Kraftstofffilter?",
    answer: "Mögliche Anzeichen sind schwieriges Starten, Verzögerung beim Beschleunigen, Leistungsverlust, unrunder Leerlauf, Fehlzündungen oder Absterben des Motors. Diese Beschwerden können auch durch Kraftstoffpumpe, Einspritzung, Zündung oder Sensoren entstehen. Lass die Ursache prüfen, statt den Filter auf Verdacht zu wechseln.",
  },
  {
    question: "Unterscheiden sich Benzin- und Dieselfilter?",
    answer: "Ja. Dieselsysteme benötigen wegen empfindlicher Hochdruckeinspritzung und möglicher Wasserverunreinigung häufig besonders sorgfältige Filterwartung. Viele Diesel besitzen einen Wasserabscheider und teils eine Warnleuchte. Benzinfilter können dagegen je nach Fahrzeug separat wechselbar oder dauerhaft in die Pumpeneinheit integriert sein.",
  },
  {
    question: "Kann ich den Kraftstofffilter selbst wechseln?",
    answer: "Bei manchen Fahrzeugen lässt sich ein außen montierter Filter selbst ersetzen. Arbeiten am Kraftstoffsystem sind aber gefährlich: Kraftstoff kann unter Druck stehen, leicht entzündlich sein und bei fehlerhaften Anschlüssen austreten. Das System muss nach Herstellervorgabe drucklos gemacht werden; Zündquellen sind zu vermeiden. Wenn du nicht mit solchen Arbeiten vertraut bist, ist die Werkstatt die sicherere Wahl.",
  },
  {
    question: "Wie dokumentiere ich den Kraftstofffilterwechsel?",
    answer: "Erfasse Datum, Kilometerstand, Filtertyp und gegebenenfalls Anlass oder festgestellte Symptome. In CarCare Diary kannst du den Service mit Notizen festhalten und bei einem festgelegten Herstellerintervall eine Kilometererinnerung einrichten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Kraftstofffilter wechseln",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Kraftstofffilter wechseln: Wann ist es nötig?",
    lede: "Wie oft ein Kraftstofffilter gewechselt werden muss, unterscheidet sich stark von Fahrzeug zu Fahrzeug. Manche Autos besitzen einen separat wechselbaren Filter in der Kraftstoffleitung. Bei vielen neueren Modellen ist der Filter hingegen in die Kraftstoffpumpe im Tank integriert und hat keinen regelmäßigen Wechseltermin. Die Symptome eines zugesetzten Filters ähneln außerdem denen anderer Probleme mit Kraftstoffversorgung und Zündung. Eine gezielte Diagnose ist deshalb ebenso wichtig wie der Wartungsplan.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Prüfe zuerst, **welchen Kraftstofffilter dein Fahrzeug hat**. Bei separat wechselbaren Filtern sehen einige Hersteller Intervalle von ungefähr **32.000 bis 48.000 km** (20.000 bis 30.000 Meilen) vor. Viele moderne Fahrzeuge haben **kein festes Wechselintervall** für ihren integrierten Tankfilter. Der Wartungsplan deines Autos ist maßgeblich.",
  },
  blocks: [
    { type: "heading", text: "Arten von Kraftstofffiltern und ihre Wartung" },
    { type: "subheading", text: "Wechselbarer Leitungsfilter" },
    { type: "paragraph", text: "Dieser Filter sitzt in der Kraftstoffleitung, beispielsweise im Motorraum, unter dem Fahrzeug oder nahe der Spritzwand. Er kann als eigenes Bauteil ersetzt werden. Bei älteren Fahrzeugen und manchen heutigen Modellen ist ein festes Serviceintervall vorgesehen." },
    { type: "subheading", text: "Integrierter Filter im Tank" },
    { type: "paragraph", text: "Bei vielen neueren Fahrzeugen ist der Filter Teil der Kraftstoffpumpeneinheit im Tank. Er wird normalerweise nicht separat bei jeder Wartung ersetzt, sondern eher bei Arbeiten an dieser Baugruppe. Ein pauschales Wechselintervall gibt es deshalb oft nicht." },
    { type: "subheading", text: "Dieselfilter mit Wasserabscheider" },
    { type: "paragraph", text: "Dieselfahrzeuge besitzen häufig einen Hauptfilter mit Wasserabscheider. Je nach System muss angesammeltes Wasser regelmäßig entfernt und der Filter nach Wartungsplan ersetzt werden. Manche Fahrzeuge haben zusätzliche Filterstufen und eine Warnleuchte, wenn der Wasserabscheider Aufmerksamkeit braucht." },
    { type: "heading", text: "Anzeichen für einen zugesetzten Kraftstofffilter" },
    { type: "paragraph", text: "Die folgenden Symptome kommen auch bei defekten Kraftstoffpumpen, Einspritzdüsen, Sensoren oder Problemen mit der Zündanlage vor. Sie sind ein Grund für eine Untersuchung - **kein Beweis**, dass allein der Filter ersetzt werden muss." },
    { type: "subheading", text: "Schlechter Motorstart" },
    { type: "paragraph", text: "Ein stark zugesetzter Filter kann den Kraftstoffdruck beeinträchtigen. Der Motor braucht dann länger zum Anspringen oder mehrere Startversuche, besonders bei Kälte. Ähnliche Symptome entstehen aber auch durch andere Defekte." },
    { type: "subheading", text: "Ruckeln oder Zögern beim Beschleunigen" },
    { type: "paragraph", text: "Steigt der Kraftstoffbedarf, reicht der Durchfluss bei einem verengten Filter möglicherweise nicht mehr aus. Das kann zu träger Gasannahme, Aussetzern oder Ruckeln führen." },
    { type: "subheading", text: "Leistungsverlust unter hoher Last" },
    { type: "paragraph", text: "Bei hoher Drehzahl oder kräftiger Beschleunigung kann der Motor kurzzeitig zu wenig Kraftstoff erhalten. Das fühlt sich wie ein Leistungsloch an." },
    { type: "subheading", text: "Unruhiger Leerlauf oder Fehlzündungen" },
    { type: "paragraph", text: "Zu niedriger Kraftstoffdruck kann einen instabilen Motorlauf oder ein zu mageres Gemisch verursachen. Eine professionelle Diagnose mit Fehlercodes und Messwerten hilft, die Ursache einzugrenzen." },
    { type: "subheading", text: "Motor geht aus" },
    { type: "paragraph", text: "Bei starker Einschränkung der Kraftstoffversorgung kann der Motor besonders bei niedriger Geschwindigkeit oder bestimmten Lastzuständen ausgehen. Auch ein fast leerer Tank kann bestehende Probleme verstärken. Andere Ursachen müssen ausgeschlossen werden." },
    { type: "heading", text: "Was passiert, wenn ein notwendiger Filterwechsel ausbleibt?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ein zunehmend verstopfter Filter kann die Kraftstoffpumpe zusätzlich belasten und ihren Verschleiß erhöhen.",
        "Eine defekte Kraftstoffpumpe ist häufig deutlich teurer zu ersetzen als ein separat wechselbarer Filter.",
        "Ein zu geringer Kraftstoffdruck kann den Motorlauf verschlechtern und Fehlzündungen begünstigen.",
        "Bei Dieselmotoren kann nicht entleertes Wasser im Abscheider die empfindliche Einspritzanlage beschädigen.",
      ],
    },
    { type: "paragraph", text: "Nicht jedes Fahrzeug verlangt jedoch einen turnusmäßigen Filterwechsel. Der richtige Wartungsbedarf hängt vom eingebauten System ab." },
    { type: "heading", text: "Kraftstofffilterwechsel dokumentieren" },
    { type: "paragraph", text: "Notiere bei jeder Wartung:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Filterwechsels",
        "Kilometerstand beim Wechsel",
        "Filtertyp, Hersteller oder Teilenummer",
        "Symptome, die zum Wechsel geführt haben, und ob sie danach verschwanden",
      ],
    },
    { type: "paragraph", text: "Wenn dein Fahrzeug ein festes Wechselintervall hat, kannst du in CarCare Diary den Kraftstofffilterservice erfassen und eine Erinnerung nach Kilometerstand einstellen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-kraftstofffilter-wechseln",
  cta: {
    kind: "interval",
    headline: "Kraftstofffilterservice dokumentieren",
    endHeadline: "Behalte deinen Wartungsplan im Blick",
    image: "log",
    subtitle: "Halte Wartungsdatum, Kilometerstand und verwendete Teile für dein Fahrzeug fest.",
    endSubtitle: "Dokumentiere Filterwechsel und weitere Arbeiten, statt dich auf dein Gedächtnis zu verlassen.",
    imageAlt: "CarCare Diary: Serviceeintrag für Kraftstofffilter",
  },
  seo: {
    title: "Kraftstofffilter wechseln: Intervalle und Symptome | CarCare Diary",
    description: "Wann muss ein Benzin- oder Dieselfilter gewechselt werden? Erfahre typische Intervalle, Warnzeichen eines verstopften Filters und Unterschiede zwischen Filtersystemen.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-fuel-filter" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-fuel-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToChangeFuelFilterDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
