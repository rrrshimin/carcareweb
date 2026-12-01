import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-keilrippenriemen-wechseln";

const faqs = [
  {
    question: "Wie lange hält ein Keilrippenriemen?",
    answer: "Moderne Riemen bestehen oft aus EPDM-Gummi und sind gegenüber Rissbildung widerstandsfähiger als ältere Neoprenriemen. Sie können dennoch deutlich verschleißen, ohne auffällig zu reißen. Einige Hersteller nennen feste Intervalle, andere empfehlen einen zustandsabhängigen Wechsel. Ein regelmäßiger Check und die Herstellervorgaben sind daher wichtiger als eine pauschale Kilometerzahl.",
  },
  {
    question: "Was treibt der Keilrippenriemen an?",
    answer: "Je nach Fahrzeug die Lichtmaschine, den Klimakompressor, bei hydraulischer Servolenkung die Servopumpe und manchmal die Wasserpumpe. Reißt der Riemen, funktionieren die darüber angetriebenen Aggregate nicht mehr. Bei einer so angetriebenen Wasserpumpe kann der Motor schnell überhitzen.",
  },
  {
    question: "Woran erkennt man einen fälligen Riemenwechsel?",
    answer: "Typische Anzeichen sind Quietsch- oder Zirplaute, Risse über die Rippen, verglaste Oberflächen, ausgefranste Kanten, fehlende Profilbereiche oder ein glatt abgenutzter Riemen. Auch Spanner, Rollen und die Riemenführung müssen kontrolliert werden.",
  },
  {
    question: "Kann der Keilrippenriemen ohne Vorwarnung reißen?",
    answer: "Ja. Insbesondere EPDM-Riemen können an Profil und Haftung verlieren, ohne deutliche Risse zu zeigen. Eine regelmäßige Inspektion bei Service-Terminen ist sinnvoll, auch wenn noch keine Geräusche auftreten.",
  },
  {
    question: "Sollte man den Riemenspanner gleich mitwechseln?",
    answer: "Den Spanner und die Umlenkrollen sollte die Werkstatt mindestens mitprüfen. Oft ist ein gemeinsamer Austausch wirtschaftlich, weil ein verschlissener Spanner den neuen Riemen wieder beschädigen kann und der Zugang bereits frei liegt. Ob ein Austausch nötig ist, hängt vom Zustand und den Herstellervorgaben ab.",
  },
  {
    question: "Wie kann ich den Keilrippenriemenwechsel nachhalten?",
    answer: "Notiere Datum, Kilometerstand, Marke und Teilenummer sowie mitgewechselte Spanner oder Rollen. In CarCare Diary kannst du diese Angaben als Wartungseintrag erfassen und die nächste Prüfung über Zeit oder Kilometer planen.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Keilrippenriemen wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man den Keilrippenriemen wechseln?",
    lede: "Der Keilrippenriemen treibt viele Nebenaggregate des Motors an, häufig Lichtmaschine, Klimakompressor und bei hydraulischer Lenkung die Servopumpe. Bei manchen Fahrzeugen treibt er zusätzlich die Wasserpumpe an. Reißt der Riemen in einem solchen Fahrzeug, kann der Motor innerhalb kurzer Zeit überhitzen. Für den Austausch zählt deshalb nicht nur der Kilometerstand: Vor allem der tatsächliche Zustand des Riemens und die Herstellervorgaben sind entscheidend.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Viele Keilrippenriemen halten mehrere Jahre. Prüfe dennoch regelmäßig ihren Zustand und wechsle sie bei **Rissen, glänzend verhärteter Oberfläche, ausgefransten Kanten oder fehlenden Rippen**. Manche Hersteller schreiben einen festen Wechselintervall vor. Maßgeblich ist die Betriebsanleitung.",
  },
  blocks: [
    { type: "heading", text: "Welche Aggregate treibt der Keilrippenriemen an?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Lichtmaschine:** Lädt die Batterie und versorgt die elektrischen Systeme bei laufendem Motor. Reißt der Riemen, fällt die Ladefunktion aus und die Batterie entlädt sich.",
        "**Klimakompressor:** Treibt die Klimaanlage an. Bei einem durchrutschenden oder gerissenen Riemen kann die Klimaanlage zuerst ausfallen.",
        "**Servolenkungspumpe (hydraulische Systeme):** Bei Fahrzeugen mit hydraulischer Servolenkung treibt der Riemen die Pumpe an. Bei Ausfall wird die Lenkung schlagartig sehr schwergängig. Elektrische Servolenkungen arbeiten anders.",
        "**Wasserpumpe (bei manchen Motoren):** Nicht jede Wasserpumpe wird vom Keilrippenriemen angetrieben; andere Fahrzeuge nutzen Zahnriemen, Kette oder separate Antriebe. Ist die Wasserpumpe abhängig vom Keilrippenriemen, kann ein Riemenriss schnell zu Überhitzung führen.",
      ],
    },
    { type: "heading", text: "Anzeichen für einen verschlissenen Keilrippenriemen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Quietschen oder Zirpen:** Ein hoher Ton aus dem Motorraum, besonders beim Kaltstart oder beim Einschalten der Klimaanlage, kann auf Riemenschlupf, eine verhärtete Oberfläche oder einen defekten Spanner hinweisen. Das Geräusch kann zeitweise auftreten.",
        "**Risse quer über die Rippen:** Sie zeigen Alterung und Materialverschleiß an. Sichtbare Risse sollten zeitnah fachgerecht beurteilt und ein betroffener Riemen ersetzt werden.",
        "**Glänzende, verhärtete Rippen:** Eine verglaste Oberfläche verringert den Grip auf den Riemenscheiben und kann zu Schlupf und Geräuschen führen. Moderne EPDM-Riemen können verschleißen, ohne stark zu reißen.",
        "**Ausgefranste Kanten oder fehlende Rippenstücke:** Ausfransungen können auf schiefen Lauf oder schlecht ausgerichtete Rollen hinweisen. Fehlende Profilteile beeinträchtigen die Kraftübertragung.",
        "**Batterie- oder Ladekontrollleuchte:** Rutscht der Riemen an der Lichtmaschine durch, kann die Batterie unzureichend geladen werden. Eine Warnleuchte kann auch andere Ursachen im Ladesystem haben.",
        "**Motortemperatur steigt:** Falls der Riemen die Wasserpumpe antreibt, kann durch Schlupf oder Riss die Kühlmittelzirkulation aussetzen. Bei Überhitzung sicher anhalten und den Motor abstellen.",
      ],
    },
    { type: "heading", text: "Folgen eines ignorierten Riemenverschleißes" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Nach einem Riemenriss können Lichtmaschine, Klimaanlage und bei hydraulischer Lenkung die Servounterstützung gleichzeitig ausfallen.",
        "Bei über den Riemen angetriebener Wasserpumpe drohen schnelle Überhitzung und schwere Motorschäden.",
        "Der gerissene Riemen kann im Motorraum weitere Bauteile berühren oder beschädigen.",
        "Ein Ausfall kann plötzlich auftreten und das Fahrzeug liegen lassen.",
      ],
    },
    { type: "heading", text: "Keilrippenriemenwechsel dokumentieren" },
    { type: "paragraph", text: "CarCare Diary kann den Riemenwechsel mit Datum, Kilometerstand und Notizen speichern. Richte eine Erinnerung nach Herstellerintervall oder für die nächste Sichtprüfung ein. Erfasse:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Wechsels",
        "Kilometerstand beim Wechsel",
        "Riemenmarke oder Spezifikation",
        "Ob Spanner und Umlenkrollen ebenfalls ersetzt wurden",
        "Zustand des alten Riemens, etwa Risse, Verglasung oder Ausfransungen",
      ],
    },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-keilrippenriemen-wechseln",
  cta: {
    kind: "replacement",
    headline: "Keilrippenriemenwechsel dokumentieren",
    endHeadline: "Deine Riemenwartung im Blick",
    image: "log",
    subtitle: "Halte Datum, Kilometerstand und mitgewechselte Rollen für deinen nächsten Service fest.",
    endSubtitle: "Finde schnell heraus, wann der Keilrippenriemen zuletzt ersetzt wurde.",
    imageAlt: "CarCare Diary mit Wartungseintrag für einen Keilrippenriemenwechsel",
  },
  seo: {
    title: "Keilrippenriemen wechseln: Anzeichen und Wartung | CarCare Diary",
    description: "Wann muss der Keilrippenriemen gewechselt werden? Erfahre, welche Geräusche und Verschleißspuren zählen und wie du den Wechsel dokumentierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-serpentine-belt" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-serpentine-belt" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceSerpentineBeltDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
