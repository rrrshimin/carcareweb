import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-serviceunterlagen-organisieren";

const faqs = [
  {
    question: "Welche Angaben gehören in meine Serviceunterlagen?",
    answer: "Zu jedem Service sollten Wartungsart, Datum, Kilometerstand, eingesetzte Teile oder Flüssigkeiten mit Spezifikationen sowie Hinweise zu Befunden oder weiteren Arbeiten gehören. Datum und Kilometerstand ermöglichen die Berechnung späterer Wartungsintervalle.",
  },
  {
    question: "Sollte ich bei jedem Service den Kilometerstand notieren?",
    answer: "Ja. Er zeigt, wie viel seit der letzten Wartung gefahren wurde und ist für kilometerabhängige Termine entscheidend. Ein Datum schafft eine Chronologie; zusammen mit dem Tachostand wird daraus eine brauchbare Wartungsübersicht.",
  },
  {
    question: "Reichen Werkstattrechnungen als Servicehistorie?",
    answer: "Rechnungen sind wichtige Nachweise, aber allein kein vollständiges Ordnungssystem. Kilometerstände und Werkstatthinweise können fehlen; Belege gehen verloren und sind schwer zu durchsuchen. Bewahre sie ergänzend zu einem Serviceprotokoll auf.",
  },
  {
    question: "Kann ich Serviceunterlagen digital organisieren?",
    answer: "Ja. CarCare Diary unterstützt detaillierte Einträge auf dem Smartphone. Wartungen werden nach Kategorien organisiert; die freigabefähige Historie kann bei Bedarf geteilt werden, ohne Papierunterlagen durchsuchen zu müssen.",
  },
  {
    question: "Helfen geordnete Unterlagen beim Autoverkauf?",
    answer: "Ja. Eine nachvollziehbare Wartungshistorie schafft Vertrauen und kann helfen, den geforderten Preis zu begründen. Sie garantiert keinen höheren Verkaufspreis, verringert aber Unsicherheit für Kaufinteressenten. Über CarCare Diary kannst du die freigegebene Historie per Link zeigen.",
  },
  {
    question: "Ist CarCare Diary kostenlos?",
    answer: "Für ein Fahrzeug sind Wartungsprotokoll, Kilometerstandverwaltung und die freigebbare Servicehistorie kostenlos nutzbar. Für mehrere Fahrzeuge und zusätzliche Funktionen gibt es kostenpflichtige Tarife.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Serviceunterlagen organisieren",
  hero: {
    category: "Ratgeber",
    readTime: "5 Min. Lesezeit",
    title: "Wie kann ich Serviceunterlagen fürs Auto ordentlich aufbewahren?",
    lede: "Bewahre alle Wartungseinträge an **einem zentralen Ort** auf, notiere bei jedem Service den Kilometerstand, halte Details sofort fest, trenne offene Empfehlungen von erledigten Arbeiten und sieh dir die Historie vor jedem Werkstattbesuch an. Diese fünf Gewohnheiten sorgen dafür, dass deine Fahrzeugunterlagen langfristig nützlich bleiben.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  blocks: [
    { type: "heading", text: "Warum eine geordnete Servicehistorie wichtig ist" },
    { type: "paragraph", text: "Unübersichtliche Unterlagen machen sich vor allem dann bemerkbar, wenn die Werkstatt nach dem letzten Kühlmittelwechsel fragt, eine Wartungserinnerung auftaucht und unklar ist, ob die Arbeit schon erledigt wurde, oder ein Kaufinteressent den Serviceverlauf sehen möchte. Fehlende Einträge bedeuten Unsicherheit." },
    { type: "paragraph", text: "Es geht nicht um Perfektion, sondern darum, alle Informationen zuverlässig wiederzufinden und bei Bedarf nutzen zu können." },
    { type: "heading", text: "Welche Unterlagen du aufbewahren solltest" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Wartungs- und Reparatureinträge:** Jede Arbeit vom Ölwechsel über Bremsen bis zu Filtern und Inspektionen; mindestens mit Wartungsart, Datum und Kilometerstand.",
        "**Teile- und Flüssigkeitsspezifikationen:** Ölviskosität, Filternummer, Reifenmarke und -größe sowie vorgeschriebene Flüssigkeiten. Diese Angaben ersparen beim nächsten Service Rückfragen.",
        "**Notizen und Beobachtungen:** Hinweise der Werkstatt, eigene Feststellungen und Arbeiten, die später anstehen.",
        "**Rechnungen und Quittungen:** Sinnvolle Belege als Ergänzung, aber kein Ersatz für ein geordnetes Protokoll.",
        "**Prüfberichte:** Ergebnisse der regelmäßigen Hauptuntersuchung oder anderer Fahrzeugprüfungen einschließlich festgestellter Mängel.",
        "**Anstehende Wartungen:** Empfehlungen, die noch nicht umgesetzt wurden, etwa ein zu beobachtender Riemen oder bald fällige Bremsbeläge.",
      ],
    },
    { type: "paragraph", text: "Für die Details einzelner Einträge: [Was in eine Servicehistorie gehört](/de/blog/was-gehoert-in-auto-servicehistorie)." },
    { type: "heading", text: "Ein einfaches System in fünf Schritten" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Einen Ort auswählen und konsequent nutzen.** Ob App, Notizbuch oder Ordner auf dem Smartphone: Lege dich auf ein System fest. Verteilte Fotos, Rechnungen und Erinnerungen bilden keine vollständige Historie.",
        "**Bei jedem Eintrag den Kilometerstand notieren.** Mit Datum und Kilometerstand erkennst du nicht nur vergangene Arbeiten, sondern kannst Wartungsintervalle und Fahrtstrecken nachvollziehen.",
        "**Details erfassen, solange sie frisch sind.** Am besten innerhalb eines Tages nach dem Service. Öl- und Teilenummern oder Aussagen der Werkstatt sind später schwer zu rekonstruieren.",
        "**Offene Empfehlungen von abgeschlossenen Arbeiten trennen.** Wenn die Werkstatt für den nächsten Termin einen Riemen oder dünne Beläge erwähnt, halte das als anstehende Aufgabe fest und verstecke es nicht nur in einem alten Eintrag.",
        "**Vor der nächsten Wartung die Unterlagen durchsehen.** Prüfe, wann der Ölwechsel war, welche Hinweise noch offen sind und welchen Kilometerstand das Auto beim letzten Service hatte. So kannst du gezielter nachfragen.",
      ],
    },
    { type: "heading", text: "Gewohnheiten, die Serviceunterlagen unbrauchbar machen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Quittungen als vollständige Historie betrachten:** Belege dokumentieren eine Zahlung, enthalten aber nicht immer Kilometerstände oder mündliche Hinweise. Eine chronologische Serviceübersicht liefern sie nicht automatisch.",
        "**Zu viele Ablageorte verwenden:** Fotos in einer App, ein Dokument in einer anderen und Papier im Handschuhfach sind im entscheidenden Moment schwer zusammenzuführen.",
        "**Kilometerstände auslassen:** Gerade bei kilometerabhängigen Intervallen fehlen dann die wichtigsten Vergleichswerte.",
        "**Nur den Service nennen, nicht die Spezifikation:** „Ölwechsel“ ist hilfreich; „0W-30 vollsynthetisch bei 58.400 km“ bietet bei der nächsten Wartung mehr Kontext.",
        "**Empfehlungen für später ignorieren:** Was noch keinen sofortigen Handlungsbedarf hat, wird leicht vergessen und bei der nächsten Werkstattprüfung erneut entdeckt.",
      ],
    },
    { type: "heading", text: "Wie CarCare Diary die Unterlagen an einem Ort hält" },
    { type: "paragraph", text: "CarCare Diary ist eine App für Wartungseinträge auf iPhone und Android. Du kannst Arbeiten mit Datum, Kilometerstand, Teilen, Flüssigkeiten und Notizen erfassen. Die Einträge sind nach Kategorien geordnet und bilden eine durchsehbare Fahrzeughistorie." },
    { type: "paragraph", text: "Vor einem Werkstatttermin, beim Prüfen alter Reparaturen oder beim Teilen freigegebener Serviceunterlagen mit Kaufinteressenten hast du die Informationen auf dem Smartphone zur Hand." },
    { type: "paragraph", text: "Verwandte Inhalte: [Autowartung dokumentieren](/de/blog/autowartung-dokumentieren), [Inhalt einer Servicehistorie](/de/blog/was-gehoert-in-auto-servicehistorie), [Servicehistorie fürs Auto](/de/wartungshistorie-auto), [Wartungsprotokoll](/de/wartungsprotokoll-auto)." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-serviceunterlagen-organisieren",
  cta: {
    kind: "records",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Auto-Serviceunterlagen organisieren | CarCare Diary",
    description: "Rechnungen, Wartungen und Kilometerstände übersichtlich erfassen: Mit diesen fünf Gewohnheiten bleibt deine Servicehistorie vollständig und auffindbar.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-keep-car-service-records-organized" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-keep-car-service-records-organized" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const howToKeepCarServiceRecordsOrganizedDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
