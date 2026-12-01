import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/benzingeruch-im-auto-ursachen";

const faqs = [
  {
    question: "Ist Benzingeruch im Auto gefährlich?",
    answer: "Er kann gefährlich sein. Kraftstoffdämpfe sind entzündlich und können sich an heißen Teilen oder Zündquellen entzünden. Ein starker, anhaltender Geruch, vor allem im Innenraum, sollte als Sicherheitsproblem behandelt werden. Motor ausschalten, Funken, offene Flammen und Rauchen vermeiden und das Fahrzeug vor der Weiterfahrt fachgerecht prüfen lassen.",
  },
  {
    question: "Ist Benzingeruch direkt nach dem Tanken normal?",
    answer: "Ein kurzer schwacher Geruch unmittelbar nach dem Tanken kommt vor, etwa wenn etwas Kraftstoff auf die Karosserie oder an die Hände gelangt ist. Er sollte schnell abklingen. Ist der Geruch stark oder bleibt er nach kurzer Zeit bestehen, sollte der Tankdeckel beziehungsweise das Kraftstoffsystem auf Dampf- oder Flüssigkeitslecks geprüft werden.",
  },
  {
    question: "Kann ein loser Tankdeckel Benzingeruch verursachen?",
    answer: "Ja. Ein loser, beschädigter oder fehlender Tankdeckel kann Kraftstoffdämpfe aus dem Tank austreten lassen. Der Geruch ist nach dem Tanken oft besonders deutlich. Den Deckel richtig zu schließen beziehungsweise zu ersetzen ist eine einfache erste Prüfung. Bei einem undichten Tankdeckel kann auch eine EVAP-Störung mit Motorkontrollleuchte auftreten.",
  },
  {
    question: "Warum riecht mein Auto nach einer Fahrt nach Benzin?",
    answer: "Mögliche Quellen sind undichte Einspritzdüsen oder Dichtungen, die auch nach Abstellen des heißen Motors Kraftstoff austreten lassen, undichte Leitungen oder Anschlüsse, Probleme mit der Tankentlüftung oder unverbrannter Kraftstoff im Abgas. Jeder **anhaltende** Geruch nach der Fahrt sollte untersucht werden.",
  },
  {
    question: "Kann ein Kraftstoffleck unsichtbar sein?",
    answer: "Ja. Sehr kleine Lecks an Dichtungen, Leitungsanschlüssen oder am EVAP-System müssen keine Pfütze hinterlassen. Schon Dämpfe oder winzige Tropfmengen können riechbar sein, bevor ein sichtbarer Austritt festgestellt wird. Deshalb Kraftstoffgeruch nicht als harmlos abtun, nur weil unter dem Auto nichts zu sehen ist.",
  },
  {
    question: "Wie dokumentiere ich Reparaturen am Kraftstoffsystem?",
    answer: "Trage nach der Diagnose Datum, Kilometerstand, festgestellte Ursache und die ersetzten oder reparierten Teile ein. In CarCare Diary kannst du Symptome und Fehlercodes als Notizen zum Wartungseintrag ergänzen. So bleibt die Fahrzeughistorie nachvollziehbar.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Benzingeruch im Auto",
  hero: {
    category: "Fehlersuche",
    readTime: "4 Min. Lesezeit",
    title: "Warum riecht mein Auto nach Benzin?",
    lede: "Benzin- beziehungsweise Kraftstoffgeruch aus dem Auto sollte ernst genommen werden. Ein kurzer, schwacher Geruch direkt nach dem Tanken oder beim Kaltstart kann manchmal vorkommen. Ein **anhaltender oder starker Geruch, insbesondere im Innenraum, ist dagegen ein Sicherheitsproblem**. Kraftstoffdämpfe sind entzündlich, und ein größeres Leck kann einen Brand verursachen. Im Zweifel nicht weiterfahren und das Fahrzeug untersuchen lassen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Mögliche Ursachen sind **ein loser oder defekter Tankdeckel, undichte Einspritzdüsen, undichte Kraftstoffleitungen, eine Störung des Tankentlüftungssystems (EVAP) oder verschütteter Kraftstoff**. Bei starkem Geruch oder Kraftstoffgeruch im Innenraum sofort an die Sicherheit denken und eine fachliche Prüfung veranlassen.",
  },
  blocks: [
    { type: "heading", text: "Wann du sofort anhalten und Hilfe holen solltest" },
    { type: "paragraph", text: "**Nicht weiterfahren und das Fahrzeug prüfen lassen, wenn:**" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Der Geruch stark oder dauerhaft ist und nicht nur direkt nach dem Tanken auftritt.",
        "Du Benzin oder Kraftstoff **im Fahrzeuginnenraum** riechst.",
        "Unter dem Auto eine sichtbare feuchte Stelle oder Kraftstoffpfütze zu sehen ist.",
        "Gleichzeitig eine Warnleuchte erscheint.",
      ],
    },
    { type: "paragraph", text: "Stelle den Motor ab. Vermeide Funken, offenes Feuer und Rauchen in Fahrzeugnähe. Bei Verdacht auf ein Kraftstoffleck das Auto nicht erneut starten, sondern fachliche Hilfe organisieren." },
    { type: "primaryCta" },
    { type: "heading", text: "Häufige Ursachen für Benzingeruch" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Loser, beschädigter oder fehlender Tankdeckel:** Aus einem nicht dicht verschlossenen Tankstutzen können Dämpfe austreten, besonders kurz nach dem Tanken. Das ist eine einfache erste Sichtprüfung. Ein undichter Deckel kann auch einen EVAP-Fehlercode und die Motorkontrollleuchte auslösen.",
        "**Beim Tanken verschütteter Kraftstoff:** Kleine Mengen Benzin an der Karosserie oder an den Händen verursachen einen zeitlich begrenzten Geruch. Verschwindet er rasch und kehrt nicht zurück, kann verschütteter Kraftstoff die Ursache gewesen sein.",
        "**Undichte Einspritzdüse oder Dichtung:** Ein beschädigter Düsenkörper oder eine undichte Dichtung kann Kraftstoff in den Motorraum austreten lassen, möglicherweise auch nach dem Abstellen, wenn das Kraftstoffsystem noch unter Druck steht. Daraus kann ein anhaltender Geruch entstehen.",
        "**Undichte Kraftstoffleitung oder Verbindung:** Risse, Korrosion oder lose Anschlüsse können Flüssigkeit oder Dämpfe austreten lassen. **Jedes sichtbare Kraftstoffleck erfordert sofortige fachliche Prüfung.**",
        "**Fehler im Tankentlüftungssystem (EVAP):** Das System fängt Kraftstoffdämpfe aus dem Tank auf. Ein defekter Aktivkohlebehälter, ein Magnetventil oder ein Schlauch kann Dämpfe entweichen lassen. Häufig wird dazu ein EVAP-Fehlercode im Fehlerspeicher abgelegt.",
        "**Zu fettes Gemisch oder Kraftstoffgeruch aus dem Auspuff:** Wird zu viel Kraftstoff eingespritzt, können unverbrannte Bestandteile im Abgas riechbar sein. Ursachen können Lambdasonde, Luftmassenmesser, Kraftstoffdruckregler oder Einspritzdüsen sein. Oft treten Motorkontrollleuchte oder schwarzer Abgasrauch hinzu.",
      ],
    },
    { type: "heading", text: "Was zuerst prüfen?" },
    { type: "paragraph", text: "Nur bei schwachem, vorübergehendem Geruch und ohne Hinweise auf ein Leck:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Prüfen, ob der Tankdeckel richtig sitzt und schließt.",
        "Aus sicherer Entfernung auf sichtbare feuchte Stellen unter dem Auto oder im Motorbereich achten.",
        "Festhalten, wann der Geruch besonders stark ist: unmittelbar nach dem Tanken, nach der Fahrt oder bei warmem Motor.",
        "Auf eine Motorkontrollleuchte achten; EVAP-Fehlercodes können auf Dampfverluste hinweisen.",
        "**Riecht es im Innenraum oder ist ein Leck erkennbar, nicht weiterfahren.**",
      ],
    },
    { type: "heading", text: "Was die Wartungshistorie verraten kann" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Frühere Arbeiten am Kraftstoffsystem oder an Einspritzdüsen",
        "Letzter Kraftstofffilterwechsel, sofern bei diesem Fahrzeug vorgesehen",
        "Frühere oder aktuelle Motorkontrollleuchte",
        "Kürzliche Arbeiten an Kraftstoffleitungen oder am EVAP-System",
      ],
    },
    { type: "heading", text: "Reparaturen am Kraftstoffsystem dokumentieren" },
    { type: "paragraph", text: "CarCare Diary liest **keine OBD-Fehlercodes selbst** aus. Wenn eine Werkstatt den Fehler gefunden und behoben hat, kannst du jedoch den ausgelesenen Code, die Ursache, die ausgeführte Reparatur, das Datum und den Kilometerstand in einem Wartungseintrag festhalten. Das erleichtert die Einordnung, falls der Geruch zurückkehrt." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "benzingeruch-im-auto-ursachen",
  cta: {
    kind: "symptom",
    headline: "Reparaturen am Kraftstoffsystem dokumentieren",
    endHeadline: "Jede Reparatur nachvollziehbar erfassen",
    image: "log",
    subtitle: "Halte Diagnose, Reparatur und Kilometerstand an einem Ort fest.",
    endSubtitle: "Speichere Werkstattbefunde und Wartungseinträge für dein Auto.",
    imageAlt: "Reparatur am Kraftstoffsystem in CarCare Diary dokumentieren",
  },
  seo: {
    title: "Benzingeruch im Auto: Ursachen und Gefahr | CarCare Diary",
    description: "Auto riecht nach Benzin? Häufige Ursachen von Tankdeckel bis Kraftstoffleck und wann du sofort anhalten und eine Werkstatt kontaktieren solltest.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-smell-like-gas" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-smell-like-gas" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyDoesMyCarSmellLikeGasDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
