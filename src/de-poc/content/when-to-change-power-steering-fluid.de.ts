import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-servolenkungsoel-wechseln";

const faqs = [
  {
    question: "Hat mein Auto überhaupt Servolenkungsöl?",
    answer: "Nur Fahrzeuge mit **hydraulischer** Lenkunterstützung benötigen Servolenkungsöl. Die elektrische Servolenkung (EPS) arbeitet ohne Hydraulikflüssigkeit. Suche nach einem gekennzeichneten Servolenkungsbehälter im Motorraum oder sieh in die Betriebsanleitung. Fehlen Behälter und entsprechender Wartungshinweis, hat dein Auto wahrscheinlich EPS.",
  },
  {
    question: "Wie oft sollte ich Servolenkungsöl wechseln?",
    answer: "Es gibt kein allgemeines Intervall. Viele Hersteller schreiben keinen regelmäßigen Wechsel vor. Manche Werkstätten empfehlen etwa 48.000 bis 80.000 km als Vorsichtsmaßnahme bei älteren Fahrzeugen. Häufig genügt die regelmäßige Zustandskontrolle; dunkel gewordenes oder verunreinigtes Öl sollte fachlich beurteilt werden.",
  },
  {
    question: "Welche Anzeichen sprechen für Probleme mit Servolenkungsöl?",
    answer: "Jaulen beim Lenken, eine deutlich schwerere Lenkung, stark nachgedunkelte oder verbrannt riechende Flüssigkeit, Schaum im Behälter und sichtbare Lecks. Diese Zeichen können auch auf Defekte an Pumpe, Dichtungen oder Lenkgetriebe hinweisen. Lass die Ursache überprüfen, statt nur das Öl zu wechseln.",
  },
  {
    question: "Kann ich Servolenkungsöl einfach nachfüllen?",
    answer: "Ist der Füllstand etwas niedrig, kann Nachfüllen mit der **vorgeschriebenen Flüssigkeit** sinnvoll sein. Ist das Öl stark verschmutzt, reicht frisches Öl auf altem Bestand möglicherweise nicht aus. Sinkt der Stand wiederholt, muss die Undichtigkeit gefunden und behoben werden.",
  },
  {
    question: "Was passiert, wenn der Flüssigkeitsstand sehr niedrig ist?",
    answer: "Eine hydraulische Servopumpe kann dann zu wenig geschmiert werden, schneller verschleißen und Schaden nehmen. Zugleich kann die Lenkunterstützung nachlassen. Ein deutlicher Verlust ist ein Grund, das Fahrzeug zeitnah überprüfen zu lassen, nicht nur regelmäßig nachzufüllen.",
  },
  {
    question: "Wie kann ich den Servolenkungs-Service festhalten?",
    answer: "Erfasse Datum, Kilometerstand, Ölzustand, Flüssigkeitsspezifikation und gegebenenfalls Reparaturen. CarCare Diary ermöglicht Wartungseinträge mit diesen Angaben und Notizen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Servolenkungsöl wechseln",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Wann sollte man Servolenkungsöl wechseln?",
    lede: "Wann ein Wechsel nötig ist, hängt stark vom Fahrzeug ab. Manche Hersteller nennen ein festes Wartungsintervall, andere empfehlen lediglich, Füllstand und Zustand zu kontrollieren und bei Bedarf zu handeln. **Prüfe zuerst, ob dein Auto überhaupt eine hydraulische Servolenkung besitzt.** Viele neuere Fahrzeuge haben eine elektrische Servolenkung, die kein Servolenkungsöl benötigt.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bei einer **elektrischen Servolenkung (EPS)** gibt es kein Hydrauliköl zum Wechseln. Bei einer **hydraulischen Servolenkung** hängt die Wartung vom Hersteller und vom Zustand der Flüssigkeit ab. Viele Modelle haben kein festes Wechselintervall. Dunkles, verbrannt riechendes oder verunreinigtes Öl sowie ungewöhnliche Lenkgeräusche sind ein Anlass zur Überprüfung. Maßgeblich ist die Betriebsanleitung.",
  },
  blocks: [
    { type: "heading", text: "Hydraulische und elektrische Servolenkung unterscheiden" },
    { type: "subheading", text: "Hydraulische Servolenkung (HPS)" },
    { type: "paragraph", text: "Eine meist vom Motorriemen angetriebene Pumpe erzeugt Hydraulikdruck, der das Lenken erleichtert. Das System hat einen Vorratsbehälter im Motorraum, Leitungen und hydraulische Komponenten. Füllstand und Zustand der Flüssigkeit müssen gelegentlich kontrolliert werden; je nach Fahrzeug kann ein Wechsel nötig sein. Bei neueren Fahrzeugen wird dieses System seltener eingesetzt." },
    { type: "subheading", text: "Elektrische Servolenkung (EPS)" },
    { type: "paragraph", text: "Ein Elektromotor unterstützt die Lenkung. Es gibt **keine Hydraulikpumpe und keinen Behälter für Servolenkungsöl**. Vor allem bei Fahrzeugen seit etwa den 2010er-Jahren ist EPS weit verbreitet. Wenn du unsicher bist, sieh in die Betriebsanleitung oder prüfe, ob ein entsprechend gekennzeichneter Behälter vorhanden ist." },
    { type: "heading", text: "Übliche Wartungsintervalle für Servolenkungsöl" },
    { type: "subheading", text: "Kein festes Wechselintervall" },
    { type: "paragraph", text: "Viele Hersteller sehen keinen regelmäßigen Austausch vor, sondern empfehlen nur, den Füllstand und den Zustand zu prüfen und bei Bedarf nachzufüllen. Servolenkungsöl altert normalerweise nicht so schnell wie Motoröl. Deshalb sollte man nicht pauschal ein Motorölintervall übertragen." },
    { type: "subheading", text: "Wechsel abhängig vom Zustand" },
    { type: "paragraph", text: "Ist die Flüssigkeit stark nachgedunkelt, riecht verbrannt oder enthält sichtbare Verunreinigungen, kann ein Wechsel bzw. eine fachgerechte Spülung sinnvoll sein. Der Zustand zählt dann mehr als der Kilometerstand. Altes oder verunreinigtes Öl kann Pumpe und Dichtungen stärker beanspruchen." },
    { type: "subheading", text: "Vorsorgliche Empfehlung einzelner Werkstätten" },
    { type: "paragraph", text: "Manche Werkstätten empfehlen bei älteren Fahrzeugen einen vorsorglichen Austausch nach etwa **48.000 bis 80.000 km** (30.000 bis 50.000 Meilen). **Das ist keine allgemeingültige Herstellervorgabe**, sondern eine mögliche Vorsichtsmaßnahme. Prüfe zuerst den Plan für dein Modell." },
    { type: "heading", text: "Warnzeichen: Wann die Servolenkung geprüft werden sollte" },
    { type: "paragraph", text: "Die Symptome können auf die Flüssigkeit hinweisen, aber auch auf Pumpe, Dichtungen oder Lenkgetriebe. Ein Ölwechsel allein behebt nicht automatisch die Ursache." },
    { type: "subheading", text: "Jaulen oder Brummen beim Lenken" },
    { type: "paragraph", text: "Ein hochfrequentes Jaulen oder tiefes Brummen aus dem Motorraum, besonders beim starken Einschlagen, kann auf zu wenig Flüssigkeit, Luft im System oder einen Defekt der Servopumpe hindeuten." },
    { type: "subheading", text: "Die Lenkung wird ungewöhnlich schwergängig" },
    { type: "paragraph", text: "Spürbar mehr Lenkkraft als gewohnt kann durch niedrigen Hydraulikdruck, eine defekte Pumpe oder andere Probleme im Lenksystem entstehen. **Eine plötzlich stark veränderte Lenkung ist sicherheitsrelevant und sollte umgehend geprüft werden.**" },
    { type: "subheading", text: "Sehr dunkles oder verbrannt riechendes Öl" },
    { type: "paragraph", text: "Je nach Spezifikation ist frische Flüssigkeit oft klar, bernsteinfarben oder rötlich. Eine sehr dunkelbraune Farbe oder deutlicher Brandgeruch kann ein Hinweis auf Alterung und Überhitzung sein. Farbe allein ist nicht bei jeder Flüssigkeit ein verlässlicher Indikator." },
    { type: "subheading", text: "Schaum oder Blasen im Vorratsbehälter" },
    { type: "paragraph", text: "Schaum weist häufig auf Luft im Hydraulikkreislauf hin, beispielsweise weil die Pumpe bei zu niedrigem Füllstand Luft ansaugt. Die Ursache muss untersucht werden; bloßes Nachfüllen reicht möglicherweise nicht." },
    { type: "subheading", text: "Sichtbare Undichtigkeiten" },
    { type: "paragraph", text: "Ölige Flecken unter dem Vorderwagen oder feuchte Stellen an Pumpe, Schläuchen, Vorratsbehälter und Lenkgetriebe können von einer undichten Leitung oder Dichtung stammen. Wiederkehrenden Flüssigkeitsverlust solltest du nicht durch ständiges Nachfüllen überdecken." },
    { type: "heading", text: "Was passiert, wenn die Wartung vernachlässigt wird?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Gealtertes oder verschmutztes Öl kann den Verschleiß an Pumpe und Dichtungen beschleunigen.",
        "Bei anhaltendem Flüssigkeitsverlust kann die Pumpe unzureichend geschmiert werden und ausfallen.",
        "Eine defekte Servopumpe oder ein beschädigtes Lenkgetriebe kann hohe Reparaturkosten verursachen.",
        "Eine schwergängige oder unzuverlässige Lenkunterstützung erschwert die Kontrolle über das Fahrzeug, insbesondere in kritischen Situationen.",
      ],
    },
    { type: "heading", text: "Servolenkungs-Service dokumentieren" },
    { type: "paragraph", text: "Mit CarCare Diary kannst du auch Kontrollen ohne Ölwechsel festhalten. Halte dabei fest:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum der Prüfung oder des Wechsels",
        "Kilometerstand",
        "Beobachteten Zustand: Füllstand, Farbe, Geruch",
        "Verwendete Flüssigkeit und **exakte Herstellerspezifikation**",
        "Geräusche, Undichtigkeiten und gleichzeitig durchgeführte Reparaturen",
      ],
    },
    { type: "paragraph", text: "So bleibt nachvollziehbar, wann das System zuletzt geprüft wurde und ob sich Auffälligkeiten wiederholen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-servolenkungsoel-wechseln",
  cta: {
    kind: "interval",
    headline: "Servolenkungs-Service einfach dokumentieren",
    endHeadline: "Alle Arbeiten an der Servolenkung an einem Ort",
    image: "log",
    subtitle: "Halte Prüfungen, Ölwechsel und Auffälligkeiten mit Datum und Kilometerstand fest.",
    endSubtitle: "Bewahre die Servicehistorie deines Autos übersichtlich auf.",
    imageAlt: "CarCare Diary: Wartungseintrag zur Servolenkung",
  },
  seo: {
    title: "Servolenkungsöl wechseln: Wann und welche Anzeichen? | CarCare Diary",
    description: "Wann muss Servolenkungsöl gewechselt werden? Erfahre, ob dein Auto überhaupt Hydrauliköl benötigt, welche Warnzeichen wichtig sind und wie du den Service dokumentierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-power-steering-fluid" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-power-steering-fluid" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToChangePowerSteeringFluidDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
