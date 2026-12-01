import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-klimaanlage-warten-wann";

const faqs = [
  {
    question: "Wie oft sollte eine Auto-Klimaanlage gewartet werden?",
    answer: "Es gibt kein für alle Fahrzeuge geltendes Intervall wie beim Ölwechsel. Hersteller können regelmäßige Prüfungen oder Kontrollen bei großen Inspektionen vorsehen. Viele Fahrer lassen das System erst prüfen, wenn die Leistung nachlässt. Gerade in heißen Regionen ist eine Kontrolle vor dem Sommer sinnvoll, wenn die Kühlung bereits in der vorherigen Saison grenzwertig war.",
  },
  {
    question: "Muss man regelmäßig Kältemittel nachfüllen?",
    answer: "Eine intakte Klimaanlage ist ein geschlossener Kreislauf und verbraucht kein Kältemittel wie Kraftstoff. Wenn die Kühlung nach einer Befüllung kurzzeitig besser wird, ist möglicherweise Kältemittel über eine undichte Stelle verloren gegangen. Reines Nachfüllen beseitigt das Leck nicht. Wegen der Umweltvorschriften und der nötigen Spezialgeräte sollte Kältemittel von geschultem Fachpersonal gehandhabt werden.",
  },
  {
    question: "Was macht der Innenraumfilter, und beeinflusst er die Kühlung?",
    answer: "Der Innenraumfilter reinigt die Luft für Heizung und Klimaanlage. Ist er stark zugesetzt, strömt deutlich weniger Luft durch die Düsen und die Kühlwirkung wirkt schwächer. Ein Filterwechsel gehört deshalb zu den ersten und günstigsten Prüfungen. Als grobe Orientierung gelten etwa **19.000–24.000 km (12.000–15.000 Meilen) oder jährlich**; bei hoher Staubbelastung früher. Die Vorgaben des Fahrzeugs haben Vorrang.",
  },
  {
    question: "Warum riecht die Auto-Klimaanlage muffig?",
    answer: "Auf dem kalten Verdampfer kann sich Feuchtigkeit sammeln, auf der sich Mikroorganismen ansiedeln. Lässt du den Lüfter vor dem Abstellen einige Minuten ohne eingeschaltete Kühlung laufen, kann der Verdampfer besser trocknen. Ein neuer Innenraumfilter oder eine geeignete Reinigung kann helfen. Bleibt der Geruch, sollte das System professionell geprüft werden.",
  },
  {
    question: "Kann ich Kältemittel selbst nachfüllen?",
    answer: "In manchen Ländern werden DIY-Nachfüllsets angeboten. Sie beheben jedoch keine Lecks, messen die korrekte Kältemittelmenge oft nicht ausreichend genau und sind nicht für jedes System geeignet. Ein professioneller Service kann Kältemittel absaugen, die Anlage prüfen, Lecks suchen und nach Herstellervorgaben befüllen. Eine fachgerechte Werkstattprüfung ist vorzuziehen.",
  },
  {
    question: "Wie halte ich Klimaanlagenservice fest?",
    answer: "Notiere Datum, Kilometerstand und die ausgeführten Arbeiten, etwa Filterwechsel, Prüfung, Befüllung oder Kompressorreparatur. Auch die ursprünglichen Symptome und das Ergebnis sind für spätere Diagnosen nützlich. In CarCare Diary lassen sich diese Angaben als Wartungseintrag pro Fahrzeug speichern.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Klimaanlage warten",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man die Klimaanlage im Auto warten lassen?",
    lede: "Eine Wartung der Auto-Klimaanlage ist vor allem dann sinnvoll, wenn sie schlechter kühlt, unangenehm riecht, nur wenig Luft aus den Düsen kommt oder ungewöhnliche Geräusche auftreten. Manche Fahrer lassen das System vorsorglich vor dem Sommer prüfen. Bevor du eine teure Kältemittelbefüllung oder Reparatur vermutest, solltest du den **Innenraumfilter** kontrollieren: Ein zugesetzter Filter reduziert den Luftstrom deutlich und ist meist wesentlich günstiger zu ersetzen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Lass die Klimaanlage prüfen, wenn **die Kühlung schwächer wird, es muffig riecht, die Luftmenge nachlässt oder neue Geräusche auftreten**. Kontrolliere zuerst den Innenraumfilter. Ein verstopfter Filter ist eine häufige und vergleichsweise einfach zu behebende Ursache für schlechte Luftzirkulation.",
  },
  blocks: [
    { type: "heading", text: "Zuerst den Innenraumfilter prüfen" },
    { type: "paragraph", text: "Der Innenraum- oder Pollenfilter reinigt die angesaugte Luft, bevor sie in den Fahrgastraum gelangt. Ist er stark verschmutzt, kann selbst eine technisch funktionierende Klimaanlage nur wenig Luft durch die Düsen fördern. Ein rechtzeitiger Filterwechsel kann den Luftstrom verbessern. CarCare Diary kann Filterwechsel und Klimaanlagenkontrollen mit Datum, Kilometerstand und Notizen als Wartungseinträge speichern." },
    { type: "heading", text: "Anzeichen, dass die Klimaanlage einen Service benötigt" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Warme oder nicht ausreichend kühle Luft:** Wenn das System läuft, aber selbst bei hohen Außentemperaturen kaum kühlt, können Kältemittelverlust durch ein Leck, ein defekter Kompressor oder andere Bauteile die Ursache sein. Auch hier zuerst den Innenraumfilter prüfen.",
        "**Muffiger oder schimmeliger Geruch:** Feuchtigkeit am Verdampfer kann Schimmel- oder Bakterienwachstum begünstigen. Den Lüfter kurz vor Fahrtende ohne aktive Kühlung laufen zu lassen, kann beim Trocknen helfen. Auch ein Filterwechsel ist sinnvoll; bleibt der Geruch, sollte eine Werkstatt prüfen.",
        "**Schwacher Luftstrom trotz hoher Lüfterstufe:** Häufig steckt ein verstopfter Innenraumfilter dahinter; möglich ist auch ein defekter Gebläsemotor. Zuerst den Filter ausschließen.",
        "**Ungewöhnliche Geräusche beim Einschalten:** Klicken, Rasseln oder Quietschen können auf Probleme am Kompressor, an der Magnetkupplung oder auf Fremdkörper hinweisen. Fachlich prüfen lassen.",
        "**Wasser im Fahrzeuginnenraum:** Etwas Kondenswasser unter dem Auto ist beim Klimabetrieb normal. Tropft es dagegen in den Innenraum, kann der Verdampferablauf verstopft sein.",
        "**Kompressor schaltet nicht ein:** Mögliche Ursachen sind zu wenig Kältemittel (Sicherheitsabschaltung), ein elektrischer Fehler oder ein defekter Kompressor. Dafür ist eine fachgerechte Diagnose erforderlich.",
      ],
    },
    { type: "heading", text: "Was passiert, wenn man Klimaanlagenprobleme ignoriert?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Kältemittelverlust durch ein nicht behobenes Leck kann langfristig zu Kompressorschäden führen.",
        "Ein neuer Klimakompressor gehört zu den kostspieligeren Reparaturen am System.",
        "Schimmel am Verdampfer kann die Luftqualität im Innenraum beeinträchtigen.",
        "Ein verstopfter Kondenswasserablauf kann Wasser in den Fahrgastraum gelangen lassen und Bauteile beschädigen.",
      ],
    },
    { type: "heading", text: "Klimaanlagenservice dokumentieren" },
    { type: "paragraph", text: "CarCare Diary speichert Klimaanlagenprüfungen und Innenraumfilterwechsel zusammen mit der übrigen Fahrzeugwartung. Hilfreich sind:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum der Wartung oder Kontrolle",
        "Durchgeführte Arbeiten, etwa Filterwechsel, Kältemittelservice oder Bauteiltausch",
        "Symptome vor der Reparatur und ob sie anschließend verschwunden sind",
        "Kilometerstand zum Zeitpunkt des Services",
      ],
    },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-klimaanlage-warten-wann",
  cta: {
    kind: "interval",
    headline: "Klimaanlagenservice dokumentieren",
    endHeadline: "Alle Klimaanlagenservices an einem Ort",
    image: "log",
    subtitle: "Speichere Filterwechsel, Prüfungen und Reparaturen mit Datum und Kilometerstand.",
    endSubtitle: "Behalte vergangene Arbeiten und Notizen zu Symptomen übersichtlich im Blick.",
    imageAlt: "Wartung der Auto-Klimaanlage in CarCare Diary erfassen",
  },
  seo: {
    title: "Auto-Klimaanlage warten: Anzeichen und Tipps | CarCare Diary",
    description: "Wann braucht die Klimaanlage im Auto einen Service? Ursachen für schwache Kühlung, Gerüche, geringe Luftmenge und Wartungstipps.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-service-car-ac" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-service-car-ac" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToServiceCarAcDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
