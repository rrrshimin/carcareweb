import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/autowartung-dokumentieren";

const faqs = [
  {
    question: "Wie lässt sich die Autowartung am besten dokumentieren?",
    answer: "Am besten mit einem System, das du wirklich dauerhaft nutzt. Für viele Menschen ist eine App praktischer als Papier oder Tabellen, weil sie unterwegs verfügbar ist und Einträge strukturiert hält. Wichtiger als das Werkzeug ist die Gewohnheit, Wartungsart, Datum, Kilometerstand und technische Details direkt nach der Arbeit zu notieren.",
  },
  {
    question: "Sollte ich den Kilometerstand zusammen mit Wartungen erfassen?",
    answer: "Ja. Er hilft, kilometerabhängige Wartungstermine zu berechnen, die gefahrene Strecke zwischen Arbeiten zu erkennen und einen nachvollziehbaren Verlauf zu erstellen. Notiere den Tachostand daher möglichst bei jedem Service.",
  },
  {
    question: "Kann ich die Autowartung digital dokumentieren?",
    answer: "Ja. Mit CarCare Diary kannst du auf dem Smartphone Wartungsart, Datum, Kilometerstand, Teile und Notizen erfassen. Aus den Einträgen entsteht eine geordnete Historie, die sich nach den vorgesehenen Freigabeeinstellungen auch teilen lässt.",
  },
  {
    question: "Was gehört mindestens in einen Wartungseintrag?",
    answer: "Wartungsart, genaues Datum und Kilometerstand. Sinnvoll sind außerdem Öl- oder Flüssigkeitsspezifikation, Filter-Teilenummern, Reifenangaben und Hinweise der Werkstatt oder Punkte für die nächste Wartung.",
  },
  {
    question: "Wie dokumentiere ich mehrere Autos?",
    answer: "Führe für jedes Fahrzeug ein separates Protokoll. CarCare Diary unterstützt mehrere Fahrzeugprofile in kostenpflichtigen Tarifen: Der kostenlose Tarif umfasst ein Fahrzeug, Base bis zu drei und Pro zusätzliche Fahrzeuge gemäß den aktuellen Tarifbedingungen. So werden Servicehistorie und Kilometerstände nicht vermischt.",
  },
  {
    question: "Ist CarCare Diary kostenlos?",
    answer: "Ja, für ein Fahrzeug kannst du Wartungseinträge, Kilometerstände und die freigebbare Servicehistorie nutzen. Für mehrere Fahrzeuge und weitere Funktionen stehen kostenpflichtige Tarife zur Verfügung.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Autowartung dokumentieren",
  hero: {
    category: "Ratgeber",
    readTime: "5 Min. Lesezeit",
    title: "Wie kann ich die Wartung meines Autos dokumentieren?",
    lede: "Damit du die Wartung deines Autos zuverlässig nachverfolgen kannst, solltest du **jede durchgeführte Arbeit sofort mit Art, Datum und Kilometerstand erfassen**, alle Einträge an einem Ort aufbewahren und vor dem nächsten Werkstatttermin nachsehen, was ansteht. Aus diesen drei Gewohnheiten entsteht mit der Zeit eine nachvollziehbare Wartungshistorie.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  blocks: [
    { type: "heading", text: "Warum es sich lohnt, die Autowartung zu dokumentieren" },
    { type: "paragraph", text: "Ein vollständiger Wartungsnachweis zeigt, **welche Arbeiten wann und bei welchem Kilometerstand ausgeführt wurden**. Das hilft, wenn die Werkstatt nach dem letzten Flüssigkeitswechsel fragt, ein Service überfällig sein könnte oder ein Käufer wissen möchte, wie das Fahrzeug gepflegt wurde." },
    { type: "paragraph", text: "Auch wiederkehrende Muster werden sichtbar: Welche Komponenten häufiger Aufmerksamkeit benötigen, wie dein Fahrprofil die Wartungsintervalle beeinflusst und welche Kosten pro Jahr entstehen. Aus der Erinnerung allein lässt sich das kaum zuverlässig rekonstruieren." },
    { type: "heading", text: "Was in jeden Wartungseintrag gehört" },
    { type: "paragraph", text: "Sechs Angaben machen einen Eintrag wirklich nützlich. Beginne mindestens mit Wartungsart, Datum und Kilometerstand; ergänze die übrigen Details nach Möglichkeit." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Wartungsart:** Möglichst konkret. „Ölwechsel“ ist gut, „Ölwechsel mit 0W-30 vollsynthetisch und Bosch-Filter“ ist bei der nächsten Wartung hilfreicher.",
        "**Datum:** Notiere den genauen Tag statt nur Monat oder Jahr. So lassen sich Zeitintervalle berechnen und die Einträge eindeutig einordnen.",
        "**Kilometerstand:** Halte den Tachostand zum Zeitpunkt der Arbeit fest. Ohne ihn sind kilometerabhängige Wartungsintervalle nur schwer nachzuvollziehen.",
        "**Verwendete Teile und Flüssigkeiten:** Ölspezifikation, Filter-Teilenummer, Reifenmarke und -größe, vorgeschriebene Betriebsflüssigkeit. Das hilft bei erneuten Arbeiten und bei der Kompatibilitätsprüfung.",
        "**Notizen und Beobachtungen:** Hinweise der Werkstatt, eigene Beobachtungen oder Punkte für den nächsten Termin. Freitext hält Zusammenhänge fest, die in standardisierten Feldern fehlen.",
        "**Kosten (optional):** Erfasste Ausgaben ergeben über die Jahre ein besseres Bild der Wartungskosten und helfen beim Budgetieren. *Hinweis für die UI: Ausgabenanalysen nicht als kostenlose Funktion versprechen; sie sind vom Tarif abhängig.*",
      ],
    },
    { type: "paragraph", text: "Ein unvollständiger Eintrag ist besser als gar keiner. Entscheidend ist, die Informationen regelmäßig zu ergänzen." },
    { type: "heading", text: "In fünf Schritten eine zuverlässige Wartungshistorie aufbauen" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Kilometerstand aktuell halten.** Aktualisiere den Tachostand nicht nur beim Service. Ein möglichst aktueller Wert zeigt, wie nahe der nächste kilometerabhängige Wartungstermin liegt.",
        "**Wartung direkt nach der Durchführung eintragen.** Erfasse Rechnungsdetails, solange sie greifbar sind. Rückwirkende Einträge aus dem Gedächtnis führen leicht zu Lücken; ein kurzer Eintrag sofort ist besser als ein perfekter, der nie entsteht.",
        "**Alles an einem Ort sammeln.** Entscheide dich für eine App, eine Tabelle oder einen Ordner und verwende dieses System konsequent. Verteilte Notizen, E-Mails und Quittungen ergeben keine verlässliche Übersicht.",
        "**Anstehende Wartungen regelmäßig prüfen.** Sieh alle paar Monate nach, welche Arbeiten bald fällig werden. Steht der Ölwechsel an oder ist das Reifenwechselintervall überschritten? Eine kurze Prüfung pro Quartal hilft bei der Planung.",
        "**Fahrzeughistorie griffbereit halten.** Du solltest die Einträge in der Werkstatt, bei Formularen und beim Fahrzeugverkauf zeigen können. Eine App ist unterwegs praktisch; auch ein mitgeführter Papierordner ist möglich.",
      ],
    },
    { type: "heading", text: "Häufige Fehler bei der Wartungsdokumentation" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Kilometerstand vergessen:** Ein Datum sagt, wann etwas erledigt wurde, aber nicht, wie weit das Fahrzeug seitdem gefahren ist. Ölwechsel- und Reifenintervalle lassen sich dann schlechter berechnen.",
        "**Nur Rechnungen sammeln:** Belege sind hilfreich, gehen jedoch verloren oder verblassen. Selbst durchgeführte Arbeiten fehlen oft; eine durchsuchbare, chronologische Übersicht entsteht nicht automatisch.",
        "**Technische Spezifikationen weglassen:** „Ölwechsel“ ohne Ölviskosität und Filtertyp erfordert beim nächsten Mal erneutes Nachforschen. Die Details kosten beim Erfassen wenig Zeit.",
        "**Einträge monatelang nachholen:** Je größer die Lücke, desto schwieriger die korrekte Rekonstruktion. Trage Arbeiten möglichst sofort oder innerhalb weniger Tage nach.",
        "**Bei jedem neuen Auto von vorn anfangen und alte Unterlagen verlieren:** Die Historie gehört zum Wert des Fahrzeugs. Eine gepflegte Dokumentation ist beim Verkauf nützlich; bei einem neuen Auto solltest du direkt mit der Erfassung beginnen.",
      ],
    },
    { type: "heading", text: "So unterstützt dich CarCare Diary" },
    { type: "paragraph", text: "CarCare Diary ist eine Wartungsprotokoll-App für iPhone und Android. Sie hilft dir, die Einträge zu organisieren, damit du dich auf dein Fahrzeug konzentrieren kannst." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Wartungen erfassen:** Dokumentiere Wartungsart, Datum, Kilometerstand, Spezifikationen und Notizen. Die Einträge werden nach Kategorien organisiert und bilden über die Zeit die Fahrzeughistorie.",
        "**Kilometerstand pflegen:** Aktualisiere den Tachostand regelmäßig. So bleiben die Informationen für kilometerabhängige Wartungen aussagekräftig.",
        "**Historie prüfen:** Sieh nach, wann welche Arbeiten durchgeführt wurden, und finde frühere Einträge wieder.",
        "**Bei Bedarf teilen:** Erstelle einen öffentlichen Link zur freigegebenen Servicehistorie, etwa für eine Werkstatt oder einen Kaufinteressenten. Nur die für die Freigabe vorgesehenen Daten werden angezeigt.",
      ],
    },
    { type: "paragraph", text: "Verwandte Inhalte: [Wartungscheckliste](/de/blog/auto-wartungscheckliste), [Wartungsprotokoll](/de/wartungsprotokoll-auto), [Servicehistorie](/de/wartungshistorie-auto), [Autowartung-App](/de/autowartung-app)." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "autowartung-dokumentieren",
  cta: {
    kind: "records",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Autowartung dokumentieren: Service & Kilometer | CarCare Diary",
    description: "Erfahre, wie du Wartungen, Reparaturen und Kilometerstände festhältst, Serviceintervalle prüfst und deine Fahrzeughistorie organisierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-track-car-maintenance" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-track-car-maintenance" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const howToTrackCarMaintenanceDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
