import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-reifen-position-wechseln";

const faqs = [
  {
    question: "Wie oft sollte man Reifen umstecken?",
    answer: "Viele Hersteller empfehlen etwa alle **8.000–12.000 km (5.000–7.500 Meilen)** oder zusammen mit einem Ölwechsel, sofern dessen Intervall in diesem Bereich liegt. Manche Reifen und Fahrzeuge benötigen andere Abstände. Bei Allradantrieb kann ein häufigerer Positionswechsel helfen, die Profiltiefen anzugleichen. Maßgeblich sind die Angaben von Fahrzeug- und Reifenhersteller.",
  },
  {
    question: "Warum ist ein regelmäßiger Reifenpositionswechsel wichtig?",
    answer: "Die Radpositionen beanspruchen Reifen unterschiedlich: Bei Frontantrieb oft stärker vorn, bei Heckantrieb stärker hinten. Ungleichmäßiger Abrieb kann Lebensdauer und Fahrverhalten beeinträchtigen. Ein passender Positionswechsel verteilt die Beanspruchung besser über den gesamten Satz.",
  },
  {
    question: "Welches Tauschschema ist richtig?",
    answer: "Das hängt von Antrieb und Reifenart ab. Bei Frontantrieb wird häufig ein vorwärts gekreuztes Schema verwendet: vorn gerade nach hinten, hinten über Kreuz nach vorn. Bei Heck- und Allradantrieb ist häufig ein rückwärts gekreuztes Schema üblich, bei dem die Hinterreifen gerade nach vorn und die Vorderreifen über Kreuz nach hinten kommen. Auch ein X-Schema ist möglich. **Laufrichtungsgebundene Reifen** dürfen üblicherweise nur auf derselben Fahrzeugseite zwischen vorn und hinten wechseln. Das passende Schema steht in der Betriebsanleitung beziehungsweise beim Reifenhersteller.",
  },
  {
    question: "Merkt man beim Fahren, dass die Reifen umgesteckt werden sollten?",
    answer: "Manchmal zeigen Vibrationen bei Autobahntempo, sichtbare Profilunterschiede oder leichtes Ziehen zur Seite einen ungleichmäßigen Abrieb. Solche Symptome können aber auch auf Unwucht oder Achsfehler hindeuten. Viele Reifen brauchen den Positionswechsel schon vor sichtbaren Problemen. Deshalb besser dem empfohlenen Intervall folgen.",
  },
  {
    question: "Muss eine Werkstatt die Reifen umstecken?",
    answer: "Ein Reifenfachbetrieb, eine Werkstatt oder ein Autohaus kann das übernehmen; manche Ölwechselservices bieten es zusätzlich an. Mit geeignetem Werkzeug und einer sicheren Hebevorrichtung ist es auch privat möglich. Das korrekte Schema für Antrieb und Reifen muss dabei eingehalten werden.",
  },
  {
    question: "Wie dokumentiere ich Reifenpositionswechsel?",
    answer: "Erfasse Datum und Kilometerstand sowie bei Bedarf das Tauschschema und Beobachtungen zum Profil. So erkennst du, wann der nächste Termin ansteht. In CarCare Diary kannst du den Positionswechsel als Reifenservice speichern und einen kilometerbasierten Wartungshinweis einrichten.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Reifen umstecken",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man die Reifen zwischen den Positionen tauschen?",
    lede: "Beim regelmäßigen Umstecken werden die Reifen zwischen Vorder- und Hinterachse beziehungsweise zwischen den Radpositionen getauscht, damit sie gleichmäßiger verschleißen. Bei Fahrzeugen mit Frontantrieb übernehmen die Vorderreifen sowohl das Lenken als auch einen großen Teil der Brems- und Antriebskräfte und nutzen sich deshalb häufig schneller ab. Durch den Positionswechsel kann der gesamte Reifensatz länger gleichmäßig genutzt werden. Viele Hersteller nennen etwa **8.000–12.000 km (5.000–7.500 Meilen)**, doch das richtige Intervall und Tauschschema hängen vom Fahrzeug, Antrieb und Reifen ab.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Als grober Richtwert gilt ein Reifenpositionswechsel alle **8.000–12.000 km**, bei passenden Intervallen auch zusammen mit dem Ölwechsel. Bei Allradantrieb kann ein häufigerer Wechsel sinnvoll sein, um Unterschiede im Abrollumfang klein zu halten. Entscheidend sind die Herstellerangaben und die Bauart der Reifen. Ein Reifenpositionswechsel ist **nicht** dasselbe wie der saisonale Wechsel zwischen Sommer- und Winterreifen.",
  },
  blocks: [
    { type: "heading", text: "Warum ein Positionswechsel sinnvoll ist" },
    { type: "paragraph", text: "Reifen nutzen sich nicht an allen Radpositionen gleich schnell ab. Radlast, Gewichtsverteilung, Lenkbewegungen und Antrieb beeinflussen die Beanspruchung. Beim Umstecken übernehmen die Reifen andere Aufgaben, sodass sich der Verschleiß besser über alle vier verteilt." },
    { type: "paragraph", text: "Der praktische Vorteil: Der komplette Reifensatz kann länger genutzt werden. Große Unterschiede in der Profiltiefe können auch das Fahrverhalten beeinflussen. Ein Reifen mit deutlich weniger Profil als der andere auf derselben Achse kann beim Bremsen oder auf nasser Straße anders reagieren." },
    { type: "heading", text: "Wie der Antrieb das Reifenprofil beeinflusst" },
    {
      type: "table",
      headers: ["Antrieb", "Typisches Verschleißbild", "Warum?"],
      rows: [
        ["**Frontantrieb (FWD)**", "Vorderreifen verschleißen schneller", "Die Vorderräder lenken, übertragen Antriebskraft und nehmen einen großen Teil der Bremskräfte auf."],
        ["**Heckantrieb (RWD)**", "Hinterreifen verschleißen schneller", "Die Hinterräder übertragen die Motorleistung auf die Straße, besonders beim Beschleunigen. Sportliche Fahrweise verstärkt den Effekt."],
        ["**Allradantrieb (AWD/4WD)**", "Verschleiß kann alle vier Reifen unterschiedlich betreffen", "Die Kraft verteilt sich auf mehrere Achsen. Schon kleinere Unterschiede bei der Profiltiefe können je nach System den Antriebsstrang belasten. Ein gleichmäßiger Reifenzustand ist besonders wichtig."],
      ],
    },
    { type: "heading", text: "Anzeichen, dass die Reifen früher umgesteckt oder geprüft werden sollten" },
    { type: "paragraph", text: "Ein Kilometerintervall ist verlässlicher, als auf Symptome zu warten. Folgende Zeichen können aber darauf hinweisen, dass der Verschleiß bereits ungleichmäßig ist:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Sichtbar unterschiedliche Profiltiefe:** Vergleiche alle vier Reifen. Wenn einige deutlich weniger Profil haben, sollten Reifendruck, Achsgeometrie und mögliche Umsteckoptionen geprüft werden.",
        "**Vibrationen bei höherem Tempo:** Unregelmäßiger Abrieb kann zu Schwingungen führen. Auch eine Unwucht ist möglich; beides kann ein Reifenfachbetrieb beurteilen.",
        "**Fahrzeug zieht zur Seite:** Ziehen ohne Lenkeingriff kann auf Reifenunterschiede oder eine fehlerhafte Achseinstellung hinweisen. Prüfen lassen, statt nur umzustecken.",
        "**Brummen oder Dröhnen eines Reifens:** Ein mit der Geschwindigkeit zunehmendes Geräusch kann von ungleichmäßiger, welliger Abnutzung kommen.",
        "**Sägezahn- oder Auswaschungsverschleiß:** Solche Muster können auf überschrittene Wechselintervalle, falsche Achsgeometrie oder Fahrwerksprobleme hindeuten. Ursache ermitteln und erst dann die Reifen sinnvoll umsetzen.",
      ],
    },
    { type: "heading", text: "Was passiert, wenn man nie umsteckt?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Die stärker belasteten Reifen sind deutlich früher abgefahren; dann müssen möglicherweise zwei Reifen ersetzt werden, obwohl die anderen noch gut sind.",
        "Die gesamte nutzbare Lebensdauer des Reifensatzes kann sinken.",
        "Größere Profilunterschiede können das Fahrverhalten verschlechtern.",
        "Bei Allradfahrzeugen können große Unterschiede des Abrollumfangs den Antriebsstrang belasten.",
        "Die am stärksten abgenutzten Reifen haben bei Nässe weniger Reserven.",
      ],
    },
    { type: "heading", text: "Beim Positionswechsel immer den Reifendruck prüfen" },
    { type: "paragraph", text: "Das Umstecken ist ein guter Zeitpunkt, den Druck aller vier Reifen zu kontrollieren. Zu wenig Druck lässt die Reifenschultern stärker verschleißen, zu hoher Druck kann den Abrieb in der Laufflächenmitte erhöhen." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Reifendruck bei kalten Reifen** messen, möglichst vor der Fahrt.",
        "Die Angabe am Fahrzeugaufkleber, meist im Türrahmen, oder in der Betriebsanleitung verwenden; die Zahl auf der Reifenflanke ist nicht der empfohlene Betriebsdruck.",
        "Den Druck des Reserverads, sofern vorhanden, ebenfalls prüfen.",
      ],
    },
    { type: "heading", text: "Reifenpositionswechsel dokumentieren" },
    { type: "paragraph", text: "Notiere jeden Wechsel zusammen mit dem Kilometerstand. Dann lässt sich der nächste Termin ohne Schätzen planen. CarCare Diary ermöglicht Wartungseinträge für Reifen mit Datum, Kilometerstand und Notizen; je nach Einrichtung kann ein kilometerabhängiges Wartungsintervall hinterlegt werden." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Positionswechsels",
        "Kilometerstand bei der Durchführung",
        "Verwendetes Tauschschema, sofern bekannt, als Hinweis für die nächste Werkstatt",
        "Beobachtungen zur Profiltiefe, zum Reifendruck und zu ungleichmäßigem Abrieb",
      ],
    },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-reifen-position-wechseln",
  cta: {
    kind: "interval",
    headline: "Reifenpositionswechsel mit Kilometerstand erfassen",
    endHeadline: "Deine Reifenwechsel-Historie an einem Ort",
    image: "log",
    subtitle: "Dokumentiere jeden Wechsel und behalte den nächsten Wartungstermin im Blick.",
    endSubtitle: "Datum, Kilometerstand und Wartungsnotizen für jedes Fahrzeug übersichtlich speichern.",
    imageAlt: "Reifenservice mit Kilometerstand in CarCare Diary erfassen",
  },
  seo: {
    title: "Reifen umstecken: Wann und wie oft? | CarCare Diary",
    description: "Reifen regelmäßig zwischen den Radpositionen tauschen: Intervalle, Antriebsarten, Verschleißzeichen und Dokumentation im Überblick.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-rotate-tires" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-rotate-tires" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whenToRotateTiresDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
