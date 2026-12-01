import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-bremsfluessigkeit-wechseln";

const faqs = [
  {
    question: "Wie oft sollte man Bremsflüssigkeit wechseln?",
    answer: "Viele Hersteller empfehlen ungefähr alle zwei Jahre - unabhängig vom Kilometerstand. Je nach Fahrzeug und Flüssigkeit kann das Intervall anders ausfallen. Ausschlaggebend sind die Herstellerangaben.",
  },
  {
    question: "Warum muss Bremsflüssigkeit gewechselt werden?",
    answer: "Glykolbasierte Bremsflüssigkeiten wie DOT 3, DOT 4 und DOT 5.1 nehmen Feuchtigkeit auf. Dadurch sinkt der Siedepunkt. Bei starker Belastung kann sich Dampf bilden, das Pedal wird weich und die Bremswirkung kann deutlich nachlassen. Frische Flüssigkeit schützt vor diesem Risiko.",
  },
  {
    question: "Woran erkennt man, dass Bremsflüssigkeit gewechselt werden muss?",
    answer: "Mögliche Hinweise sind ein schwammiges Pedal, eine Bremswarnleuchte, deutlich dunkle Flüssigkeit oder ein verändertes Bremsgefühl. Die Farbe ist nur ein grober Hinweis. **Bei spürbar schlechter Bremswirkung sofort anhalten und die Anlage prüfen lassen.**",
  },
  {
    question: "Kann man Bremsflüssigkeit selbst kontrollieren?",
    answer: "Bei vielen Fahrzeugen kannst du den Stand im meist durchsichtigen Vorratsbehälter im Motorraum ablesen. Eine Sichtkontrolle der Farbe ist möglich; den genauen Wassergehalt kann nur eine geeignete Messung bestimmen. Beachte die Hinweise in der Betriebsanleitung und öffne das System nicht unbedacht.",
  },
  {
    question: "Ist das Fahren mit alter Bremsflüssigkeit sicher?",
    answer: "Gealterte Flüssigkeit erhöht das Risiko bei starker oder wiederholter Bremsbelastung, etwa auf langen Bergabfahrten oder beim Ziehen eines Anhängers. Ein niedrig gewordener Siedepunkt kann zu Dampfblasen und stark verminderter Bremswirkung führen. Verschiebe den empfohlenen Wechsel nicht unnötig.",
  },
  {
    question: "Wie behalte ich den nächsten Bremsflüssigkeitswechsel im Blick?",
    answer: "Dokumentiere das Datum, die verwendete DOT-Spezifikation und mögliche Hinweise der Werkstatt. Mit CarCare Diary kannst du den Service speichern und eine Erinnerung nach dem passenden Zeitintervall einstellen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Bremsflüssigkeit wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Bremsflüssigkeit wechseln: Wann ist es Zeit?",
    lede: "Der Wechsel der Bremsflüssigkeit richtet sich bei vielen Fahrzeugen vor allem nach **der Zeit, nicht nach dem Kilometerstand**. Übliche Bremsflüssigkeiten nehmen mit der Zeit Feuchtigkeit auf - auch dann, wenn das Auto wenig gefahren wird. Mit steigendem Wassergehalt sinkt der Siedepunkt. Bei hoher Bremsbelastung kann das die Bremswirkung gefährlich beeinträchtigen. Häufig ist ein Wechsel **alle zwei Jahre** vorgesehen; ausschlaggebend ist aber der Wartungsplan deines Fahrzeugs.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bei vielen Fahrzeugen empfiehlt der Hersteller einen Bremsflüssigkeitswechsel **etwa alle zwei Jahre**, unabhängig von der Laufleistung. Der genaue Zeitraum und die zulässige Flüssigkeit hängen vom Fahrzeug ab. Lies die Betriebsanleitung, denn die Bremsanlage ist sicherheitskritisch.",
  },
  blocks: [
    { type: "heading", text: "Warum Bremsflüssigkeit nach Zeit gewechselt wird" },
    { type: "paragraph", text: "Die meisten verbreiteten Bremsflüssigkeiten auf Glykolbasis (**DOT 3, DOT 4 und DOT 5.1**) sind *hygroskopisch*: Sie nehmen mit der Zeit Feuchtigkeit auf, unter anderem durch mikroskopisch kleine Durchlässigkeiten in Schläuchen und Dichtungen. Das passiert auch bei einem Fahrzeug, das monatelang steht." },
    { type: "paragraph", text: "Mit zunehmendem Wasseranteil sinkt der Siedepunkt. Bei normaler, leichter Bremsbelastung fällt das möglicherweise kaum auf. Bei langen Bergabfahrten, Anhängerbetrieb oder wiederholtem starkem Bremsen kann die Flüssigkeit dagegen so heiß werden, dass sich Dampf bildet. Anders als Flüssigkeit lässt sich Dampf zusammendrücken - das Bremspedal kann weich werden und die Bremswirkung nachlassen. **Das ist eine akute Gefahr.**" },
    { type: "heading", text: "Übliche Wechselintervalle" },
    { type: "subheading", text: "Bei vielen Fahrzeugen: alle zwei Jahre" },
    { type: "paragraph", text: "Zahlreiche europäische und japanische Hersteller sehen ungefähr zwei Jahre vor, unabhängig von der Fahrleistung. Manche Hersteller geben andere Intervalle oder Prüfverfahren an. Prüfe deshalb immer die konkrete Herstellervorgabe." },
    { type: "subheading", text: "Sportliche Nutzung oder hohe thermische Belastung: häufiger" },
    { type: "paragraph", text: "Rennstrecke, lange Gebirgsabfahrten, häufiges Ziehen schwerer Anhänger oder anspruchsvoller gewerblicher Einsatz erhöhen die Wärmebelastung. Unter solchen Bedingungen kann ein jährlicher oder noch häufigerer Wechsel nötig sein." },
    { type: "subheading", text: "Spezialflüssigkeiten: Herstellerangaben beachten" },
    { type: "paragraph", text: "Silikonbasierte **DOT-5-Bremsflüssigkeit** unterscheidet sich von den üblichen glykolbasierten Varianten und nimmt nicht wie diese Wasser aus der Luft auf. Sie ist **nicht beliebig mit DOT 3, DOT 4 oder DOT 5.1 austauschbar**. Verwende ausschließlich die für dein Bremssystem freigegebene Spezifikation." },
    { type: "heading", text: "Anzeichen, dass die Bremsflüssigkeit früher geprüft werden sollte" },
    { type: "subheading", text: "Weiches oder schwammiges Bremspedal" },
    { type: "paragraph", text: "Vor allem nach längerem kräftigen Bremsen kann ein nachgiebiges Pedal auf ein Problem mit der hydraulischen Anlage hinweisen, etwa durch überhitzte Flüssigkeit. Die Ursache muss überprüft werden." },
    { type: "subheading", text: "Längerer Pedalweg" },
    { type: "paragraph", text: "Wenn du das Bremspedal deutlich weiter durchdrücken musst als früher, kann dies an der Flüssigkeit, abgenutzten Bremsbelägen oder einem anderen Defekt liegen. Lass die Bremsen kontrollieren." },
    { type: "subheading", text: "ABS- oder Bremswarnleuchte leuchtet" },
    { type: "paragraph", text: "Eine Warnleuchte kann auf einen niedrigen Flüssigkeitsstand oder einen Systemfehler hinweisen. Zusammen mit verändertem Pedalgefühl ist eine zügige fachliche Prüfung besonders wichtig." },
    { type: "subheading", text: "Bremsflüssigkeit ist sehr dunkel" },
    { type: "paragraph", text: "Frische Bremsflüssigkeit ist häufig klar bis hellgelb. Stark bräunliche oder schwarze Flüssigkeit kann verschmutzt oder gealtert sein. **Die Farbe allein misst den Wassergehalt nicht zuverlässig** - eine geeignete Prüfung ist genauer." },
    { type: "subheading", text: "Die Bremswirkung fühlt sich verändert an" },
    { type: "paragraph", text: "Weniger Bremsbiss, längere Bremswege oder auffällige Rückmeldungen am Pedal sollten immer untersucht werden, unabhängig davon, wann zuletzt gewechselt wurde." },
    { type: "paragraph", text: "**Sicherheitswarnung:** Wenn das Pedal fast bis zum Boden durchfällt oder die Bremse unzuverlässig wirkt, **fahre nicht weiter**. Halte sicher an und lass das Fahrzeug fachgerecht prüfen." },
    { type: "heading", text: "Was passiert, wenn man den Wechsel zu lange aufschiebt?" },
    { type: "paragraph", text: "Die Risiken betreffen vor allem die Sicherheit, nicht nur die Lebensdauer einzelner Bauteile:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Nachlassende Bremswirkung bei langer oder starker Belastung (*Fading*)",
        "Unsicheres Bremsverhalten in Notsituationen",
        "Beschleunigte Korrosion von Bremssätteln und Hauptbremszylinder durch Feuchtigkeit",
        "Mögliche Funktionsstörungen an hydraulischen ABS-Komponenten",
        "Im Extremfall weitgehender Ausfall der Bremswirkung bei hoher Temperatur",
      ],
    },
    { type: "paragraph", text: "Ein Bremsflüssigkeitswechsel ist im Verhältnis zum möglichen Risiko ein vergleichsweise kleiner Service und sollte nicht als optional behandelt werden." },
    { type: "heading", text: "Bremsflüssigkeitswechsel dokumentieren" },
    { type: "paragraph", text: "Da der Wechsel überwiegend nach Zeit erfolgt, ist das **Datum** entscheidend. Halte fest:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des letzten Wechsels",
        "Verwendete Bremsflüssigkeit, zum Beispiel DOT 4 oder DOT 5.1",
        "Beobachtungen zum Pedalgefühl oder Hinweise aus der Werkstatt",
      ],
    },
    { type: "paragraph", text: "In CarCare Diary kannst du den Wechsel als Bremsenwartung eintragen und eine datumsbasierte Erinnerung für das nächste Herstellerintervall einstellen. So musst du dir den letzten Termin nicht merken." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-bremsfluessigkeit-wechseln",
  cta: {
    kind: "interval",
    headline: "Vergiss den nächsten Bremsflüssigkeitswechsel nicht",
    endHeadline: "Bremsenwartung zuverlässig nachverfolgen",
    image: "log",
    subtitle: "Halte Bremsenwartungen fest und stelle Erinnerungen nach Datum ein.",
    endSubtitle: "Servicehistorie und anstehende Wartungstermine auf deinem Smartphone im Blick behalten.",
    imageAlt: "CarCare Diary: Bremsenwartung dokumentieren",
  },
  seo: {
    title: "Bremsflüssigkeit wechseln: Intervalle, Warnzeichen, Sicherheit | CarCare Diary",
    description: "Wie oft muss man Bremsflüssigkeit wechseln? Erfahre, warum meist das Alter statt der Kilometer zählt, welche Anzeichen wichtig sind und wie du den Wechsel notierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-brake-fluid" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-brake-fluid" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToChangeBrakeFluidDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
