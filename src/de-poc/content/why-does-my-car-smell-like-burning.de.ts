import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/brandgeruch-im-auto-ursachen";

const faqs = [
  {
    question: "Ist Brandgeruch nach starkem Bremsen normal?",
    answer: "Ein kurzer heißer Geruch nach langem, starkem Bremsen, etwa auf einer steilen Bergabfahrt, kommt durch die Wärme von Belägen und Scheiben vor und sollte nach dem Abkühlen verschwinden. Entsteht der Geruch bei normalem Bremsen oder zusammen mit Ziehen, ungewöhnlichen Geräuschen oder geringerer Bremswirkung, müssen die Bremsen geprüft werden.",
  },
  {
    question: "Kann ein festsitzender Bremssattel Brandgeruch verursachen?",
    answer: "Ja. Bleibt ein Bremssattel hängen, liegt der Belag auch ohne Bremsbetätigung an der Scheibe an. Dauernde Reibung erzeugt hohe Temperaturen. Das Rad kann nach der Fahrt sehr warm sein; **nicht anfassen, um die Temperatur zu testen**. Der Fehler verschleißt die Bremse und kann die Bremsleistung beeinträchtigen. Zeitnah prüfen lassen.",
  },
  {
    question: "Kann durch ein Ölleck ein Fahrzeugbrand entstehen?",
    answer: "Theoretisch ja. Tropft Öl auf eine ausreichend heiße Stelle, etwa den Abgaskrümmer, kann es sich entzünden. Bei kleinsten Schwitzstellen ist das selten, bei größeren Lecks nahe heißen Abgasteilen jedoch ein reales Risiko. Solche Undichtigkeiten sollten zeitnah behoben werden.",
  },
  {
    question: "Wie riecht ein verbrennender Keilrippenriemen?",
    answer: "Ein rutschender oder heiß werdender Antriebsriemen kann scharf und stechend nach verbranntem Gummi riechen. Oft ist der Geruch unter der Motorhaube oder kurz nach dem Abstellen am stärksten. Der Riemen sollte auf Verglasung, Risse oder Ausfransen und das Antriebssystem auf Fehler geprüft werden.",
  },
  {
    question: "Ist Brandgeruch bei einem Neuwagen normal?",
    answer: "Bei neuen oder frisch gewarteten Fahrzeugen können anfangs Ölreste, Fett oder Schutzbeschichtungen an warmen Bauteilen ausdünsten beziehungsweise abbrennen. Das sollte nach einigen Fahrten nachlassen. Hält es länger an oder wird stärker, sollten Öllecks und falsch verlegte Schläuche oder Kabel ausgeschlossen werden.",
  },
  {
    question: "Wie dokumentiere ich Brandgeruch und Reparaturen?",
    answer: "Erfasse Datum, Kilometerstand, Geruchsart, Situation des Auftretens und die spätere Ursache oder Reparatur. CarCare Diary unterstützt Notizen zu Wartungseinträgen, damit Symptome und Nacharbeiten pro Fahrzeug nachvollziehbar bleiben.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Brandgeruch im Auto",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum riecht es im Auto verbrannt?",
    lede: "Ein Brandgeruch kann von etwas relativ Harmlosem kommen, etwa einem Plastikteil am heißen Auspuff. Er kann aber auch auf eine gefährliche Ursache hinweisen, beispielsweise einen elektrischen Defekt, Öl auf heißen Motorteilen oder überhitzte Bremsen. Ob der Geruch nach Öl, Gummi, Kunststoff oder scharf elektrisch riecht und wann er auftritt, hilft bei der Eingrenzung. **Starker Brandgeruch, Rauch oder Warnleuchten dürfen nicht ignoriert werden.**",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Diese Übersicht ist keine Ferndiagnose. Bei starkem Brandgeruch, sichtbarem Rauch oder Warnleuchten halte an, sobald das sicher möglich ist, schalte den Motor ab und lass das Fahrzeug fachlich prüfen.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "Häufige Ursachen sind **Öl auf heißen Motorteilen, ein durchrutschender Riemen, abgenutzte Bremsbeläge oder ein festsitzender Bremssattel, eine überlastete Kupplung, elektrische Fehler oder Fremdkörper am Auspuff**. Art und Zeitpunkt des Geruchs liefern Hinweise. Bei starkem Geruch, Rauch oder Warnleuchten ist umgehende Prüfung nötig.",
  },
  blocks: [
    { type: "heading", text: "Häufige Brandgerüche und mögliche Ursachen" },
    { type: "subheading", text: "Geruch nach verbranntem Öl" },
    { type: "paragraph", text: "Mögliche Ursachen:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Auslaufendes Öl tropft auf heiße Auspuffteile oder den Motorblock.",
        "Die Ventildeckeldichtung lässt Öl in Richtung Abgaskrümmer austreten.",
        "Eine undichte Ölwannendichtung lässt Öl auf heiße Bauteile darunter gelangen.",
      ],
    },
    {
      type: "links",
      intro: "Weiterlesen:",
      links: [
        { label: "Warum verliert mein Auto Motoröl?", href: "/de/blog/oelverlust-auto-ursachen" },
      ],
    },
    { type: "subheading", text: "Geruch nach verbranntem Gummi" },
    { type: "paragraph", text: "Mögliche Ursachen:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Durchrutschender oder verschlissener Keilrippen- beziehungsweise Antriebsriemen",
        "Gummischlauch oder Isolierung liegt an einem heißen Bauteil an",
        "Durchdrehende oder blockierende Reifen beim starken Bremsen/Beschleunigen",
        "Abgenutzte oder festsitzende Bremsbeläge reiben dauerhaft an den Scheiben",
      ],
    },
    {
      type: "links",
      intro: "Weiterlesen:",
      links: [
        { label: "Wann sollte man den Keilrippenriemen wechseln?", href: "/de/blog/wann-keilrippenriemen-wechseln" },
      ],
    },
    { type: "subheading", text: "Geruch nach verbranntem Kunststoff oder Elektrik" },
    { type: "paragraph", text: "Mögliche Ursachen:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Plastiktüte oder Verpackungsreste am Auspuff",
        "Kurzschluss oder überlastete Leitung",
        "Überhitztes elektrisches Bauteil oder defekte Sicherung",
        "Schmelzende Kabelisolierung durch Hitze oder einen Defekt",
      ],
    },
    { type: "paragraph", text: "Ein andauernder stechender elektrischer Geruch ist ein Warnsignal für mögliche Brandgefahr. Ist er stark oder zeigt der Sicherungskasten Hitzespuren, das Fahrzeug nicht weiter betreiben und prüfen lassen." },
    { type: "subheading", text: "Überhitzte Bremsen oder Kupplung" },
    { type: "paragraph", text: "Mögliche Ursachen:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Längeres starkes Bremsen an einer langen Gefällstrecke (Geruch kann nach dem Abkühlen verschwinden)",
        "Festsitzender Bremssattel oder nicht vollständig gelöste Feststellbremse",
        "Bis auf die Metallträgerplatte abgefahrene Bremsbeläge",
        "Durchrutschende Kupplung bei Schaltgetriebe",
      ],
    },
    {
      type: "links",
      intro: "Weiterlesen:",
      links: [
        { label: "Wann müssen Bremsbeläge gewechselt werden?", href: "/de/blog/wann-bremsbelaege-wechseln" },
      ],
    },
    { type: "heading", text: "Wann du anhalten solltest" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Sichtbarer Rauch aus Motorraum, Bremsen oder Rädern",
        "Anhaltender stechender oder elektrischer Brandgeruch",
        "Jede gleichzeitig aufleuchtende Warnlampe",
        "Weiche Bremsen, einseitiges Ziehen oder starker Bremsengeruch bei normaler Fahrt",
        "Temperaturwarnung: Auch ein überhitzender Motor kann Brandgeruch verursachen",
      ],
    },
    { type: "heading", text: "Was zunächst prüfen?" },
    { type: "paragraph", text: "Nur wenn das gefahrlos möglich ist und heiße Bauteile nicht berührt werden:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Sichtbare Ölspuren an Motor und Abgasanlage beachten",
        "Keilrippenriemen auf glänzende Stellen, Risse oder ausgefranste Kanten prüfen lassen",
        "Beobachten, ob der Geruch beim Bremsen oder ohne Bremsen auftritt",
        "Sichtbare Kunststoffreste oder Laub nahe der Abgasanlage beachten",
        "Aufleuchtende Warnlampen feststellen",
      ],
    },
    { type: "heading", text: "Was die Wartungshistorie verraten kann" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Bekannte Öllecks und frühere Abdichtungsreparaturen",
        "Letzte Prüfung oder letzter Austausch des Keilrippenriemens",
        "Letzter Bremsenservice, Belagdicke und Zustand des Bremssattels",
        "Frühere Elektrikprobleme oder Sicherungswechsel",
      ],
    },
    { type: "heading", text: "Brandgeruch und Reparaturen dokumentieren" },
    { type: "paragraph", text: "Notiere, wie der Geruch war, unter welchen Bedingungen er auftrat und was bei einer späteren Untersuchung gefunden wurde. In CarCare Diary lassen sich Symptome, Befunde und Reparaturen mit Datum, Kilometerstand und Notizen festhalten. So hat die Werkstatt bei wiederkehrenden Problemen mehr Kontext." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "brandgeruch-im-auto-ursachen",
  cta: {
    kind: "symptom",
    headline: "Reparaturen und Wartung dokumentieren",
    endHeadline: "Jede Reparatur nachvollziehbar festhalten",
    image: "log",
    subtitle: "Halte Symptome, Werkstattbefunde und durchgeführte Arbeiten in deiner Fahrzeughistorie fest.",
    endSubtitle: "Alle Werkstattarbeiten und Beobachtungen übersichtlich an einem Ort.",
    imageAlt: "Fahrzeugreparaturen und Beobachtungen in CarCare Diary erfassen",
  },
  seo: {
    title: "Brandgeruch im Auto: Ursachen und Warnzeichen | CarCare Diary",
    description: "Auto riecht verbrannt? Ursachen von Öl und Keilrippenriemen bis Bremsen und Elektrik sowie Hinweise, wann du anhalten solltest.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-smell-like-burning" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-smell-like-burning" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyDoesMyCarSmellLikeBurningDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
