import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-oelfilter-wechseln";

const faqs = [
  {
    question: "Muss man den Ölfilter bei jedem Ölwechsel wechseln?",
    answer: "Für die meisten Fahrzeuge ist das die übliche Vorgehensweise. Das gilt auch bei längeren Intervallen mit vollsynthetischem Öl, sofern ein entsprechend geeigneter Filter verwendet wird. Maßgeblich ist der Serviceplan deines Fahrzeugs.",
  },
  {
    question: "Welche Aufgabe hat ein Ölfilter?",
    answer: "Er hält feste Partikel wie Abrieb und Schmutz aus dem Motoröl zurück. Das Filtermedium setzt sich mit der Zeit zu. Viele Filter besitzen ein Bypassventil, das im Notfall den Ölfluss aufrechterhält, aber ungefiltertes Öl durchlassen kann.",
  },
  {
    question: "Beeinflusst der Filtertyp das Serviceintervall?",
    answer: "Ja. Standardfilter und spezielle Langzeitfilter sind für unterschiedliche Anforderungen ausgelegt. Bei längeren Ölwechselintervallen muss der Filter dafür freigegeben sein. Verwende die Spezifikation, die der Fahrzeughersteller vorschreibt.",
  },
  {
    question: "Kann ich nur den Ölfilter wechseln und das Öl behalten?",
    answer: "Technisch ist das unter bestimmten Umständen möglich, etwa wenn ein Filter mitten im Intervall defekt ist. Dabei kann Öl verloren gehen, das mit der richtigen Sorte aufgefüllt werden muss. Bei einer normalen Wartung werden Öl und Filter jedoch gemeinsam gewechselt.",
  },
  {
    question: "Woran erkenne ich Probleme mit dem Ölfilter?",
    answer: "Mögliche Hinweise sind Undichtigkeiten am Filtergehäuse, auffälliges Motoröl oder Warnungen zum Öldruck. Diese Symptome können auch andere Ursachen haben. **Eine Öldruckwarnung ist ernst zu nehmen - Motor abstellen und prüfen lassen.**",
  },
  {
    question: "Wie dokumentiere ich Ölfilterwechsel?",
    answer: "Erfasse Datum, Kilometerstand, Öltyp und Filtermodell gemeinsam mit dem Ölwechsel. In CarCare Diary kannst du solche Einträge speichern und den nächsten Wechsel anhand des vorgesehenen Intervalls planen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Ölfilter wechseln",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Ölfilter wechseln: Wie oft ist es nötig?",
    lede: "Der Ölfilter hält Abrieb, Schmutz und Verbrennungsrückstände aus dem Motoröl zurück. Mit der Zeit setzt sich das Filtermedium zu. Deshalb wird der Ölfilter bei den meisten Fahrzeugen **zusammen mit dem Motoröl bei jedem vorgesehenen Ölwechsel** ersetzt. Welche Intervalle gelten, hängt vom Motor, Öltyp, Filter und Herstellerserviceplan ab.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "In der Regel solltest du **bei jedem Motorölwechsel auch den Ölfilter wechseln**. Bei verlängerten Ölwechselintervallen mit synthetischem Motoröl braucht es einen dafür zugelassenen Filter. Entscheidend sind die Angaben deines Fahrzeugherstellers.",
  },
  blocks: [
    { type: "heading", text: "Ölfilter und Ölwechselintervall" },
    { type: "subheading", text: "Herkömmliches Motoröl" },
    { type: "paragraph", text: "Bei älteren Fahrzeugen oder bestimmten Mineralölen können die Herstellerintervalle im Bereich von etwa **5.000 bis 12.000 km** (3.000 bis 7.500 Meilen) liegen. Öl und Filter werden normalerweise gemeinsam ersetzt. Die Werte sind keine pauschale Empfehlung für jedes Fahrzeug." },
    { type: "subheading", text: "Vollsynthetisches Motoröl" },
    { type: "paragraph", text: "Viele Fahrzeuge mit synthetischem Öl haben längere Serviceintervalle, teils **12.000 bis 24.000 km** (7.500 bis 15.000 Meilen), je nach Modell und Bedingungen. Der Filter muss für das jeweilige Intervall geeignet sein und wird normalerweise ebenfalls bei jedem Ölwechsel getauscht." },
    { type: "subheading", text: "Herstellervorgabe hat Vorrang" },
    { type: "paragraph", text: "Die Betriebsanleitung nennt Ölspezifikation, Viskosität, Filteranforderungen und Wartungsintervalle. Häufige Kurzstrecken, Staub, extreme Temperaturen oder Anhängerbetrieb können ein kürzeres Intervall erforderlich machen." },
    { type: "heading", text: "Was im Ölfilter passiert" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Wenn Motoröl zirkuliert, hält das Filtermedium Metallabrieb, Ruß, Ablagerungen und andere feste Partikel zurück.",
        "Mit der Zeit sammeln sich Verunreinigungen an; der Strömungswiderstand steigt.",
        "Viele Ölfilter haben ein Bypassventil. Wird der Differenzdruck zu groß, öffnet es, damit die Ölversorgung nicht komplett unterbrochen wird. Dann kann allerdings **ungefiltertes Öl** durch den Motor strömen.",
        "Schmutzpartikel im Öl können den Verschleiß an Lagern, Nockenwellen und Zylinderlaufbahnen erhöhen.",
      ],
    },
    { type: "paragraph", text: "Darum sollte ein neuer Filter nicht mit übermäßig lange verwendetem Öl kombiniert werden - und frisches Öl nicht unnötig durch einen stark gesättigten alten Filter laufen." },
    { type: "heading", text: "Anzeichen für Probleme im Ölkreislauf" },
    { type: "paragraph", text: "Diese Symptome können mit einem Ölfilterproblem zusammenhängen, haben aber mehrere mögliche Ursachen. Sie beweisen **nicht**, dass der Filter allein defekt ist." },
    { type: "subheading", text: "Öldruck-Warnleuchte" },
    { type: "paragraph", text: "Zu niedriger Öldruck kann durch Ölmangel, Ölpumpenprobleme oder andere Störungen entstehen. **Leuchtet die Öldruckwarnung, halte sicher an, stelle den Motor ab und lass die Ursache prüfen. Fahre bei bestehender Warnung nicht weiter.**" },
    { type: "subheading", text: "Sehr dunkles oder körniges Motoröl" },
    { type: "paragraph", text: "Dass Öl dunkel wird, ist nicht automatisch ein Fehler. Wenn es jedoch ungewöhnlich schnell stark verschmutzt oder feste Partikel sichtbar sind, kann eine Prüfung notwendig sein. Häufiger ist das ein Hinweis auf Probleme mit der Ölqualität oder ein überzogenes Serviceintervall als ein eindeutiger Filterdefekt." },
    { type: "subheading", text: "Ölverlust im Bereich des Filters" },
    { type: "paragraph", text: "Ausgetretenes Öl rund um das Filtergehäuse kann auf eine beschädigte Dichtung, einen falsch montierten Filter oder einen bei der Montage verbliebenen alten Dichtring hindeuten. Sichtbaren Ölverlust zeitnah beheben lassen." },
    { type: "subheading", text: "Tickern oder Rasseln aus dem Motor" },
    { type: "paragraph", text: "Ungewöhnliche Geräusche können mit mangelnder Schmierung zusammenhängen, beispielsweise durch ein Problem mit dem Öldruck. Auch hier gilt: Ursache diagnostizieren, statt nur den Filter zu ersetzen." },
    { type: "heading", text: "Folgen stark überzogener Öl- und Filterwechsel" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Das Motoröl verliert zunehmend Schmier- und Reinigungswirkung; der Verschleiß kann steigen.",
        "Ablagerungen und Ölschlamm können sich an Bauteilen und in Ölkanälen ansammeln.",
        "Ein gesättigter Filter kann den Ölstrom über das Bypassventil leiten, sodass ungefiltertes Öl zirkuliert.",
        "Langfristig können schlechte Schmierung und Verunreinigungen zu kostspieligen Motorschäden beitragen.",
      ],
    },
    { type: "heading", text: "Öl- und Filterwechsel dokumentieren" },
    { type: "paragraph", text: "Halte beide Arbeiten gemeinsam in einem Serviceeintrag fest. Sinnvoll sind:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Öl- und Filterwechsels",
        "Kilometerstand beim Wechsel",
        "Verwendeter Öltyp, Viskosität und Marke",
        "Filtermarke oder Teilenummer/Spezifikation",
        "Geplanter nächster Termin oder Kilometerstand nach Herstellervorgabe",
      ],
    },
    { type: "paragraph", text: "Mit CarCare Diary kannst du Öl- und Filterwechsel mit diesen Angaben dokumentieren und eine Erinnerung nach Datum oder Kilometerstand festlegen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-oelfilter-wechseln",
  cta: {
    kind: "interval",
    headline: "Öl und Ölfilter immer im Blick",
    endHeadline: "Verpasse keinen Öl- und Filterwechsel",
    image: "log",
    subtitle: "Speichere deine Ölwechsel mit Datum, Kilometerstand und verwendeten Teilen.",
    endSubtitle: "Dokumentiere Wartungen und stelle eine Erinnerung für den nächsten Service ein.",
    imageAlt: "CarCare Diary: Ölwechsel im Wartungsprotokoll",
  },
  seo: {
    title: "Ölfilter wechseln: Wann und warum beim Ölwechsel? | CarCare Diary",
    description: "Wie oft sollte der Ölfilter gewechselt werden? Erfahre, warum Öl und Filter meist zusammen gewechselt werden, welche Warnzeichen es gibt und wie du den Service notierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-oil-filter" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-oil-filter" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToChangeOilFilterDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
