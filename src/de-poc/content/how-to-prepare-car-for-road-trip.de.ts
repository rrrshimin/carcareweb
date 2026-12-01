import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-vor-langer-fahrt-pruefen";

const faqs = [
  {
    question: "Wie lange vor einem Roadtrip sollte ich das Auto prüfen?",
    answer: "Idealerweise ein bis zwei Wochen vorher. Dann kannst du bei Auffälligkeiten einen Termin buchen oder Teile bestellen. Ein Check am Vortag ist zwar besser als keiner, reicht bei größeren Reparaturen möglicherweise nicht aus.",
  },
  {
    question: "Sollte ich vor einer langen Fahrt noch eine Inspektion machen lassen?",
    answer: "Wenn ein Ölwechsel oder eine andere Wartung in den nächsten wenigen Tausend Kilometern fällig wird, ist es oft sinnvoll, sie vor der Fahrt zu erledigen. Ein kurzer Reisecheck bedeutet nicht automatisch eine vollständige Inspektion; Flüssigkeiten, Bremsen und Reifen sollten aber kontrolliert sein.",
  },
  {
    question: "Was mache ich bei einer Panne unterwegs?",
    answer: "Halte möglichst sicher abseits des Verkehrs an und schalte die Warnblinkanlage ein. Bei Überhitzung Motor abstellen und den Motorraum erst nach ausreichendem Abkühlen prüfen. Rufe Pannenhilfe. Sicherheitsrelevante Reparaturen nicht auf dem Fahrbahnrand improvisieren. Die Wartungshistorie in CarCare Diary kann einer unbekannten Werkstatt helfen, kürzlich durchgeführte Arbeiten nachzuvollziehen.",
  },
  {
    question: "Wie kontrolliere ich den Reifendruck richtig?",
    answer: "Bei kalten Reifen, möglichst vor längerer Fahrt. Der Sollwert steht üblicherweise am Türrahmen oder im Handbuch. Die auf der Reifenflanke angegebene Maximalbelastung beziehungsweise der maximale Druck ist **nicht** der fahrzeugspezifische Sollwert. Kontrolliere alle Räder und das Reserverad.",
  },
  {
    question: "Ändert eine lange Autobahnfahrt das Ölwechselintervall?",
    answer: "Gleichmäßige Autobahnfahrten können das Öl weniger belasten als häufige Kurzstrecken mit Stop-and-go. Ist der Wechsel jedoch bereits fast fällig, ist es vernünftig, ihn vor einer langen Reise durchzuführen. Halte dich an die Herstellervorgaben und den tatsächlichen Wartungsplan.",
  },
  {
    question: "Wie dokumentiere ich einen Reisecheck in CarCare Diary?",
    answer: "Erstelle einen Wartungs- oder Prüfeintrag mit Datum, Kilometerstand und der Bezeichnung „Reisecheck“. Notiere die kontrollierten Punkte wie Ölstand, Reifendruck, Zustand der Bremsen und Alter der Batterie. Das schafft eine Momentaufnahme des Fahrzeugs vor der Abfahrt.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Auto vor langer Fahrt prüfen",
  hero: {
    category: "Ratgeber",
    readTime: "6 Min. Lesezeit",
    title: "Auto für den Roadtrip vorbereiten: Was solltest du prüfen?",
    lede: "Ein kurzer Fahrzeugcheck vor einer langen Fahrt dauert oft weniger als 30 Minuten und kann Pannen verhindern, die deine Reise teuer und stressig machen. Reifenpannen, Überhitzung, leere Batterien und schlechte Wischer bei Starkregen kündigen sich manchmal bereits vorher an. Diese Checkliste zeigt, **was du kontrollieren solltest, wann du beginnen solltest und welche Ausrüstung sinnvoll ist**.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Prüfe vor einer längeren Fahrt **Motoröl, Kühlmittel, Bremsflüssigkeit, alle Reifen einschließlich Reserverad, Bremsen, Batterie, Keilrippenriemen, Scheibenwischer und Beleuchtung**. Was bald fällig oder auffällig ist, sollte vor der Abreise geklärt werden. Viele Sichtprüfungen lassen sich in unter einer halben Stunde durchführen.",
  },
  blocks: [
    { type: "heading", text: "Flüssigkeiten kontrollieren" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Motorölstand und Zustand:** Kontrolliere den Peilstab gemäß Fahrzeughandbuch. Ist der Stand zu niedrig oder der Ölwechsel bereits überfällig, kümmere dich vor der Reise darum. Längere Fahrten unter Last machen einen ausreichenden Ölstand besonders wichtig. [Ölwechsel-Ratgeber](/de/blog/wann-motoroel-wechseln)",
        "**Kühlmittelstand:** Nur bei kaltem Motor am Ausgleichsbehälter prüfen. Bei langer Fahrt und hohen Außentemperaturen kann ein zu niedriger Stand zu Überhitzung führen. [Kühlmittel-Ratgeber](/de/blog/wann-kuehlmittel-wechseln)",
        "**Bremsflüssigkeit:** Der Stand sollte zwischen MIN und MAX liegen. Ein sehr niedriger Wert kann auf verschlissene Bremsbeläge oder eine Undichtigkeit hinweisen und gehört vor Abfahrt geprüft. [Bremsflüssigkeits-Ratgeber](/de/blog/wann-bremsfluessigkeit-wechseln)",
        "**Scheibenwaschflüssigkeit:** Behälter auffüllen. Insekten, Spritzwasser und Staub können die Sicht auf langen Fahrten schnell beeinträchtigen.",
        "**Servolenkungsöl, falls vorhanden:** Bei hydraulischer Lenkung den Behälter kontrollieren. Viele neuere Fahrzeuge haben eine elektrische Servolenkung ohne diese Flüssigkeit. [Servolenkungs-Ratgeber](/de/blog/wann-servolenkungsoel-wechseln)",
      ],
    },
    { type: "heading", text: "Reifen und Reserverad" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Reifendruck an allen vier Rädern und am Ersatzrad:** Bei kalten Reifen auf den fahrzeugspezifischen Sollwert laut Aufkleber an der Türsäule einstellen. Zu geringer Druck erhöht die Wärmeentwicklung, den Verbrauch und bei schneller Fahrt das Pannenrisiko. [Reifendruck-Ratgeber](/de/blog/wann-reifendruck-pruefen)",
        "**Profiltiefe:** Alle vier Reifen prüfen. Reifen nahe oder unter der jeweils geltenden gesetzlichen Mindestprofiltiefe vor der Fahrt ersetzen. Abgefahrene Reifen sind besonders bei nasser Fahrbahn gefährlich. [Reifenwechsel-Ratgeber](/de/blog/wann-autoreifen-wechseln)",
        "**Sichtbare Schäden:** Auf Schnitte, Beulen und ungleichmäßigen Abrieb achten. Eine Beule an der Reifenflanke kann auf einen inneren Strukturschaden hinweisen und erfordert einen Austausch. [Ungleichmäßiger Reifenverschleiß](/de/blog/reifen-ungleichmaessig-abgefahren-ursachen)",
        "**Ersatzrad oder Pannenset:** Zustand und Druck prüfen. Kläre, ob du ein vollwertiges Ersatzrad, Notrad oder Dichtmittel hast. Dichtmittel hilft nur bei bestimmten kleineren Schäden.",
      ],
    },
    { type: "heading", text: "Bremsen, Batterie und weitere Technik" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Bremsen:** Fühlt sich das Pedal schwammig an, zieht das Auto beim Bremsen zur Seite oder quietschen beziehungsweise schleifen die Bremsen, lass sie vor der Reise prüfen. Bergstrecken belasten die Bremsanlage stark. [Bremsbeläge](/de/blog/wann-bremsbelaege-wechseln)",
        "**Batterie:** Eine vier bis fünf Jahre alte oder zuletzt unzuverlässige Batterie sollte überprüft werden. Eine Panne fern der Heimat lässt sich damit möglicherweise vermeiden. [Autobatterie](/de/blog/wann-autobatterie-wechseln)",
        "**Keilrippenriemen:** Auf Risse, ausgefranste Stellen und verglaste Oberflächen achten. Bei vielen Fahrzeugen treibt er wichtige Nebenaggregate wie Lichtmaschine und gegebenenfalls Wasserpumpe oder hydraulische Servolenkung an. [Keilrippenriemen](/de/blog/wann-keilrippenriemen-wechseln)",
        "**Motorluftfilter:** Ein stark verschmutzter Filter kann die Motorleistung beeinträchtigen. Ist der Wechsel überfällig, kontrollieren oder ersetzen lassen. [Luftfilter](/de/blog/wann-motorluftfilter-wechseln)",
        "**Scheibenwischer:** Vor der Fahrt testen. Schmierende oder springende Wischer sind bei starkem Regen ein Sicherheitsrisiko. [Scheibenwischer](/de/blog/wann-scheibenwischer-wechseln)",
      ],
    },
    { type: "heading", text: "Beleuchtung prüfen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Abblend- und Fernlicht:** Beide Seiten prüfen. Eine ausgefallene Lampe verringert die Sichtbarkeit und kann rechtliche Folgen haben.",
        "**Rück-, Brems- und Blinkleuchten:** Am besten mit einer zweiten Person jede Funktion testen. Vor allem defekte Bremsleuchten erhöhen das Auffahrrisiko.",
        "**Nebelscheinwerfer und Nebelschlussleuchte, falls vorhanden:** Vor Fahrten bei Nebel oder starkem Regen kontrollieren.",
      ],
    },
    { type: "heading", text: "Was ins Auto gehört" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Starthilfekabel oder Starthilfe-Booster:** Ein kompakter Booster macht dich unabhängiger von anderen Fahrzeugen.",
        "**Grundwerkzeug und Reifenpannenhilfe:** Kompressor, Pannenset oder Ersatzrad samt passendem Werkzeug. Informiere dich vorher, wie du die Ausrüstung nutzt.",
        "**Abschleppseil oder -gurt:** Wo zulässig und für das Fahrzeug geeignet, als mögliche Pannenhilfe.",
        "**Taschenlampe:** Für Sichtkontrollen bei Dunkelheit.",
        "**Ladekabel und Powerbank:** Navigation und Notrufe setzen einen geladenen Akku voraus.",
        "**Notfallnummern:** Pannenhilfe, Versicherung und gegebenenfalls Abschleppdienst.",
      ],
    },
    { type: "paragraph", text: "Prüfe zusätzlich die **im Reiseland vorgeschriebene Sicherheitsausrüstung** wie Warndreieck, Warnweste oder Verbandsmaterial. Diese Anforderungen unterscheiden sich nach Land; die Quell-Checkliste ist kein Ersatz für lokale Vorschriften." },
    { type: "heading", text: "Wann solltest du den Check machen?" },
    { type: "paragraph", text: "**Ein bis zwei Wochen vor der Abfahrt** ist ideal: So bleibt Zeit für Werkstatttermine oder Ersatzteile. Auch ein Check am Vortag ist besser als keiner, lässt aber kaum Spielraum, wenn Reifen, Bremsen oder Batterie ersetzt werden müssen." },
    { type: "heading", text: "Vor der Abreise: Prüfung dokumentieren" },
    { type: "paragraph", text: "Trage in CarCare Diary eine Prüfung mit Datum, aktuellem Kilometerstand und Notizen zu Öl, Reifendruck, Bremsen und Batterie ein. Damit hältst du den Zustand bei Abfahrt fest. Falls während der Reise ein Problem auftritt, können du oder die Werkstatt nachvollziehen, was kontrolliert wurde. So bleibt auch die Wartungshistorie aktuell." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-vor-langer-fahrt-pruefen",
  cta: {
    kind: "records",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Auto vor langer Fahrt prüfen: Checkliste | CarCare Diary",
    description: "Die Roadtrip-Checkliste fürs Auto: Öl, Kühlmittel, Reifen, Bremsen, Batterie, Beleuchtung und Notfallausrüstung vor der Abfahrt prüfen.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-prepare-car-for-road-trip" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-prepare-car-for-road-trip" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const howToPrepareCarForRoadTripDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
