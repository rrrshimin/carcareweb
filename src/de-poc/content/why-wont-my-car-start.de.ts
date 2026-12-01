import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-springt-nicht-an-ursachen";

const faqs = [
  {
    question: "Bedeutet Klicken beim Starten immer, dass die Batterie leer ist?",
    answer: "Nein. Schnelles Klicken ist zwar ein typisches Zeichen für zu wenig Batterieleistung. Ein einzelnes lautes Klicken kann aber auch auf einen Defekt des Anlassers oder in seltenen Fällen auf einen blockierten Motor hindeuten. Auch schlechte Kabel- oder Masseverbindungen können solche Geräusche verursachen.",
  },
  {
    question: "Kann eine defekte Lichtmaschine verhindern, dass das Auto startet?",
    answer: "Indirekt ja. Die Lichtmaschine lädt die Batterie während der Fahrt. Ist sie defekt, wird die Batterie nicht ausreichend geladen und kann irgendwann den Motor nicht mehr starten. Entlädt sich die Batterie nach Starthilfe oder dem Laden immer wieder, sollte die Lichtmaschine geprüft werden.",
  },
  {
    question: "Können verschlissene Zündkerzen den Motorstart verhindern?",
    answer: "Ja. Stark abgenutzte oder verrußte Zündkerzen erzeugen möglicherweise keinen zuverlässigen Funken. Häufiger verursachen sie zunächst schweres Anspringen oder einen unruhigen Motorlauf; bei starkem Verschleiß kann der Start ganz ausbleiben.",
  },
  {
    question: "Was bedeutet es, wenn das Auto anspringt und sofort ausgeht?",
    answer: "Mögliche Ursachen sind eine verschmutzte Drosselklappe, eine defekte Leerlaufregelung, Falschluft, unzureichender Kraftstoffdruck oder ein Problem mit Wegfahrsperre beziehungsweise Schlüsseltransponder. Eine Fehlerspeicher-Auslesung kann helfen.",
  },
  {
    question: "Kann die Wegfahrsperre oder der Schlüssel den Start verhindern?",
    answer: "Ja. Moderne Wegfahrsperren erkennen einen Transponder im Schlüssel. Bei einem Defekt des Schlüssels, einem Problem mit der Funkfernbedienung oder einem Lesefehler kann der Motorstart blockiert werden. Ein Hinweis ist eine entsprechende Warnleuchte im Cockpit.",
  },
  {
    question: "Wie dokumentiere ich Reparaturen wegen Startproblemen?",
    answer: "Erfasse Datum, Kilometerstand, genaue Symptome, Diagnose und durchgeführte Reparatur. Auch Batteriewechsel sollten mit Datum gespeichert werden. In CarCare Diary kannst du das als Wartungs- oder Reparatureinträge für dein Fahrzeug festhalten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Auto springt nicht an",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum springt mein Auto nicht an?",
    lede: "Was genau beim Drehen des Schlüssels oder Drücken des Startknopfs passiert, ist oft der wichtigste Hinweis. Bleiben Geräusche und Kontrollleuchten komplett aus, können Batterie, Sicherung oder Zündschalter die Ursache sein. Schnelles Klicken deutet häufig auf eine schwache Batterie hin. Dreht der Anlasser den Motor, ohne dass er anspringt, kommen Kraftstoffversorgung, Zündung oder Wegfahrsperre infrage. Die folgenden Symptome helfen bei der Eingrenzung.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "**Was passiert beim Startversuch?** Kein Geräusch und keine Kontrollleuchten → Batterie oder Kontaktproblem. Schnelles Klicken → schwache Batterie oder korrodierte Pole. Ein einzelnes lautes Klicken → möglicher Anlasserdefekt. Motor dreht, springt aber nicht an → Kraftstoffversorgung, Zündung oder Wegfahrsperre. Springt kurz an und geht sofort wieder aus → Leerlaufregelung, Kraftstoffdruck oder Wegfahrsperre.",
  },
  blocks: [
    { type: "heading", text: "Wichtig" },
    { type: "paragraph", text: "Dieser Ratgeber beschreibt häufige Ursachen, ersetzt aber keine Diagnose. Viele Startprobleme lassen sich nur durch eine fachgerechte Prüfung mit geeigneten Werkzeugen erkennen. Bei sicherheitsrelevanten Symptomen oder unklarer Ursache solltest du das Fahrzeug von einer Fachwerkstatt prüfen lassen." },
    { type: "heading", text: "Häufige Ursachen nach Symptom" },
    { type: "subheading", text: "Keine Kontrollleuchten, kein Geräusch" },
    { type: "subheading", text: "Batterie vollständig entladen", level: 4 },
    { type: "paragraph", text: "Kein elektrisches System erhält ausreichend Spannung. Die Batterie kann sich selbst entladen haben oder durch einen Verbraucher leer geworden sein. Eine fachgerecht durchgeführte Starthilfe kann zeigen, ob der Motor wieder anspringt. Anschließend Batterie und Ladesystem prüfen lassen." },
    { type: "subheading", text: "Hauptsicherung oder Schmelzsicherung defekt", level: 4 },
    { type: "paragraph", text: "Eine durchgebrannte Hauptsicherung kann die Stromversorgung des Fahrzeugs unterbrechen. Das ist seltener, kann aber nach einem elektrischen Fehler vorkommen." },
    { type: "subheading", text: "Batterie abgeklemmt oder Kontakt schlecht", level: 4 },
    { type: "paragraph", text: "Lose, korrodierte oder gelöste Batteriekabel können verhindern, dass Strom zu den Systemen gelangt. Prüfe zunächst die sichtbaren Batterieanschlüsse." },
    { type: "subheading", text: "Schnelles Klicken, Motor startet nicht" },
    { type: "subheading", text: "Schwache oder entladene Batterie", level: 4 },
    { type: "paragraph", text: "Das ist die häufigste Ursache für schnelles Klicken. Der Magnetschalter des Anlassers wird betätigt, aber die verfügbare Stromstärke reicht nicht zum Durchdrehen des Motors. Starthilfe oder Laden der Batterie sind typische erste Schritte." },
    { type: "subheading", text: "Korrodierte Batteriepole", level: 4 },
    { type: "paragraph", text: "Starke Korrosion erhöht den elektrischen Widerstand. Dann kann auch eine teilweise geladene Batterie nicht genügend Strom an den Anlasser liefern. Anschlüsse fachgerecht reinigen und erneut prüfen." },
    { type: "subheading", text: "Ein lautes Klicken, aber der Motor dreht nicht" },
    { type: "subheading", text: "Defekter Anlasser", level: 4 },
    { type: "paragraph", text: "Ein einzelnes deutliches Klicken kann bedeuten, dass der Magnetschalter arbeitet, der Anlassermotor selbst jedoch nicht anläuft. Der Anlasser könnte defekt oder blockiert sein." },
    { type: "subheading", text: "Festgegangener Motor", level: 4 },
    { type: "paragraph", text: "Selten, aber möglich: Nach schweren Schäden durch Ölmangel oder Überhitzung kann ein Motor blockieren. Der Anlasser versucht dann, einen unbeweglichen Motor zu drehen." },
    { type: "subheading", text: "Der Anlasser dreht, aber der Motor springt nicht an" },
    { type: "subheading", text: "Problem mit der Kraftstoffversorgung", level: 4 },
    { type: "paragraph", text: "Der Motor erhält möglicherweise keinen Kraftstoff. Ursachen können ein leerer Tank, eine defekte Kraftstoffpumpe oder - falls vorhanden - ein stark verstopfter Kraftstofffilter sein. Bei manchen Fahrzeugen hört man beim Einschalten der Zündung kurz die Kraftstoffpumpe anlaufen." },
    { type: "subheading", text: "Kein Zündfunke: Zündkerzen oder Zündspule defekt", level: 4 },
    { type: "paragraph", text: "Wenn Kraftstoff ankommt, der Motor aber nicht zündet, muss bei Ottomotoren auch die Zündung geprüft werden. Fehlerspeichereinträge können Hinweise auf betroffene Bauteile geben." },
    { type: "subheading", text: "Wegfahrsperre blockiert den Start", level: 4 },
    { type: "paragraph", text: "Die Wegfahrsperre kann verhindern, dass der Motor läuft, obwohl der Anlasser dreht. Achte auf eine entsprechende Warnleuchte. Ein erster Test ist, den richtigen Schlüssel zu verwenden oder den Ersatzschlüssel auszuprobieren." },
    { type: "subheading", text: "Motor mit Kraftstoff überflutet (Benziner)", level: 4 },
    { type: "paragraph", text: "Nach vielen erfolglosen Startversuchen kann überschüssiger Kraftstoff die Zündkerzen benetzen. Je nach Fahrzeug kann eine Wartezeit helfen. Manche Hersteller beschreiben einen besonderen Startvorgang mit durchgetretenem Gaspedal; befolge dafür ausschließlich die Betriebsanleitung oder lass die Zündkerzen prüfen." },
    { type: "subheading", text: "Motor springt an und geht sofort wieder aus" },
    { type: "subheading", text: "Problem an Drosselklappe oder Leerlaufregelung", level: 4 },
    { type: "paragraph", text: "Wenn der Motor den Leerlauf nicht halten kann, stirbt er kurz nach dem Start ab. Mögliche Ursachen sind eine verschmutzte Drosselklappe, ein Defekt der Leerlaufregelung oder Falschluft." },
    { type: "subheading", text: "Wegfahrsperre unterbricht die Kraftstoffzufuhr", level: 4 },
    { type: "paragraph", text: "Manche Systeme erlauben kurzzeitig den Motorstart und schalten dann die Kraftstoffzufuhr ab, wenn der Schlüssel nicht erkannt wird. Der Motor läuft ein bis zwei Sekunden und geht dann aus." },
    { type: "subheading", text: "Kraftstoffdruck fällt nach dem Start ab", level: 4 },
    { type: "paragraph", text: "Eine schwache Kraftstoffpumpe oder ein undichter Druckregler kann dazu führen, dass der Motor mit dem vorhandenen Restdruck startet und anschließend abstirbt." },
    { type: "heading", text: "Welche Informationen aus der Wartungshistorie helfen?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Letzter Batteriewechsel:** Eine Batterie, die älter als drei bis fünf Jahre ist, kann die Ursache sein.",
        "**Zündkerzenwechsel:** Stark verschlissene Zündkerzen können Startprobleme verursachen.",
        "**Frühere Startprobleme:** Welche Symptome traten auf, und was wurde damals repariert?",
        "**Jüngere Elektroarbeiten:** Wurde kürzlich die Batterie abgeklemmt oder Elektrik repariert?",
        "**Ölwechselhistorie:** Schwere Vernachlässigung der Ölwartung kann zu Motorschäden beitragen.",
      ],
    },
    { type: "heading", text: "Batterie- und Startreparaturen dokumentieren" },
    { type: "paragraph", text: "Mit CarCare Diary kannst du Batteriewechsel, Zündkerzenservice und Vorfälle mit Startproblemen samt Datum und Notizen festhalten. Gerade das Alter der Batterie ist bei späteren Startschwierigkeiten eine wertvolle Information." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-springt-nicht-an-ursachen",
  cta: {
    kind: "symptom",
    headline: "Batterie- und Startreparaturen festhalten",
    endHeadline: "Jede Reparatur nachvollziehbar dokumentieren",
    image: "log",
    subtitle: "Speichere Reparaturen, Ersatzteile, Kilometerstände und Notizen an einem Ort - damit du beim nächsten Werkstattbesuch alles parat hast.",
    endSubtitle: "Erfasse Services, Kilometerstände und die Fahrzeughistorie auf deinem Smartphone.",
    imageAlt: "CarCare Diary: Fahrzeugservice-Eintrag hinzufügen",
  },
  seo: {
    title: "Auto springt nicht an? Ursachen und erste Checks | CarCare Diary",
    description: "Dein Auto springt nicht an? Erfahre, was Klicken, fehlende Elektrik, drehender Anlasser oder ein sofort absterbender Motor bedeuten können.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-wont-my-car-start" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-wont-my-car-start" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whyWontMyCarStartDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
