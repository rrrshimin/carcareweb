import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/weisser-rauch-auspuff-ursachen";

const faqs = [
  {
    question: "Ist weißer Rauch aus dem Auspuff immer gefährlich?",
    answer: "Nein. Dünner weißer Dampf bei kaltem Wetter ist oft nur verdampfendes Kondenswasser und verschwindet meist kurz nach dem Erwärmen. Dichter Rauch, der bei warmem Motor anhält, zusammen mit süßlichem Geruch, Kühlmittelverlust oder Überhitzung auftritt, sollte dagegen geprüft werden.",
  },
  {
    question: "Was verursacht dauerhaft dichten weißen Rauch?",
    answer: "Eine mögliche Ursache ist Kühlmittel, das in den Brennraum gelangt und mitverbrannt wird. Dafür kommen eine defekte Zylinderkopfdichtung, ein Riss im Zylinderkopf und seltener im Motorblock infrage. Eine Werkstatt muss abklären, ob tatsächlich ein interner Kühlmittelverlust vorliegt.",
  },
  {
    question: "Was macht die Zylinderkopfdichtung und warum geht sie kaputt?",
    answer: "Sie dichtet die Verbindung zwischen Zylinderkopf und Motorblock ab und hält Verbrennungsgase, Kühlmittel und Motoröl voneinander getrennt. Überhitzung, Alterung oder Materialfehler können sie beschädigen. Dann sind beispielsweise Kühlmittel im Brennraum, Ölverunreinigung oder Abgase im Kühlsystem möglich.",
  },
  {
    question: "Warum riecht weißer Auspuffrauch manchmal süßlich?",
    answer: "Kühlmittel kann bei Verbrennung einen auffällig süßlichen Geruch erzeugen. Weißer Rauch mit diesem Geruch kann darauf hindeuten, dass Kühlmittel in die Verbrennung gelangt, beispielsweise durch eine defekte Zylinderkopfdichtung oder einen beschädigten Zylinderkopf.",
  },
  {
    question: "Darf ich mit weißem Rauch aus dem Auspuff weiterfahren?",
    answer: "Dünner Dampf kurz nach einem Kaltstart ist meist normal. Bei dichtem anhaltendem Rauch, Überhitzung oder sinkendem Kühlmittelstand solltest du sicher anhalten und das Fahrzeug prüfen lassen. Weiterfahrt mit internem Kühlmittelverlust kann schwere, dauerhafte Motorschäden verursachen.",
  },
  {
    question: "Wie dokumentiere ich die Wartung des Kühlsystems?",
    answer: "Halte Kühlmittelwechsel, Nachfüllungen, Überhitzungen und Reparaturen mit Datum und Kilometerstand fest. Notiere auch die verwendete Kühlmittelspezifikation. Eine Werkstatt kann damit frühere Belastungen des Motors nachvollziehen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Weißer Auspuffrauch",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum kommt weißer Rauch aus meinem Auspuff?",
    lede: "Ein dünner weißer Dampf an kalten Morgen ist meist **Kondenswasser, das beim Erwärmen der Abgasanlage verdampft**. Dichter weißer Rauch, der auch bei warmem Motor anhält, süßlich riecht oder zusammen mit Kühlmittelverlust und Überhitzung auftritt, kann dagegen auf einen ernsten Defekt hinweisen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dieser Artikel stellt keine Diagnose. Bei starker Rauchentwicklung, Überhitzung oder deutlich sinkendem Kühlmittelstand sicher anhalten und nicht weiterfahren.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "**Kurzer, dünner Dampf beim Kaltstart** ist normalerweise unbedenklich. **Dauerhafter, dichter weißer Rauch bei warmem Motor**, insbesondere zusammen mit süßlichem Geruch, Kühlmittelverlust oder Überhitzung, kann auf Kühlmittel im Brennraum hinweisen. Das sollte umgehend fachlich geprüft werden.",
  },
  blocks: [
    { type: "heading", text: "Normaler Dampf oder bedenklicher Rauch?" },
    { type: "subheading", text: "Meist normal: Kondenswasser beim Kaltstart" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Dünner, leichter weißer Dampf bei kühler Witterung.",
        "Verschwindet typischerweise, wenn sich die Abgasanlage erwärmt hat.",
        "Kein auffälliger süßlicher Geruch.",
        "Kühlmittelstand bleibt stabil.",
        "Keine Überhitzung.",
      ],
    },
    { type: "subheading", text: "Warnzeichen: anhaltender weißer Rauch" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Dichter Rauch bleibt auch bei warmem Motor bestehen.",
        "Süßlicher oder sirupartiger Geruch aus dem Auspuff.",
        "Kühlmittelstand sinkt ohne sichtbares äußeres Leck.",
        "Temperaturwarnung oder Motorüberhitzung.",
        "Milchige oder schaumige Rückstände am Ölpeilstab oder Öleinfülldeckel.",
      ],
    },
    { type: "heading", text: "Häufige Ursachen für anhaltenden weißen Rauch" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Defekte Zylinderkopfdichtung:** Sie dichtet Zylinderkopf und Motorblock gegeneinander ab. Bei einem Defekt kann Kühlmittel in den Brennraum gelangen und als dichter weißer Rauch austreten, oft mit süßlichem Geruch. Überhitzung ist eine häufige Ursache für Schäden an der Dichtung. Das muss professionell diagnostiziert werden.",
        "**Riss im Zylinderkopf:** Ein Riss kann ebenfalls Kühlmittel in den Brennraum leiten. Die Symptome ähneln denen einer beschädigten Kopfdichtung. Nur eine Werkstatt kann den Fehler sicher eingrenzen.",
        "**Innerer Kühlmittelverlust ohne äußere Pfütze:** Sinkt der Stand und außen ist keine Undichtigkeit zu finden, kann ein interner Verlust vorliegen. Anhaltender weißer Rauch ist ein wichtiges mögliches Zeichen.",
        "**Dieselmotoren beim Kaltstart:** Vor allem ältere Diesel können kurzzeitig mehr weißlich-grauen Rauch produzieren. Fehlerhafte Glühkerzen können das verstärken. Hält weißer oder bläulich-weißer Rauch bei warmem Dieselmotor an, sollte er untersucht werden.",
      ],
    },
    { type: "heading", text: "Wann du anhalten solltest" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Temperaturwarnleuchte leuchtet oder die Anzeige steht im roten Bereich.",
        "Der Rauch ist bei warmem Motor dicht und dauerhaft.",
        "Kühlmittelstand ist deutlich gesunken.",
        "Der Ölpeilstab zeigt milchiges oder schaumiges Öl, das auf Verunreinigung hindeuten kann.",
      ],
    },
    { type: "paragraph", text: "Bei diesen Zeichen kann Weiterfahren schwere Schäden an Zylinderkopf, Dichtung oder Motor verursachen." },
    { type: "heading", text: "Was du zuerst prüfen kannst" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Kühlmittelstand **nur bei kaltem Motor** am Ausgleichsbehälter kontrollieren.",
        "Ölpeilstab auf ungewöhnlich milchige oder schaumige Rückstände ansehen.",
        "Unter dem Öleinfülldeckel auf weißliche Rückstände achten; allein sind diese jedoch keine eindeutige Diagnose.",
        "Beobachten, ob der Dampf nach dem Warmlaufen verschwindet oder bestehen bleibt.",
        "Notieren, ob der Abgasgeruch süßlich ist.",
      ],
    },
    { type: "paragraph", text: "Den Deckel des warmen Kühlsystems nicht öffnen. Bei deutlichen Warnzeichen keine weiteren Probefahrten machen." },
    { type: "heading", text: "Welche früheren Wartungen helfen?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Gab es schon einmal eine Überhitzung? Das ist ein wichtiger Hinweis bei möglichen Zylinderkopfdichtungsschäden.",
        "Wann wurde Kühlmittel zuletzt gewechselt und welcher Typ verwendet?",
        "Wurde häufig nachgefüllt, ohne die Ursache eines Verlusts zu finden?",
        "Wurden Wasserpumpe, Thermostat, Kühler oder andere Kühlsystemteile repariert?",
      ],
    },
    { type: "heading", text: "Kühlsystemhistorie dokumentieren" },
    { type: "paragraph", text: "Mit CarCare Diary kannst du Kühlmittelwechsel, Nachfüllvorgänge, Überhitzungen und Reparaturen mit Datum, Kilometerstand und Notizen festhalten. Bei Verdacht auf eine defekte Zylinderkopfdichtung ist besonders wichtig, ob der Motor zuvor überhitzt war." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "weisser-rauch-auspuff-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Weißer Rauch aus dem Auspuff: Ursachen | CarCare Diary",
    description: "Weißer Auspuffrauch beim Kaltstart oder dauerhaft? So unterscheidest du Kondensdampf von möglichen Kühlmittel- und Motorschäden.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-there-white-smoke-from-exhaust" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-there-white-smoke-from-exhaust" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsThereWhiteSmokeFromExhaustDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
