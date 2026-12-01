import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/kuehlmittelverlust-auto-ursachen";

const faqs = [
  {
    question: "Welche Farbe hat Kühlmittel und wie erkenne ich ein Leck?",
    answer: "Kühlmittel gibt es je nach Formulierung beispielsweise in Grün, Orange, Rosa, Blau, Gelb und Violett. Es riecht oft süßlich. Farbige, süßlich riechende Flüssigkeit im Bereich von Kühler oder Motor kann Kühlmittel sein. **Klares, geruchloses Kondenswasser der Klimaanlage** ist dagegen bei warmem Wetter normal und sollte nicht verwechselt werden.",
  },
  {
    question: "Kann ich mit Kühlmittelverlust weiterfahren?",
    answer: "Ein minimaler Verlust ohne messbare Standänderung lässt sich gegebenenfalls kurzfristig beobachten, sollte aber geklärt werden. Fällt der Stand spürbar, muss die Ursache vor einer möglichen Überhitzung behoben werden. Bei Temperaturwarnung oder Anzeige im roten Bereich so bald wie sicher möglich anhalten und den Motor abstellen. Weiterfahrt kann Zylinderkopfdichtung und Motor schwer beschädigen.",
  },
  {
    question: "Darf ich Kühlmittel selbst nachfüllen?",
    answer: "Am kalten Motor kann der Ausgleichsbehälter mit dem vom Hersteller vorgeschriebenen Kühlmittel ergänzt werden. **Nie bei warmem oder heißem Motor den Kühler- oder Behälterdeckel öffnen:** Unter Druck können heißes Kühlmittel und Dampf herausschießen. Unterschiedliche Kühlmitteltypen nicht ohne Freigabe mischen; die Spezifikation steht im Handbuch.",
  },
  {
    question: "Woher kommt der süßliche Geruch von Kühlmittel?",
    answer: "Viele Kühlmittel enthalten Ethylenglykol, das beim Austritt oft süßlich riecht. Gelangt Kühlmittel durch einen inneren Defekt in den Brennraum, können anhaltender weißer Rauch und süßlicher Abgasgeruch auftreten. Der Geruch allein ist aber keine sichere Diagnose.",
  },
  {
    question: "Wie erkenne ich einen zu niedrigen Kühlmittelstand?",
    answer: "Der meist durchscheinende Ausgleichsbehälter hat MIN- und MAX-Markierungen. Bei kaltem Motor sollte sich der Stand im vorgesehenen Bereich befinden. Sinkt er regelmäßig und musst du häufig nachfüllen, sollte das Kühlsystem auf Undichtigkeiten geprüft werden.",
  },
  {
    question: "Wie dokumentiere ich Kühlmittelwechsel und Lecks?",
    answer: "Notiere für jeden Wechsel Datum, Kilometerstand und verwendeten Kühlmitteltyp. Ergänze Nachfüllvorgänge, den beobachteten Standverlust, Überhitzungen und durchgeführte Reparaturen. In CarCare Diary kannst du diese Informationen in Wartungseinträgen mit Notizen hinterlegen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Kühlmittelverlust",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum verliert mein Auto Kühlmittel?",
    lede: "Eine Pfütze unter dem Auto, ein sinkender Kühlmittelstand oder ein süßlicher Geruch können auf eine Undichtigkeit im Kühlsystem hinweisen. Manche Ursachen sind einfach zu beheben, andere können zu Überhitzung und schweren Motorschäden führen. **Ignoriere einen niedrigen Kühlmittelstand oder eine Temperaturwarnung nicht.**",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dieser Artikel erläutert mögliche Ursachen und ersetzt keine Diagnose. Steigt die Motortemperatur oder erscheint eine Temperaturwarnung, halte sicher an und lass das Fahrzeug prüfen, bevor du weiterfährst. Den Deckel eines heißen Kühlsystems niemals öffnen.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "Häufige Ursachen sind **Kühler, Kühlmittelschläuche, Wasserpumpe, Thermostatgehäuse, Ausgleichsbehälter, Kühlerdeckel oder Wärmetauscher der Heizung**. Bei einer defekten Zylinderkopfdichtung kann Kühlmittel intern verloren gehen, ohne dass außen eine Pfütze entsteht. Je nach Zusammensetzung ist Kühlmittel beispielsweise grün, orange, rosa, blau oder gelb und riecht häufig süßlich.",
  },
  blocks: [
    { type: "heading", text: "Wo Kühlmittel austreten kann" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Kühler:** Risse, Korrosion, beschädigte Kunststoff-Seitenkästen oder Anschlüsse können vorne am Fahrzeug Tropfen verursachen. Manchmal bleiben nur eingetrocknete Kühlmittelspuren zurück.",
        "**Kühlmittelschläuche:** Obere und untere Kühlerschläuche sowie kleinere Leitungen altern, werden spröde, quellen auf oder werden an Schlauchschellen undicht. Feuchte Stellen und kristalline Rückstände an den Enden sind typische Hinweise; nur bei kaltem Motor kontrollieren.",
        "**Wasserpumpe:** Eine verschlissene Wellendichtung kann am Ablaufloch oder im Bereich der Pumpenwelle tropfen. Fällt zusätzlich die Umwälzung aus, überhitzt der Motor.",
        "**Thermostatgehäuse:** Die Dichtung oder das Gehäuse selbst kann altern und undicht werden, besonders bei Kunststoffgehäusen. Typische Spuren finden sich an der Verbindung zum Motorblock.",
        "**Ausgleichsbehälter:** Der Kunststofftank kann reißen oder an Anschlüssen undicht werden. Unter Druck tritt dann möglicherweise Kühlmittel aus, ohne dauerhaft eine Pfütze zu bilden.",
        "**Kühler- oder Ausgleichsbehälterdeckel:** Hält der Deckel den vorgesehenen Druck nicht mehr, kann Kühlmittel zu früh kochen oder über den Überlauf entweichen.",
        "**Heizungswärmetauscher:** Eine Undichtigkeit im Innenraum kann sich durch süßlichen Geruch, beschlagene Scheiben oder feuchten Teppich im Beifahrerfußraum zeigen. Die Reparatur kann wegen des Einbauorts aufwendig sein.",
        "**Zylinderkopfdichtung (interner Verlust):** Kühlmittel kann in den Brennraum gelangen. Hinweise sind anhaltender weißer Auspuffrauch, sinkender Stand ohne äußeres Leck, milchiges Öl und Überhitzung. Das erfordert fachliche Diagnose.",
      ],
    },
    { type: "heading", text: "Warnzeichen, die du nicht ignorieren solltest" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Temperaturanzeige steigt in den roten Bereich oder eine Temperaturwarnleuchte leuchtet.",
        "Kühlmittelstand sinkt wiederholt, auch wenn keine Pfütze erkennbar ist.",
        "Süßlicher Geruch aus dem Motorraum oder Auspuff.",
        "Anhaltender weißer Abgasrauch als mögliches Zeichen eines inneren Verlusts.",
        "Milchiges oder schaumiges Öl am Peilstab als möglicher Hinweis auf Vermischung.",
        "Dampf unter der Motorhaube.",
      ],
    },
    { type: "paragraph", text: "Bei Überhitzung nicht weiterfahren. Kühlmittel kann heiß und unter Druck stehen; schwere Verbrühungen sind möglich. Ausgetretenes Kühlmittel ist außerdem für Menschen und Tiere gesundheitsschädlich." },
    { type: "heading", text: "Was du zuerst prüfen kannst" },
    { type: "paragraph", text: "**Nur bei vollständig abgekühltem Motor:**" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Stand im Kühlmittel-Ausgleichsbehälter zwischen MIN und MAX kontrollieren.",
        "Unter dem Fahrzeug nach einer Pfütze sehen, Farbe und Geruch beachten; nichts abschmecken oder unnötig berühren.",
        "Schläuche, Verbindungen und Kühler aus sicherer Entfernung auf Feuchtigkeit oder eingetrocknete Spuren prüfen.",
        "Rückblickend prüfen, ob der Motor heißer lief als üblich.",
        "Öl am Peilstab auf auffällig milchiges oder schaumiges Aussehen kontrollieren.",
      ],
    },
    { type: "paragraph", text: "Lässt sich die Ursache nicht erkennen, sinkt der Stand weiter oder treten Warnzeichen auf, ist eine Werkstattprüfung erforderlich." },
    { type: "heading", text: "Was die Wartungshistorie verraten kann" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Wann das Kühlmittel zuletzt gewechselt wurde; stark gealtertes Kühlmittel kann Korrosion begünstigen.",
        "Ob das Fahrzeug schon einmal überhitzt ist, was Dichtungen und Schläuche belasten kann.",
        "Ob häufig nachgefüllt wurde, ohne eine Undichtigkeit zu reparieren.",
        "Ob Wasserpumpe, Thermostatgehäuse oder Schläuche bereits ersetzt wurden.",
      ],
    },
    { type: "heading", text: "Wartung und Kühlmittelverlust dokumentieren" },
    { type: "paragraph", text: "In CarCare Diary kannst du Kühlmittelwechsel mit Datum, Kilometerstand, Art des Kühlmittels und Notizen festhalten. Notiere auch Nachfüllmengen, beobachtete Lecks, Überhitzungen und Reparaturen. Diese Vorgeschichte kann einer Werkstatt helfen, einen wiederkehrenden Fehler zu finden." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "kuehlmittelverlust-auto-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Kühlmittelverlust am Auto: Ursachen & Warnzeichen | CarCare Diary",
    description: "Kühlmittel läuft aus oder der Kühlwasserstand sinkt? Erfahre, welche Bauteile undicht sein können und wann du nicht weiterfahren solltest.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-leaking-coolant" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-leaking-coolant" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsMyCarLeakingCoolantDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
