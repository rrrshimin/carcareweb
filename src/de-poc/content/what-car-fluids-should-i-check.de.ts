import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-fluessigkeiten-kontrollieren";

const faqs = [
  {
    question: "Wie oft sollte ich die Flüssigkeiten meines Autos kontrollieren?",
    answer: "Motoröl alle paar Wochen oder vor langen Fahrten. Kühlmittel, Bremsflüssigkeit und - sofern vorhanden und zugänglich - Servolenkungsöl kannst du regelmäßig oder bei Werkstattterminen prüfen. Für Getriebeöl gelten die speziellen Herstellervorschriften. Scheibenwaschflüssigkeit füllst du nach Bedarf auf.",
  },
  {
    question: "Kann ich Fahrzeugflüssigkeiten selbst nachfüllen?",
    answer: "Motoröl mit **korrekter Freigabe und Viskosität** sowie geeignete Scheibenwaschflüssigkeit lassen sich oft selbst nachfüllen. Kühlmittel darf nur bei vollständig abgekühltem Motor und in der richtigen Mischung ergänzt werden. Brems-, Getriebe- und Differentialflüssigkeiten erfordern besondere Vorsicht; bei Unsicherheit gehört die Arbeit in die Werkstatt.",
  },
  {
    question: "Was bedeutet es, wenn ich immer wieder dieselbe Flüssigkeit nachfüllen muss?",
    answer: "Wiederholt sinkende Füllstände können auf Lecks oder Verbrauch hindeuten. Gewisser Ölverbrauch ist bei manchen Motoren möglich, starker Verlust aber nicht normal. Häufiges Nachfüllen von Bremsflüssigkeit ohne vorausgehende Bremsarbeiten kann auf eine **gefährliche Undichtigkeit** hinweisen. Lass wiederholten Verlust untersuchen.",
  },
  {
    question: "Darf ich den Kühlmittelbehälter bei warmem Motor öffnen?",
    answer: "**Nein.** Das Kühlsystem steht unter Druck. Beim Öffnen eines warmen oder heißen Behälters können heißes Kühlmittel und Dampf herausschießen und schwere Verbrennungen verursachen. Warte, bis der Motor vollständig abgekühlt ist.",
  },
  {
    question: "Welche Farbe hat Bremsflüssigkeit?",
    answer: "Frische Bremsflüssigkeit ist meist klar bis hell bernsteinfarben. Stark gealterte oder verschmutzte Flüssigkeit kann dunkelbraun werden. Weil sie mit der Zeit Wasser aufnimmt und dadurch der Siedepunkt sinkt, wird sie nach Wartungsplan gewechselt. Die Farbe allein ist keine genaue Zustandsmessung.",
  },
  {
    question: "Wie dokumentiere ich Flüssigkeitswechsel?",
    answer: "Erfasse Datum, Kilometerstand, Flüssigkeitstyp und relevante Notizen für jeden Wechsel oder jedes auffällige Nachfüllen. CarCare Diary speichert diese Einträge pro Fahrzeug und hilft, die Wartungshistorie später nachzuvollziehen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Flüssigkeiten am Auto",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Welche Flüssigkeiten sollte man am Auto kontrollieren?",
    lede: "Die Flüssigkeitsstände regelmäßig zu prüfen, gehört zu den einfachsten Maßnahmen gegen vermeidbare Fahrzeugschäden. Jede Flüssigkeit hat eine bestimmte Aufgabe: Sie schmiert, kühlt, überträgt Bremskraft oder unterstützt die Lenkung. Ein zu niedriger Stand oder stark gealterte Flüssigkeit kann teure Schäden verursachen. Hier erfährst du, welche Flüssigkeiten wichtig sind, wie du sie kontrollierst und welche Hinweise du ernst nehmen solltest.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Wichtig sind **Motoröl, Kühlmittel, Bremsflüssigkeit, Getriebeöl und gegebenenfalls Servolenkungsöl**. Auch Scheibenwaschflüssigkeit und bei bestimmten Fahrzeugen Differential- oder Verteilergetriebeöl gehören zur Wartung. Kontrollverfahren und Füllvorgaben sind fahrzeugabhängig - die Betriebsanleitung hat Vorrang.",
  },
  blocks: [
    { type: "heading", text: "Die wichtigsten Fahrzeugflüssigkeiten im Überblick" },
    { type: "subheading", text: "Motoröl" },
    { type: "paragraph", text: "**Aufgabe:** Schmierung der Motorteile, Verringerung von Reibung und Wärmeentwicklung." },
    { type: "paragraph", text: "**Kontrolle:** Je nach Hersteller bei kaltem oder betriebswarmem Motor nach vorgeschriebener Wartezeit messen. Bei Fahrzeugen mit Ölmessstab sollte der Stand zwischen MIN und MAX liegen; andere Modelle haben eine elektronische Messung. Halte dich an das Verfahren im Handbuch." },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Zu wenig Motoröl kann innerhalb kurzer Zeit schwere Motorschäden verursachen." },
    { type: "subheading", text: "Kühlmittel / Frostschutzmittel" },
    { type: "paragraph", text: "**Aufgabe:** Reguliert die Motortemperatur und schützt vor Überhitzung sowie Einfrieren." },
    { type: "paragraph", text: "**Kontrolle:** Prüfe den Stand im Ausgleichsbehälter bei vollständig abgekühltem Motor. **Öffne niemals den Kühler- oder Ausgleichsbehälterdeckel eines heißen, unter Druck stehenden Systems.**" },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Kühlmittelmangel kann Überhitzung und Schäden an Zylinderkopfdichtung oder Motor verursachen." },
    { type: "subheading", text: "Bremsflüssigkeit" },
    { type: "paragraph", text: "**Aufgabe:** Überträgt den Druck vom Bremspedal hydraulisch an die Bremsen." },
    { type: "paragraph", text: "**Kontrolle:** Bei vielen Fahrzeugen lässt sich der Stand im Bremsflüssigkeitsbehälter zwischen MIN und MAX ablesen." },
    { type: "callout", tone: "danger", title: "Wichtig", body: "Ein niedriger Stand kann auf verschlissene Bremsbeläge oder eine Undichtigkeit hindeuten. Bei Verdacht auf ein Leck oder verändertes Bremsgefühl sofort fachlich prüfen lassen. Bremsflüssigkeit wird zusätzlich nach einem Zeitintervall erneuert." },
    { type: "subheading", text: "Getriebeöl / Automatikgetriebeflüssigkeit" },
    { type: "paragraph", text: "**Aufgabe:** Schmiert die Getriebeteile und unterstützt bei Automatikgetrieben die Schalt- und Hydraulikfunktionen." },
    { type: "paragraph", text: "**Kontrolle:** Einige Getriebe besitzen einen Messstab, andere sind geschlossen und erfordern ein spezielles Prüfverfahren. Folge den Herstelleranweisungen." },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Niedriger Stand oder gealterte Flüssigkeit kann Schaltprobleme, Verschleiß und teure Getriebeschäden verursachen." },
    { type: "subheading", text: "Servolenkungsöl (bei hydraulischer Lenkung)" },
    { type: "paragraph", text: "**Aufgabe:** Unterstützt die Lenkbewegung mithilfe einer Hydraulikpumpe." },
    { type: "paragraph", text: "**Kontrolle:** Falls dein Auto hydraulische Servolenkung hat, prüfe den passenden Vorratsbehälter nach Herstellervorgabe. Viele moderne Fahrzeuge mit elektrischer Servolenkung benötigen keine solche Flüssigkeit." },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Zu wenig Öl kann die Lenkunterstützung beeinträchtigen. Plötzlich ausfallende Unterstützung während der Fahrt ist ein Sicherheitsproblem." },
    { type: "subheading", text: "Scheibenwaschflüssigkeit" },
    { type: "paragraph", text: "**Aufgabe:** Reinigt die Windschutzscheibe und sorgt für freie Sicht." },
    { type: "paragraph", text: "**Kontrolle:** Nach Bedarf auffüllen. Bei Frost eine für niedrige Temperaturen geeignete Scheibenwaschflüssigkeit verwenden." },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Auch wenn der Stand keine Motorschäden verursacht, ist freie Sicht für die Fahrsicherheit entscheidend." },
    { type: "subheading", text: "Differential- und Verteilergetriebeöl (je nach Fahrzeug)" },
    { type: "paragraph", text: "**Aufgabe:** Schmiert Zahnräder in Differential und Verteilergetriebe, besonders relevant bei Allradantrieb." },
    { type: "paragraph", text: "**Kontrolle:** Häufig nur über eine Verschlussschraube oder in der Werkstatt möglich. Das genaue Verfahren steht im Wartungsplan." },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Vernachlässigte Schmierung kann Zahnradverschleiß und spätere Antriebsschäden verursachen." },
    { type: "heading", text: "Wie oft solltest du Flüssigkeiten prüfen?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Motoröl:** Alle paar Wochen oder vor einer längeren Fahrt. Ein zu niedriger Stand ist besonders kritisch.",
        "**Kühlmittel:** Ungefähr monatlich oder bei jedem Service - **nur bei kaltem Motor** am Ausgleichsbehälter prüfen.",
        "**Bremsflüssigkeit:** Bei jedem Service. Ein absinkender Stand muss abgeklärt werden; der Wechsel erfolgt zusätzlich nach Herstellervorgabe.",
        "**Getriebeöl:** Nach Wartungsplan oder bei Symptomen; viele Getriebe benötigen eine fachgerechte Kontrolle.",
        "**Servolenkungsöl:** Bei hydraulischen Systemen ungefähr monatlich, sofern der Hersteller eine einfache Prüfung vorsieht.",
        "**Scheibenwaschflüssigkeit:** Sobald sie knapp wird, nachfüllen.",
      ],
    },
    { type: "paragraph", text: "Das sind allgemeine Orientierungswerte. Welche Flüssigkeiten tatsächlich kontrollierbar sind und wann sie gewechselt werden müssen, hängt von deinem Auto ab." },
    { type: "heading", text: "Warnzeichen, dass eine Flüssigkeit Aufmerksamkeit braucht" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Das Motoröl ist körnig, ungewöhnlich verunreinigt oder deutlich unter MIN.",
        "Das Kühlmittel ist rostbraun, stark verfärbt oder muss häufig nachgefüllt werden.",
        "Die Bremsflüssigkeit ist sehr dunkel oder der Stand ist stark gesunken.",
        "Getriebeflüssigkeit riecht verbrannt, ist ungewöhnlich dunkel oder der Stand ist zu niedrig.",
        "Die Lenkung geht schwer oder die Servopumpe macht auffällige Geräusche.",
        "Flüssigkeiten zeigen deutliche Verunreinigungen, etwa milchig wirkendes Motoröl durch mögliche Kühlmitteleinträge.",
      ],
    },
    { type: "paragraph", text: "Wiederholter Flüssigkeitsverlust sollte **nicht einfach durch ständiges Nachfüllen überdeckt werden**. Lass die Ursache untersuchen. Bei Bremsflüssigkeitsverlust oder einem heißen Kühlsystem besteht eine unmittelbare Sicherheitsgefahr." },
    { type: "heading", text: "Warum die Flüssigkeitshistorie wichtig ist" },
    { type: "paragraph", text: "Ein normaler Stand verrät nicht, wann die Flüssigkeit zuletzt gewechselt wurde. Vor allem Brems- und Getriebeöl sowie Kühlmittel müssen nach dem passenden Zeit- oder Laufleistungsintervall gewartet werden. Mit einer Historie kannst du den Zustand besser einordnen, Doppelarbeiten vermeiden und bei Problemen nachvollziehen, welche Flüssigkeit zuletzt verwendet wurde." },
    { type: "heading", text: "Flüssigkeitswechsel dokumentieren" },
    { type: "paragraph", text: "Notiere jeden Wechsel oder jedes ungewöhnliche Nachfüllen mit Datum, Kilometerstand, Flüssigkeitssorte und gegebenenfalls Menge oder Spezifikation. In CarCare Diary kannst du diese Informationen pro Fahrzeug festhalten und an künftige Wartungen erinnern lassen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-fluessigkeiten-kontrollieren",
  cta: {
    kind: "interval",
    headline: "Behalte deine Flüssigkeitswechsel im Blick",
    endHeadline: "Alle Flüssigkeitswechsel an einem Ort",
    image: "log",
    subtitle: "Dokumentiere Ölwechsel, Kühlmittelservice und weitere Wartungen mit Datum und Kilometerstand.",
    endSubtitle: "Erfasse die Wartung deines Autos und lass dich an kommende Serviceintervalle erinnern.",
    imageAlt: "CarCare Diary: Serviceeintrag zu einer Fahrzeugflüssigkeit",
  },
  seo: {
    title: "Auto-Flüssigkeiten prüfen: Öl, Kühlmittel, Bremsflüssigkeit | CarCare Diary",
    description: "Welche Flüssigkeiten solltest du am Auto prüfen? Unsere Übersicht erklärt Motoröl, Kühlmittel, Brems- und Getriebeflüssigkeit sowie Warnzeichen und Intervalle.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/what-car-fluids-should-i-check" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/what-car-fluids-should-i-check" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whatCarFluidsShouldICheckDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
