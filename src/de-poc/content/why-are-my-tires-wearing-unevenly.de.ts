import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/reifen-ungleichmaessig-abgefahren-ursachen";

const faqs = [
  {
    question: "Kann falscher Reifendruck einseitigen oder ungleichmäßigen Abrieb verursachen?",
    answer: "Ja. Zu hoher Druck beansprucht meist die Profilmitte stärker, zu niedriger Druck beide Schultern. Beides kann Lebensdauer und Fahrverhalten beeinträchtigen. Maßgeblich ist der Druck auf dem Fahrzeugaufkleber, nicht der maximale Druck auf der Reifenflanke.",
  },
  {
    question: "Wie oft sollte man die Reifen umstecken, um ungleichmäßigen Verschleiß zu vermeiden?",
    answer: "Viele Hersteller empfehlen etwa **8.000–12.000 km** oder jeden zweiten Ölwechsel. Der passende Abstand variiert nach Fahrzeug. Da Vorder- und Hinterräder unterschiedlich belastet werden, hilft ein regelmäßiger Positionswechsel dabei, den Abrieb über alle vier Reifen auszugleichen.",
  },
  {
    question: "Beeinflusst die Achsvermessung den Reifenverschleiß?",
    answer: "Ja, stark. Sind vor allem Spur oder Sturz verstellt, laufen die Räder leicht seitlich oder schräg, statt gerade abzurollen. Das kann starken einseitigen Abrieb auslösen. Nach Schlaglöchern, Bordsteinkontakt, Fahrwerksreparaturen oder bei sichtbarem ungleichmäßigem Verschleiß sollte die Achsgeometrie geprüft werden.",
  },
  {
    question: "Können defekte Stoßdämpfer ungleichmäßigen Reifenverschleiß verursachen?",
    answer: "Ja. Verschlissene Dämpfer lassen den Reifen stärker auf und ab springen, statt ihn konstant auf der Fahrbahn zu halten. Das kann zu schalenförmigen Auswaschungen führen. Bei hoher Laufleistung und einem solchen Muster lohnt sich eine Prüfung von Stoßdämpfern und Federbeinen.",
  },
  {
    question: "Darf man mit ungleichmäßig abgefahrenen Reifen weiterfahren?",
    answer: "Das hängt vom Ausmaß ab. Leichter ungleichmäßiger Verschleiß bei ausreichendem Profil kann beobachtet werden, während die Ursache behoben wird. Sind einzelne Stellen bis an die Verschleißgrenze abgefahren oder ist der Reifen strukturell beschädigt, muss er ersetzt werden. Auch die Haftung bei Nässe, die Bremsleistung und das Fahrverhalten können beeinträchtigt sein.",
  },
  {
    question: "Wie dokumentiere ich die Reifenwartung?",
    answer: "Halte Reifendruckkontrollen, Reifenpositionswechsel, Achsvermessungen und Reifenwechsel mit Datum und Kilometerstand fest. Ergänze Notizen zum jeweiligen Abriebbild. CarCare Diary ermöglicht solche Wartungseinträge pro Fahrzeug.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Ungleichmäßiger Reifenverschleiß",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum fahren sich meine Reifen ungleichmäßig ab?",
    lede: "Ungleichmäßiger Reifenverschleiß verschlimmert sich meist, wenn die Ursache nicht behoben wird. Nutzt sich ein Reifen nur innen oder außen stark ab, zeigt wellige Stellen oder weicht deutlich von den anderen Reifen ab, kann das auf falschen Luftdruck, eine verstellte Achsgeometrie, verschlissene Fahrwerksteile oder zu seltenen Positionswechsel hindeuten. Frühes Erkennen spart Reifen und kann ein Sicherheitsproblem sichtbar machen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dies sind typische Ursachen, keine sichere Diagnose. Bei stark abgefahrenen Reifen, unsicherem Lenkverhalten oder auffälligen Fahrwerksproblemen sollte ein Reifenfachbetrieb oder eine Werkstatt das Fahrzeug untersuchen.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "Häufige Ursachen sind **zu hoher oder zu niedriger Luftdruck, fehlerhafte Spur- oder Sturzeinstellung, ausgelassene Reifenpositionswechsel, verschlissene Stoßdämpfer, Federbeine oder Buchsen sowie Radunwucht**. Das Verschleißbild kann einen ersten Hinweis liefern.",
  },
  blocks: [
    { type: "heading", text: "Reifenverschleißbilder und mögliche Ursachen" },
    {
      type: "table",
      headers: ["Verschleißmuster", "Mögliche Ursache", "Erklärung"],
      rows: [
        ["**Mitte stärker abgenutzt, Schultern noch gut**", "Zu hoher Reifendruck", "Der Reifen wölbt sich stärker in der Mitte und trägt einen größeren Teil der Last dort."],
        ["**Beide Schultern abgefahren, Mitte noch gut**", "Zu niedriger Reifendruck", "Die Lauffläche verformt sich, sodass beide Außenbereiche stärker aufliegen."],
        ["**Innenkante stärker abgefahren**", "Negativer Sturz oder fehlerhafte Achsgeometrie", "Das Rad neigt sich oben nach innen. Das kann bei manchen sportlichen Fahrzeugen konstruktionsbedingt sein, aber auch von verschlissenen Querlenkerbuchsen, Gelenken oder falscher Einstellung kommen."],
        ["**Außenkante stärker abgefahren**", "Positiver Sturz, starke Kurvenbelastung oder Fahrwerksverschleiß", "Starke Kurvenfahrt und bestimmte Geometriefehler können die Außenschulter übermäßig belasten."],
        ["**Eine Seite der Lauffläche durchgehend stärker abgenutzt**", "Spur oder Sturz außerhalb der Spezifikation", "Das Rad rollt nicht im vorgesehenen Winkel. Eine Achsvermessung ist ein sinnvoller Ausgangspunkt."],
        ["**Schalenförmige Auswaschungen, abwechselnd hohe und tiefe Stellen**", "Verschlissene Stoßdämpfer/Federbeine oder Unwucht", "Wenn der Reifen nicht gleichmäßig auf der Straße gehalten wird, kann ein welliger Abrieb entstehen, oft mit Geräuschen oder Vibrationen."],
        ["**Sägezahnbildung an Profilblöcken**", "Fehlerhafte Spureinstellung", "Eine Profilblockkante fühlt sich glatt, die andere scharf an, weil das Rad leicht seitlich über die Fahrbahn „schiebt“."],
      ],
    },
    { type: "heading", text: "Wann du nicht weiterfahren solltest" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Das Profil ist bis zu den Verschleißanzeigern abgefahren und der Reifen muss ersetzt werden.",
        "Der Reifen hat strukturelle Schäden, Beulen oder freiliegende Karkassfäden.",
        "Das Auto zieht stark zur Seite oder lässt sich deutlich schlechter kontrollieren.",
        "Die Vibrationen sind ausgeprägt, besonders bei höherem Tempo.",
      ],
    },
    { type: "heading", text: "Was zuerst prüfen?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Reifendruck:** Im kalten Zustand messen und mit dem Wert am Fahrzeug-Türrahmenaufkleber vergleichen.",
        "**Letzter Positionswechsel:** Ist er überfällig, beim Reifenservice den Abrieb und die mögliche Ursache prüfen lassen.",
        "**Geradeauslauf:** Zieht das Fahrzeug ohne Lenkeingriff zur Seite?",
        "**Vibrationen:** Treten sie in einem bestimmten Geschwindigkeitsbereich auf?",
        "**Alle vier Reifen:** Welches der oben genannten Muster lässt sich erkennen?",
      ],
    },
    { type: "heading", text: "Welche Wartungshistorie hilft?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand des letzten Reifenpositionswechsels",
        "Letzte Achsvermessung und dokumentierte Abweichungen",
        "Frühere Fahrwerksreparaturen oder harte Stöße durch Schlaglöcher/Bordsteine",
        "Verlauf von Reifendruckkontrollen, besonders bei wiederholt zu niedrigem Druck",
      ],
    },
    { type: "heading", text: "Reifenwartung dokumentieren" },
    { type: "paragraph", text: "Erfasse in CarCare Diary Reifenpositionswechsel, Druckkontrollen, Achsvermessungen und Reifenwechsel mit Datum, Kilometerstand und Notizen. Wenn du bei jeder Kontrolle das Verschleißmuster festhältst, lässt sich später nachvollziehen, wann die Veränderung aufgetreten ist." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "reifen-ungleichmaessig-abgefahren-ursachen",
  cta: {
    kind: "symptom",
    headline: "Reifenservice und Achsvermessungen festhalten",
    endHeadline: "Deine Reifenwartung an einem Ort",
    image: "log",
    subtitle: "Dokumentiere Verschleiß, Kilometerstand und Reparaturen übersichtlich.",
    endSubtitle: "Behalte frühere Prüfungen und auffällige Verschleißmuster im Blick.",
    imageAlt: "Reifenwartung und Achsvermessung in CarCare Diary protokollieren",
  },
  seo: {
    title: "Reifen ungleichmäßig abgefahren: Ursachen | CarCare Diary",
    description: "Reifen einseitig oder wellig abgefahren? Verschleißbilder verstehen, Luftdruck und Achsvermessung prüfen und Reifenwartung dokumentieren.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-are-my-tires-wearing-unevenly" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-are-my-tires-wearing-unevenly" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyAreMyTiresWearingUnevenlyDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
