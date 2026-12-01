import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/motor-ueberhitzt-ursachen";

const faqs = [
  {
    question: "Was soll ich tun, wenn das Auto während der Fahrt überhitzt?",
    answer: "Klimaanlage ausschalten und möglichst rasch eine sichere Haltemöglichkeit suchen. Die Heizung kann auf dem Weg dorthin kurzzeitig Wärme abführen. Wenn die Warnung bleibt oder Dampf zu sehen ist, Motor ausschalten. Den Kühler- oder Ausgleichsbehälterdeckel nicht öffnen. Motor vollständig abkühlen lassen und bei Unsicherheit Pannenhilfe holen.",
  },
  {
    question: "Darf ich mit einem überhitzten Motor weiterfahren?",
    answer: "Nein. Schwere Überhitzung kann schon innerhalb kurzer Zeit die Zylinderkopfdichtung, den Zylinderkopf, Kolben oder andere Motorbauteile beschädigen. Bei Temperaturwarnung oder Dampf anhalten und nicht auf eine spontane Besserung hoffen.",
  },
  {
    question: "Warum darf ich den Kühlmittelbehälter bei heißem Motor nicht öffnen?",
    answer: "Im warmen Kühlsystem steht Kühlmittel unter Druck. Wird der Deckel geöffnet, können heißer Dampf und Flüssigkeit schlagartig austreten und schwere Verbrennungen verursachen. Erst nach vollständigem Abkühlen kontrollieren.",
  },
  {
    question: "Kann zu wenig Motoröl zur Überhitzung beitragen?",
    answer: "Ja. Die Kühlanlage ist für die Temperaturregelung verantwortlich, doch Motoröl transportiert ebenfalls Wärme von beweglichen Teilen ab. Ein sehr niedriger Ölstand oder stark verschlechtertes Öl kann hohe Temperaturen begünstigen. Bei einer Überhitzung deshalb auch den Ölstand prüfen, sobald das gefahrlos möglich ist.",
  },
  {
    question: "Wie verursacht ein defektes Thermostat Überhitzung?",
    answer: "Ein Thermostat regelt den Kühlmittelfluss zwischen Motor und Kühler. Klemmt es in geschlossener Stellung, wird der Kühler nicht ausreichend durchströmt und die Temperatur steigt. In offener Stellung führt ein Defekt eher dazu, dass der Motor zu kühl läuft.",
  },
  {
    question: "Wie dokumentiere ich die Wartung des Kühlsystems?",
    answer: "Für Kühlmittelwechsel Datum, Kilometerstand und Spezifikation notieren. Überhitzungsvorfälle, Diagnose, ersetzte Teile und Reparaturen ergänzen. In CarCare Diary kannst du solche Angaben in Serviceeinträgen festhalten und später einer Werkstatt zeigen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Motor überhitzt",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum überhitzt mein Auto?",
    lede: "Wenn die Temperaturanzeige in den roten Bereich steigt oder Dampf unter der Motorhaube auftritt, besteht die Gefahr schwerer Motorschäden. Mögliche Ursachen sind **Kühlmittelmangel, ein defektes Thermostat, Probleme mit Wasserpumpe oder Lüfter, ein verstopfter Kühler oder eine defekte Zylinderkopfdichtung**. Entscheidend ist zuerst, das Auto sicher abzustellen, statt die Ursache während der Fahrt zu suchen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "**Bei Temperaturwarnung oder Dampf sicher anhalten, Motor abstellen und nicht weiterfahren.** Unter Druck stehendes Kühlmittel kann schwere Verbrühungen verursachen. Den Deckel des Kühlers oder Ausgleichsbehälters nicht im heißen Zustand öffnen.",
  },
  blocks: [
    { type: "heading", text: "Wann du sofort anhalten musst" },
    { type: "paragraph", text: "Wenn Warnleuchte oder Temperaturanzeige eine Überhitzung signalisieren, suche so bald wie sicher möglich einen Halteplatz. Schalte die Klimaanlage aus. Solange du noch sicher anhalten kannst, kann die Innenraumheizung vorübergehend etwas Wärme abführen; sie ersetzt aber nicht das Anhalten. Bei Dampf oder anhaltender Warnung Motor ausschalten. Warte, bis er vollständig abgekühlt ist, bevor du überhaupt eine Sichtprüfung versuchst. Bei Unsicherheit Pannenhilfe rufen." },
    { type: "paragraph", text: "**Nicht versuchen, den Kühlerdeckel bei heißem Motor zu öffnen.** Dampf und kochendes Kühlmittel können schlagartig austreten." },
    { type: "heading", text: "Häufige Ursachen für Motorüberhitzung" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Zu wenig Kühlmittel oder Undichtigkeit:** Kühlmittel transportiert Motorwärme zum Kühler. Ein äußerer Verlust an Schlauch, Kühler oder Wasserpumpe oder ein interner Defekt verringert die Kühlleistung. Stand nur bei kaltem Motor prüfen.",
        "**Defektes Thermostat:** Bleibt es geschlossen, gelangt Kühlmittel nicht ausreichend zum Kühler und die Temperatur kann schnell steigen.",
        "**Schwache oder ausgefallene Wasserpumpe:** Verschlissene Lager, beschädigtes Flügelrad oder Dichtungsprobleme können die Umwälzung reduzieren. Mitunter treten Geräusche oder Kühlmittelverlust auf.",
        "**Verstopfter oder beschädigter Kühler:** Schmutz, Laub und Insekten außen, Ablagerungen innen oder verbogene Lamellen verringern Wärmeabfuhr und Luftstrom.",
        "**Lüfterproblem:** Ein defekter Elektrolüfter oder eine fehlerhafte Lüfterkupplung führt vor allem im Stau und bei niedriger Geschwindigkeit zu schlechter Kühlung.",
        "**Blockierte Kühlmittelschläuche:** Eingeknickte, innen zusammengefallene oder stark gealterte Schläuche können den Durchfluss behindern, auch wenn sie äußerlich unauffällig wirken.",
        "**Defekte Zylinderkopfdichtung:** Verbrennungsgase gelangen eventuell ins Kühlsystem, was Druck und Temperatur erhöht. Weißer Auspuffrauch, Kühlmittelverlust ohne Pfütze oder verunreinigtes Öl sind mögliche Hinweise. Das erfordert eine professionelle Diagnose.",
      ],
    },
    { type: "heading", text: "Was du nach dem Abkühlen sicher kontrollieren kannst" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Vollständig abkühlen lassen.** Mindestens 30 Minuten warten; je nach Fahrzeug und Überhitzung kann erheblich mehr Zeit nötig sein. Nur am wirklich kalten System prüfen.",
        "Kühlmittelstand im Ausgleichsbehälter kontrollieren, ohne einen noch warmen Deckel zu öffnen.",
        "Aus sicherer Entfernung nach sichtbaren Kühlmittelspuren unter dem Auto oder im Motorraum sehen.",
        "Motorölstand gemäß Handbuch prüfen; zu wenig Öl kann die Temperaturentwicklung zusätzlich beeinflussen.",
        "Schläuche, Kühler und Wasserpumpe auf Feuchtigkeit oder Spuren von austretendem Dampf kontrollieren.",
      ],
    },
    { type: "paragraph", text: "Wenn ein größeres Leck, Ölverunreinigung oder anhaltender weißer Abgasrauch auffällt oder sich die Ursache nicht sicher klären lässt, vor der Weiterfahrt eine Werkstatt hinzuziehen." },
    { type: "heading", text: "Warum frühere Wartungen wichtig sind" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Wann das Kühlmittel zuletzt erneuert wurde und ob Ablagerungen bekannt sind.",
        "Ob Wasserpumpe, Thermostat oder andere Teile des Kühlsystems schon ersetzt wurden.",
        "Frühere Überhitzungen und die damalige Diagnose.",
        "Ölwechselhistorie als Teil des allgemeinen Motorzustands.",
        "Kürzliche Reparaturen im Bereich des Kühlsystems.",
      ],
    },
    { type: "heading", text: "Kühlsystem-Reparaturen dokumentieren" },
    { type: "paragraph", text: "CarCare Diary kann Kühlmittelwechsel, Überhitzungsvorfälle und Reparaturen mit Datum, Kilometerstand und Notizen erfassen. So erhält die Werkstatt bei erneuten Problemen einen nachvollziehbaren Verlauf." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "motor-ueberhitzt-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Motor überhitzt: Ursachen & richtig reagieren | CarCare Diary",
    description: "Die Motortemperatur steigt oder Dampf kommt aus dem Motorraum? Erfahre, wann du anhalten musst und welche Kühlsystemfehler infrage kommen.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-overheating" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-overheating" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsMyCarOverheatingDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
