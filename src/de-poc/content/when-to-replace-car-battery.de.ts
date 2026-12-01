import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-autobatterie-wechseln";

const faqs = [
  {
    question: "Wie lange hält eine Autobatterie?",
    answer: "Häufig etwa 3 bis 5 Jahre. Große Hitze fördert die Alterung; Kälte verringert vor allem die verfügbare Startleistung. Kurzstrecken, hoher Stromverbrauch und unzureichendes Nachladen können die Lebensdauer ebenfalls verkürzen.",
  },
  {
    question: "Welche Anzeichen sprechen für eine schwache Autobatterie?",
    answer: "Langsames Durchdrehen des Motors, schwache Beleuchtung, Klickgeräusche beim Start, wiederholte Starthilfe, starke Korrosion oder eine Warnleuchte. Diese Zeichen können auch von Anlasser, Lichtmaschine und Kabeln verursacht werden. Deshalb sind Batterie- und Ladesystemtest sinnvoll.",
  },
  {
    question: "Wie kann ich eine Autobatterie testen?",
    answer: "Werkstätten können einen Batterie- und Ladetest durchführen, beispielsweise mit einem Leitwert- oder Lasttestgerät. Eine einfache Spannungsmessung gibt nur einen ersten Hinweis: Eine gesunde, vollständig geladene 12-V-Batterie liegt im Ruhezustand häufig bei etwa **12,6 V**, eine deutlich entladene kann um **12,0 V** oder darunter liegen. Ein Belastungstest ist aussagekräftiger als die Ruhespannung allein.",
  },
  {
    question: "Sollte man die Batterie vor Winter oder Sommer wechseln?",
    answer: "Ein Test vor einer belastenden Jahreszeit ist vernünftig, besonders bei einer Batterie über drei Jahren. Kälte kann eine geschwächte Batterie beim Starten an ihre Grenze bringen. Hohe Sommertemperaturen können die Alterung über längere Zeit beschleunigen. Austausch nach Testergebnis und Zustand statt nur nach Kalender.",
  },
  {
    question: "Warum entsteht Korrosion an den Batteriepolen?",
    answer: "Weißliche oder bläuliche Ablagerungen können durch chemische Prozesse und austretende Gase entstehen. Leichte Korrosion muss nicht bedeuten, dass die Batterie ersetzt werden muss. Starke, ständig wiederkehrende Ablagerungen sollten Anlass sein, Batterie und Ladesystem prüfen zu lassen.",
  },
  {
    question: "Wie halte ich den Batteriewechsel fest?",
    answer: "Notiere Wechsel-Datum, Kilometerstand, Marke, Typ und Testergebnisse. CarCare Diary kann diese Informationen als Wartungseintrag speichern, damit du das Alter der Batterie später leicht nachvollziehen kannst.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Autobatterie wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man eine Autobatterie wechseln?",
    lede: "Viele gewöhnliche Starterbatterien halten etwa **3 bis 5 Jahre**, doch Hitze, Kurzstrecken und hohe elektrische Belastung können die Lebensdauer verkürzen. Kälte führt oft dazu, dass eine bereits geschwächte Batterie beim Starten versagt; die längerfristige Alterung wird dagegen besonders durch Wärme beschleunigt. Wer das Alter kennt und frühe Warnsignale beachtet, kann einen Austausch planen, statt bei einem Startausfall überrascht zu werden.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bei vielen Autos liegt die Batterielebensdauer ungefähr bei **3 bis 5 Jahren**. Extreme Temperaturen, häufige Kurzstrecken und hoher Strombedarf können sie verkürzen. Ist die Batterie älter als drei Jahre oder zeigt Auffälligkeiten, lass sie **prüfen, bevor du sie vorsorglich ersetzt**.",
  },
  blocks: [
    { type: "heading", text: "Was die Batterielebensdauer beeinflusst" },
    { type: "subheading", text: "Klima und Temperaturen" },
    { type: "paragraph", text: "Hitze beschleunigt die chemische Alterung und kann bei entsprechenden Batterietypen zu Flüssigkeitsverlust führen. Kälte verringert die verfügbare Startleistung. Deshalb fällt eine altersschwache Batterie oft beim ersten Frost auf, obwohl sie bereits während eines heißen Sommers geschädigt wurde." },
    { type: "subheading", text: "Fahrverhalten" },
    { type: "paragraph", text: "Bei vielen kurzen Fahrten bleibt oft nicht genug Zeit, die beim Starten entnommene Energie vollständig nachzuladen. Wird die Batterie regelmäßig nur teilweise geladen, altert sie schneller. Längere Fahrten können günstiger sein, sofern das Ladesystem ordnungsgemäß funktioniert." },
    { type: "subheading", text: "Elektrische Verbraucher" },
    { type: "paragraph", text: "Sitzheizung, Nachrüst-Audiosystem, Ladegeräte und andere Verbraucher belasten Batterie und Ladesystem. Werden bei abgestelltem Motor Geräte oder Lichter angelassen, kann die Batterie entladen werden." },
    { type: "subheading", text: "Qualität und Bauart" },
    { type: "paragraph", text: "Hochwertige Batterien und AGM-Modelle können bei entsprechenden Einsatzbedingungen robuster sein als einfache konventionelle Blei-Säure-Batterien. Entscheidend ist aber vor allem, dass **Technologie, Größe und elektrische Daten** zur Herstellervorgabe passen." },
    { type: "heading", text: "Warnzeichen einer schwachen Autobatterie" },
    { type: "subheading", text: "Der Anlasser dreht langsam" },
    { type: "paragraph", text: "Der Motor wird beim Starten träger durchgedreht oder braucht mehrere Versuche. Das kann auf eine geschwächte Batterie hindeuten, aber auch andere Ursachen haben." },
    { type: "subheading", text: "Scheinwerfer oder Innenraumbeleuchtung sind ungewöhnlich schwach" },
    { type: "paragraph", text: "Deutlich dunklere Lichter bei ausgeschaltetem Motor können zeigen, dass die Batterie ihre Ladung schlecht hält. Auch das Ladesystem ist bei der Diagnose zu berücksichtigen." },
    { type: "subheading", text: "Klickgeräusche beim Startversuch" },
    { type: "paragraph", text: "Schnelles Klackern ohne Anlassen deutet häufig auf zu wenig verfügbare Energie hin. Ein einzelnes kräftiges Klicken kann dagegen auch auf ein Problem mit Anlasser oder Anschlüssen zurückgehen." },
    { type: "subheading", text: "Batterie- oder Ladesystemwarnleuchte" },
    { type: "paragraph", text: "Die Batterieleuchte bedeutet **nicht automatisch**, dass nur die Batterie defekt ist. Sie kann auf eine Störung der Lichtmaschine, der Verkabelung oder des Ladesystems hinweisen. Lass die Ursache zeitnah prüfen." },
    { type: "subheading", text: "Korrosion an den Batteriepolen" },
    { type: "paragraph", text: "Kleine weißliche oder bläulich-weiße Ablagerungen kommen vor und lassen sich fachgerecht entfernen. Starke oder schnell wiederkehrende Korrosion kann auf Probleme beim Laden oder Entgasen hindeuten." },
    { type: "subheading", text: "Wiederholt Starthilfe nötig" },
    { type: "paragraph", text: "Einmalige Starthilfe nach versehentlicher Entladung ist nicht ungewöhnlich. Braucht das Auto ohne erkennbare Ursache wiederholt Starthilfe, kann die Batterie zu wenig Energie speichern oder es gibt ein Problem mit Ladung bzw. Ruhestrom." },
    { type: "heading", text: "Folgen einer zu spät erkannten schwachen Batterie" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Das Fahrzeug startet plötzlich nicht mehr, möglicherweise weit weg von zu Hause.",
        "Wiederholte starke Entladungen können das Ladesystem zusätzlich belasten.",
        "Batterieausfälle können ohne lange Vorwarnung auftreten.",
        "Pannenhilfe, Abschleppen oder wiederholte Starthilfe verursachen Zeitaufwand und Kosten.",
      ],
    },
    { type: "paragraph", text: "Wer rechtzeitig testet, vermeidet unnötiges Austauschen einer noch guten Batterie ebenso wie unangenehme Startausfälle." },
    { type: "heading", text: "Batteriewechsel dokumentieren" },
    { type: "paragraph", text: "Halte fest:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Austauschs",
        "Kilometerstand",
        "Batteriemarke und technische Daten, beispielsweise Baugröße und Kaltstartstrom (CCA)",
        "Testergebnisse, Startprobleme oder besondere Beobachtungen vor dem Wechsel",
      ],
    },
    { type: "paragraph", text: "CarCare Diary speichert den Batteriewechsel in der Fahrzeughistorie. Damit siehst du später sofort, wie alt die verbaute Batterie ist." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-autobatterie-wechseln",
  cta: {
    kind: "replacement",
    headline: "Batteriewechsel mit Datum festhalten",
    endHeadline: "Deine Batteriehistorie immer griffbereit",
    image: "log",
    subtitle: "Speichere Batterietyp, Kilometerstand und den letzten Austausch in deiner Fahrzeughistorie.",
    endSubtitle: "Behalte im Blick, wann die Batterie zuletzt ersetzt wurde.",
    imageAlt: "CarCare Diary: Batteriewechsel als Wartungseintrag",
  },
  seo: {
    title: "Autobatterie wechseln: Wie lange hält sie? | CarCare Diary",
    description: "Wann ist eine neue Autobatterie fällig? Erfahre, wie lange Batterien typischerweise halten, welche Warnzeichen es gibt und wie du einen Batteriewechsel dokumentierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-car-battery" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-car-battery" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceCarBatteryDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
