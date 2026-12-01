import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-wartungscheckliste";

const faqs = [
  {
    question: "Was gehört auf eine Auto-Wartungscheckliste?",
    answer: "Mindestens Motoröl und Ölfilter, Reifen einschließlich Luftdruck und Profiltiefe, Bremsen, Kühlmittel und weitere Betriebsflüssigkeiten, Batterie, Luft- und Innenraumfilter, Beleuchtung und Scheibenwischer. Die genauen Abstände hängen vom Fahrzeug und den Fahrbedingungen ab.",
  },
  {
    question: "Wie oft sollte ich Wartungspunkte prüfen?",
    answer: "Reifendruck und Waschwasser lohnen sich etwa einmal monatlich. Ölservice, Reifen und Bremsen werden häufig in kürzeren Wartungszyklen beziehungsweise nach Kilometerstand geprüft. Zündkerzen, Kühlmittel und Zahnriemen haben meist deutlich längere, stark modellabhängige Intervalle.",
  },
  {
    question: "Sollte ich Autowartungen dokumentieren?",
    answer: "Ja. Ein Wartungsprotokoll zeigt, welche Arbeiten wann durchgeführt wurden, hilft beim Einhalten der Intervalle und ist beim Verkauf nützlich. Schon Datum, Kilometerstand und Serviceart sind wertvoller als eine reine Erinnerung.",
  },
  {
    question: "Kann ich die Wartungscheckliste digital führen?",
    answer: "Ja. In einer App wie CarCare Diary kannst du jeden Service mit Datum, Kilometerstand, Teilen und Notizen festhalten. Daraus entsteht eine chronologische Fahrzeughistorie, auf die du jederzeit zurückgreifen kannst.",
  },
  {
    question: "Hilft eine Wartungscheckliste beim Wiederverkauf?",
    answer: "Ja. Eine konsistente und nachvollziehbare Wartungshistorie kann Vertrauen bei Kaufinteressenten schaffen. Sie reduziert Unsicherheit und macht den Fahrzeugzustand besser einschätzbar.",
  },
  {
    question: "Ist CarCare Diary kostenlos?",
    answer: "Für **ein Fahrzeug** kannst du CarCare Diary kostenlos nutzen, einschließlich Wartungseinträgen, Kilometerstandserfassung und teilbarer Servicehistorie. Für mehrere Fahrzeuge gibt es kostenpflichtige Tarife: **Base bis zu 3 Fahrzeuge**, **Pro** für größere Fuhrparks beziehungsweise mehr Fahrzeuge.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Auto-Wartungscheckliste",
  hero: {
    category: "Wartung",
    readTime: "6 Min. Lesezeit",
    title: "Auto-Wartungscheckliste",
    lede: "Zu einer guten Wartungscheckliste gehören Motoröl, Reifen, Bremsen, Flüssigkeiten, Batterie, Filter, Beleuchtung und Scheibenwischer. Jeder Bereich hat eigene Prüf- und Wechselintervalle. Hier findest du eine nach Fahrzeugbereichen geordnete Liste, Hinweise zur Häufigkeit und Tipps, welche Angaben du nach jeder Wartung festhalten solltest.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  blocks: [
    { type: "heading", text: "Auto-Wartungscheckliste nach Bereichen" },
    { type: "paragraph", text: "Die folgenden Punkte sind allgemeine Orientierungshilfen. Fahrzeuge unterscheiden sich teils erheblich; die verbindlichen Intervalle stehen in der Betriebsanleitung." },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Motoröl und Ölfilter",
          badge: "Alle 8.000 bis 16.000 km beziehungsweise 3 bis 6 Monate, abhängig von Hersteller, Öl und Einsatzbedingungen.",
          items: [
            "Ölstand und Ölzustand monatlich kontrollieren",
            "Motoröl und Filter gemäß Wartungsplan wechseln",
            "Auf Ölspuren und Undichtigkeiten unter dem Auto achten",
            "Zustand von Öldeckel und Ölmessstab-Dichtung prüfen",
          ],
        },
        {
          title: "Reifen",
          badge: "Monatliche Kontrolle; Reifenpositionen gegebenenfalls alle 8.000 bis 12.000 km tauschen.",
          items: [
            "Reifendruck prüfen, falls vorhanden auch am Ersatzrad",
            "Profiltiefe kontrollieren; in vielen Ländern sind mindestens 1,6 mm vorgeschrieben, saisonale Vorgaben können abweichen",
            "Reifen entsprechend Herstellervorgaben achsweise umsetzen, falls empfohlen und möglich",
            "Auf Schäden an den Reifenflanken, Beulen und ungleichmäßigen Verschleiß achten",
            "Bei Vibrationen die Räder auf Unwucht prüfen lassen",
          ],
        },
        {
          title: "Bremsen",
          badge: "Sichtprüfung alle 6 Monate, umfassende Kontrolle jährlich.",
          items: [
            "Bremsbelagstärke prüfen; bei weniger als etwa 3 mm zeitnah fachgerecht beurteilen lassen",
            "Bremsscheiben auf Riefen und Verschleiß kontrollieren",
            "Bremsflüssigkeitsstand und Zustand prüfen",
            "Auf Quietschen, Schleifen oder Pulsieren beim Bremsen achten",
            "Bremsflüssigkeit nach Wartungsplan wechseln; häufig wird ein Zweijahresintervall empfohlen",
          ],
        },
        {
          title: "Flüssigkeiten",
          badge: "Füllstände monatlich prüfen; Wechselintervalle nach Herstellervorgabe.",
          items: [
            "Kühlmittelstand und Zustand kontrollieren; bei manchen Fahrzeugen Wechsel etwa alle 2 bis 4 Jahre",
            "Getriebeölstand und -zustand prüfen, soweit vom Hersteller vorgesehen und zugänglich",
            "Servolenkungsöl kontrollieren, falls eine hydraulische Servolenkung vorhanden ist",
            "Scheibenwaschwasser bei Bedarf nachfüllen",
            "Bei Allradantrieb: Öl in Differenzial und Verteilergetriebe nach Wartungsplan prüfen",
          ],
        },
        {
          title: "Batterie und Elektrik",
          badge: "Batteriezustand jährlich testen.",
          items: [
            "Batteriepole auf Korrosion prüfen",
            "Batterie testen lassen; manche Werkstätten bieten die Prüfung kostenlos an",
            "Scheinwerfer, Rückleuchten, Bremsleuchten und Blinker testen",
            "Bei elektrischen Ausfällen passende Sicherungen kontrollieren lassen",
          ],
        },
        {
          title: "Filter",
          badge: "Motorluftfilter häufig 24.000 bis 48.000 km; Innenraumfilter etwa 19.000 bis 24.000 km, abhängig von Fahrzeug und Nutzung.",
          items: [
            "Motorluftfilter bei starker Verschmutzung oder nach Wartungsplan ersetzen",
            "Innenraumfilter regelmäßig wechseln",
            "Kraftstofffilter prüfen, soweit er als Wartungsteil vorgesehen ist",
          ],
        },
        {
          title: "Scheibenwischer und Sicht",
          badge: "Alle 6 Monate prüfen; bei Schlieren oder Verschleiß ersetzen.",
          items: [
            "Wischerblätter auf Schlieren und Schäden kontrollieren",
            "Wischerblätter regelmäßig mit einem feuchten Tuch reinigen",
            "Frontscheibe auf Steinschläge und Risse prüfen",
            "Heckscheibenwischer testen, sofern vorhanden",
          ],
        },
        {
          title: "Wartungsarbeiten mit langen Intervallen",
          badge: "Je nach Fahrzeug etwa 48.000 bis 160.000 km oder nach Zeitvorgabe.",
          items: [
            "Zündkerzen nach Herstellervorgabe ersetzen",
            "Zahnriemen nach vorgeschriebenem Kilometer- **und** Zeitintervall prüfen beziehungsweise wechseln",
            "Kühlsystem gegebenenfalls spülen und Kühlmittel wechseln",
            "Getriebeöl gemäß Wartungsplan wechseln",
            "Keilrippenriemen auf Verschleiß prüfen",
            "Fahrwerk und Lenkung kontrollieren lassen",
          ],
        },
      ],
    },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Sämtliche Intervalle sind grobe Richtwerte. Besonders beim Zahnriemen unterscheiden sich die Vorgaben stark zwischen Fahrzeugmodellen. Die Betriebsanleitung hat immer Vorrang." },
    { type: "heading", text: "Wie oft solltest du die Checkliste durchgehen?" },
    { type: "paragraph", text: "Ordne die Prüfungen nach festen Abständen: monatliche Sichtkontrollen, Arbeiten alle drei bis sechs Monate, ausführlichere jährliche Checks und größere Wartungen nach mehreren Jahren. Monatliche Kontrollen lassen sich gut mit einer Gewohnheit verbinden, etwa dem Tanken." },
    { type: "subheading", text: "Monatlich" },
    { type: "paragraph", text: "*Kurze Sichtkontrolle, oft in weniger als fünf Minuten.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Reifendruck",
        "Sichtprüfung des Ölstands",
        "Scheibenwaschwasser",
        "Beleuchtung",
      ],
    },
    { type: "subheading", text: "Alle 3 bis 6 Monate" },
    { type: "paragraph", text: "*Häufig rund um den Ölservice.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Motoröl- und Filterwechsel, sofern laut Hersteller fällig",
        "Reifen umsetzen, falls empfohlen",
        "Bremsflüssigkeitsstand",
        "Zustand der Wischerblätter",
      ],
    },
    { type: "subheading", text: "Jährlich" },
    { type: "paragraph", text: "*Besonders sinnvoll vor dem Winter oder einer langen Autofahrt.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ausführliche Bremsenkontrolle",
        "Batterietest",
        "Motorluft- und Innenraumfilter",
        "Kühlmittelstand und -zustand",
      ],
    },
    { type: "subheading", text: "Alle 2 bis 4 Jahre" },
    { type: "paragraph", text: "*Arbeiten, die ohne Wartungsprotokoll leicht vergessen werden.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Wechsel beziehungsweise Spülung des Kühlmittels nach Plan",
        "Bremsflüssigkeitswechsel",
        "Zündkerzen bei entsprechenden Herstellervorgaben",
        "Kontrolle des Keilrippenriemens",
      ],
    },
    { type: "paragraph", text: "Lege die jährliche Prüfung vor den Winter, vor eine längere Reise oder vor den Hauptuntersuchungstermin. Solche Anlässe sind leichter zu merken als ein beliebiger Kilometerstand." },
    { type: "heading", text: "Was solltest du nach jeder Wartung dokumentieren?" },
    { type: "paragraph", text: "Fünf Angaben reichen für einen nützlichen Eintrag: Art des Service, Datum, Kilometerstand, verwendete Teile beziehungsweise Spezifikationen und Notizen. So entsteht über die Jahre eine nachvollziehbare Fahrzeughistorie." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Serviceart:** Was wurde durchgeführt - Ölwechsel, Reifenwechsel, Bremsbeläge usw.?",
        "**Datum:** Wann wurde die Arbeit erledigt?",
        "**Kilometerstand:** Was zeigte der Tacho beim Service?",
        "**Teile und Spezifikationen:** Etwa Ölviskosität, Teilenummer des Filters oder Reifenmarke.",
        "**Notizen:** Auffälligkeiten, Hinweise aus der Werkstatt und Punkte für den nächsten Termin.",
      ],
    },
    { type: "paragraph", text: "Einige Jahre konsequent erfasster Arbeiten ergeben eine übersichtliche Chronologie. Das ist für Werkstätten und beim Fahrzeugverkauf nützlich." },
    { type: "paragraph", text: "Mehr dazu findest du in den Produktseiten zum Wartungsprotokoll und zur Fahrzeug-Servicehistorie." },
    { type: "heading", text: "Die App: So hilft dir CarCare Diary" },
    { type: "paragraph", text: "CarCare Diary macht es leichter, aus einer Checkliste eine regelmäßige Gewohnheit zu machen. Jeder Wartungseintrag kann Datum, Kilometerstand, Serviceart, Spezifikationen und Notizen enthalten. Daraus entsteht eine nach Kategorien gegliederte Fahrzeughistorie, die du bei Bedarf auch teilen kannst." },
    { type: "paragraph", text: "Passende Themen: Autowartung-App · Fahrzeug-Wartungshistorie · Wartungen dokumentieren." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-wartungscheckliste",
  cta: {
    kind: "checklist",
    headline: "Aus der Checkliste wird dein Wartungsprotokoll",
    endHeadline: "Checkliste und Wartungshistorie in einer App",
    image: "log",
    subtitle: "Erfasse jede Kontrolle als Serviceeintrag mit Datum, Kilometerstand und Notizen und lass dich an anstehende Wartungen erinnern.",
    endSubtitle: "Erfasse Services und Kilometerstände und bewahre deine Fahrzeughistorie auf deinem Smartphone auf.",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Auto-Wartungscheckliste: Öl, Reifen, Bremsen & mehr | CarCare Diary",
    description: "Praktische Auto-Wartungscheckliste: Welche Teile du prüfen solltest, wie oft Öl, Reifen, Bremsen und Flüssigkeiten dran sind und was du dokumentierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/car-maintenance-checklist" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/car-maintenance-checklist" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const carMaintenanceChecklistDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
