import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-achsvermessung-spureinstellung";

const faqs = [
  {
    question: "Wie oft sollte man eine Achsvermessung machen lassen?",
    answer: "Nicht zwingend nach einem festen Kilometerintervall. Die wichtigsten Anlässe sind Symptome, Fahrwerksarbeiten oder ein starker Stoß gegen Schlagloch oder Bordstein. Manche Werkstätten empfehlen zusätzlich eine jährliche Vorsorgekontrolle. Die konkrete Häufigkeit hängt vom Fahrzeug und der Nutzung ab.",
  },
  {
    question: "Was ist eine Achsvermessung überhaupt?",
    answer: "Dabei werden die Radstellungen, etwa **Spur, Sturz und je nach Fahrzeug Nachlauf**, gemessen und mit den Herstellervorgaben verglichen. Wo vorgesehen und möglich, korrigiert die Werkstatt die Werte. Nicht jede Achse oder jeder Winkel ist bei jedem Auto einstellbar.",
  },
  {
    question: "Kann eine falsche Spur Reifen schneller verschleißen lassen?",
    answer: "Ja. Weichen die Räder von der vorgesehenen Stellung ab, laufen sie nicht optimal auf der Straße ab. Das kann Sägezahnverschleiß oder einseitigen Abrieb verursachen. Frühe Kontrolle kann den teuren vorzeitigen Reifenersatz vermeiden.",
  },
  {
    question: "Sind Achsvermessung und Auswuchten dasselbe?",
    answer: "Nein. Beim **Auswuchten** gleicht man die Masseverteilung eines Rades aus, um Vibrationen zu reduzieren. Bei der **Achsvermessung** geht es um die Ausrichtung der Räder relativ zu Fahrzeug und Fahrwerk. Ein Fahrzeug kann beides benötigen.",
  },
  {
    question: "Muss ich nach einem Schlagloch oder Bordsteinkontakt die Spur prüfen lassen?",
    answer: "Ein leichter Kontakt führt nicht zwangsläufig zu einer Verstellung. Nach einem starken Aufprall, besonders wenn das Fahrzeug anschließend zieht, das Lenkrad schief steht oder neue Geräusche auftreten, ist eine zeitnahe Kontrolle sinnvoll.",
  },
  {
    question: "Wie kann ich Achsvermessungen dokumentieren?",
    answer: "Notiere Datum, Kilometerstand, Grund für die Prüfung und ob etwas eingestellt wurde. Du kannst auch Reifenabrieb und Messergebnisse festhalten. In CarCare Diary lässt sich der Service in der Fahrzeughistorie speichern.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Achsvermessung",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Wann sollte man eine Achsvermessung machen lassen?",
    lede: "Die **Achsgeometrie** sollte geprüft werden, wenn das Auto zur Seite zieht, das Lenkrad bei Geradeausfahrt schief steht oder Reifen ungewöhnlich abnutzen. Auch nach einem harten Schlaglochkontakt, Arbeiten an Fahrwerk oder Lenkung sowie beim Aufziehen neuer Reifen ist eine Kontrolle sinnvoll. Manche Fahrer lassen die Spur vorsorglich jährlich überprüfen. Falsche Einstellungen können den Reifenverschleiß beschleunigen und das Fahrverhalten verändern.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Lass eine Achsvermessung durchführen, **wenn Symptome auftreten**, nach einem stärkeren Aufprall auf Schlagloch oder Bordstein, nach Arbeiten an Fahrwerk und Lenkung oder beim Kauf neuer Reifen. Eine jährliche Prüfung ist eine freiwillige Vorsichtsmaßnahme, kein für jedes Auto vorgeschriebenes Intervall.",
  },
  blocks: [
    { type: "heading", text: "Wann ist eine Achsvermessung sinnvoll?" },
    { type: "subheading", text: "Sobald erste Symptome auftreten" },
    { type: "paragraph", text: "Spürbares Ziehen, ein schief stehendes Lenkrad oder einseitiger Reifenabrieb sind die wichtigsten Gründe für einen Check, unabhängig vom Kilometerstand. Zuerst den vorgeschriebenen Reifendruck prüfen, weil auch ungleicher Druck das Fahrverhalten beeinflussen kann." },
    { type: "subheading", text: "Nach einem starken Schlagloch- oder Bordsteinkontakt" },
    { type: "paragraph", text: "Ein harter Stoß kann Fahrwerksteile belasten oder die Geometrie verändern. Nicht jede kleine Unebenheit erfordert sofort eine Vermessung. Nach einem deutlich spürbaren Schlag, besonders mit neuen Symptomen, ist sie aber sinnvoll." },
    { type: "subheading", text: "Nach Reparaturen an Fahrwerk oder Lenkung" },
    { type: "paragraph", text: "Neue Federbeine, Querlenker, Spurstangen, Teile der Lenkung oder bestimmte Radlagerarbeiten können die Achseinstellung beeinflussen. Häufig gehört eine Vermessung zum fachgerechten Abschluss der Reparatur." },
    { type: "subheading", text: "Beim Montieren neuer Reifen" },
    { type: "paragraph", text: "Neue Reifen sollen gleichmäßig ablaufen. Ist die Achsgeometrie bereits verstellt, können sie früh ungleichmäßig verschleißen. Deshalb bietet sich der Reifenwechsel als Kontrollzeitpunkt an." },
    { type: "subheading", text: "Einmal im Jahr als Vorsichtsmaßnahme" },
    { type: "paragraph", text: "Einige Werkstätten empfehlen auch ohne spürbare Probleme eine jährliche Kontrolle, weil sich kleine Abweichungen im Betrieb unbemerkt entwickeln können. Das ist optional und ersetzt keine Kontrolle bei konkreten Symptomen." },
    { type: "heading", text: "Typische Anzeichen einer verstellten Achsgeometrie" },
    { type: "subheading", text: "Das Fahrzeug zieht auf gerader Strecke zur Seite" },
    { type: "paragraph", text: "Auf einer möglichst ebenen, geraden Straße sollte das Auto ohne ständiges Gegenlenken geradeaus laufen. Zieht es deutlich nach links oder rechts, können falsche Achswerte, **unterschiedlicher Reifendruck** oder andere Fahrwerksprobleme die Ursache sein." },
    { type: "subheading", text: "Das Lenkrad steht bei Geradeausfahrt schief" },
    { type: "paragraph", text: "Ist das Lenkrad sichtbar nicht mittig, obwohl das Fahrzeug gerade fährt, kann die Spur außerhalb der Vorgaben liegen." },
    { type: "subheading", text: "Ungewöhnlicher oder ungleichmäßiger Reifenverschleiß" },
    { type: "paragraph", text: "Verstellte Spurwerte können ein sägezahnartiges Abriebbild verursachen. Abweichender Sturz kann zu stärkerem Verschleiß an der Innen- oder Außenkante führen. Auch falscher Luftdruck und defekte Fahrwerksteile sind mögliche Ursachen." },
    { type: "subheading", text: "Schwammiges Fahrverhalten oder ständige Lenkkorrekturen" },
    { type: "paragraph", text: "Wenn das Fahrzeug auf gerader Strecke immer wieder korrigiert werden muss oder sich in Kurven instabil anfühlt, sollten Achsgeometrie, Fahrwerk und Lenkung geprüft werden." },
    { type: "subheading", text: "Vibrationen am Lenkrad" },
    { type: "paragraph", text: "Vibrationen entstehen **häufiger durch Unwucht der Räder** als durch eine falsche Spur. Bleiben sie nach dem Auswuchten bestehen, lohnt es sich, auch Fahrwerk und Achseinstellung untersuchen zu lassen." },
    { type: "heading", text: "Was passiert bei dauerhaft falscher Spur?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Reifen nutzen sich schneller und ungleichmäßig ab und müssen möglicherweise früh ersetzt werden.",
        "Erhöhter Rollwiderstand kann den Verbrauch steigern.",
        "Ständiges Gegenlenken führt zu unnötiger Ermüdung.",
        "Dauerhafte Fehlbelastung kann den Verschleiß einzelner Fahrwerksteile erhöhen.",
      ],
    },
    { type: "paragraph", text: "Eine Vermessung sollte nicht nur die Reifen schonen, sondern auch sicherstellen, dass das Fahrzeug den vorgesehenen Fahreigenschaften entspricht." },
    { type: "heading", text: "Achsvermessung im Wartungsprotokoll dokumentieren" },
    { type: "paragraph", text: "Halte nach einer Kontrolle fest:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand",
        "Ob die Werte korrigiert wurden oder innerhalb der Herstellertoleranz lagen",
        "Anlass der Prüfung: Reifenverschleiß, Schlagloch, Reparatur oder neue Reifen",
        "Beobachtetes Abriebbild und gegebenenfalls das Messprotokoll",
      ],
    },
    { type: "paragraph", text: "CarCare Diary erlaubt dir, solche Arbeiten und Kontrollen als Wartungseinträge mit Notizen zu speichern." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-achsvermessung-spureinstellung",
  cta: {
    kind: "interval",
    headline: "Achsvermessungen übersichtlich dokumentieren",
    endHeadline: "Behalte deine Achseinstellungen im Blick",
    image: "log",
    subtitle: "Speichere Prüfungen, Einstellungen und Werkstattnotizen in deiner Fahrzeughistorie.",
    endSubtitle: "Dokumentiere jeden Check mit Datum und Kilometerstand.",
    imageAlt: "CarCare Diary: Achsvermessung als Serviceeintrag",
  },
  seo: {
    title: "Achsvermessung: Wann Spur einstellen lassen? | CarCare Diary",
    description: "Dein Auto zieht zur Seite oder Reifen nutzen sich ungleichmäßig ab? Erfahre, wann eine Achsvermessung sinnvoll ist und wie du die Spureinstellung dokumentierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-get-wheel-alignment" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-get-wheel-alignment" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToGetWheelAlignmentDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
