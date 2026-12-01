import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-scheinwerferlampen-wechseln";

const faqs = [
  {
    question: "Wie lange halten Scheinwerferlampen?",
    answer: "Das hängt stark vom Lampentyp ab. Halogenlampen halten oft einige Hundert bis über tausend Betriebsstunden; Wärme, Erschütterungen und Nutzungsdauer spielen eine Rolle. Xenonlampen können deutlich länger halten. LED-Scheinwerfer haben oft eine noch längere Lebensdauer und sind bei manchen Modellen für einen großen Teil der Fahrzeuglebensdauer ausgelegt. Auch sie können jedoch ausfallen.",
  },
  {
    question: "Sollte man beide Scheinwerferlampen gleichzeitig wechseln?",
    answer: "Bei Halogen und Xenon wird das häufig empfohlen. Beide Lampen wurden oft gleichzeitig eingebaut und ähnlich lange genutzt; die zweite kann bald ebenfalls ausfallen. Paarweiser Austausch sorgt zudem für eine einheitlichere Helligkeit. Bei LED-Systemen ist diese Empfehlung nicht ohne Weiteres übertragbar.",
  },
  {
    question: "Welche Arten von Scheinwerferlampen gibt es?",
    answer: "Die gebräuchlichsten sind Halogen (Glühfaden), HID/Xenon (Gasentladung) und LED (Leuchtdioden). Einzelne moderne Fahrzeuge nutzen außerdem Laserlicht-Technik. Welches Leuchtmittel zugelassen ist, steht in der Betriebsanleitung und den Fahrzeugspezifikationen. Verwende nur passende und zulässige Ersatzteile.",
  },
  {
    question: "Kann ich Scheinwerferlampen selbst wechseln?",
    answer: "Bei vielen Halogenscheinwerfern ist das möglich: Die Lampe ist von der Rückseite des Gehäuses im Motorraum zugänglich. Bei modernen Fahrzeugen können jedoch Abdeckungen oder andere Bauteile im Weg sein. Xenon- und manche LED-Systeme arbeiten mit gefährlicher Hochspannung. Prüfe vorab die fahrzeugspezifische Anleitung und beauftrage bei Unsicherheit eine Fachwerkstatt.",
  },
  {
    question: "Was bedeutet eine vergilbte Scheinwerferabdeckung?",
    answer: "Kunststoffabdeckungen können durch UV-Strahlung trüb oder gelb werden. Das schwächt die Lichtausbeute, selbst wenn das Leuchtmittel neu ist. Eine geeignete Scheinwerferaufbereitung oder ein Austausch der betroffenen Einheit kann helfen. Beachte die örtlichen Zulassungsregeln für solche Arbeiten.",
  },
  {
    question: "Wie erfasse ich einen Scheinwerferwechsel?",
    answer: "Halte Datum, Lampentyp, Hersteller und gegebenenfalls Teilenummer fest. In CarCare Diary kannst du den Austausch als Wartungseintrag mit Notizen dokumentieren und später sehen, wann die Beleuchtung zuletzt erneuert wurde.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Scheinwerferlampen wechseln",
  hero: {
    category: "Wartung",
    readTime: "4 Min. Lesezeit",
    title: "Wann sollte man Scheinwerferlampen wechseln?",
    lede: "Funktionierende Scheinwerfer sind unmittelbar sicherheitsrelevant: Sie müssen die Straße nachts zuverlässig ausleuchten. Anders als viele Verschleißteile haben Scheinwerferlampen kein festes Kilometerintervall. Tausche sie aus, wenn sie ausfallen, deutlich schwächer leuchten, flackern, ihre Lichtfarbe verändern oder die Sicht nicht mehr ausreichend ist. Wer bis zum vollständigen Ausfall wartet, riskiert eine Fahrt mit nur einem funktionierenden Scheinwerfer.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Wechsle Scheinwerferlampen, wenn sie **ausfallen, spürbar dunkler werden, flackern oder ihre Lichtfarbe verändern**. Ein fester Kilometerstand gilt nicht. Bei Halogen- und Xenonlampen wird häufig ein paarweiser Austausch empfohlen, damit beide Seiten ähnlich hell leuchten.",
  },
  blocks: [
    { type: "heading", text: "Welche Scheinwerferlampen gibt es?" },
    { type: "paragraph", text: "Der verbaute Lampentyp entscheidet darüber, wie lange er üblicherweise hält und wie ein Austausch abläuft:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Halogen:** Besonders in Autos bis etwa Mitte der 2010er-Jahre verbreitet. Ein Wolframfaden leuchtet in einem gasgefüllten Glaskolben und erzeugt eher warmweißes Licht. Halogenlampen sind relativ günstig, ihre Lebensdauer ist jedoch begrenzt. Fällt eine aus, werden häufig beide Seiten zusammen ersetzt.",
        "**HID / Xenon:** Gasentladungslampen, vor allem in Mittelklasse- und Oberklassefahrzeugen der 2000er- und 2010er-Jahre. Sie leuchten meist heller und weißer als Halogenlampen und halten oft länger, können mit der Zeit aber an Helligkeit verlieren. Wegen der Hochspannung gehört der Austausch häufig in eine Werkstatt.",
        "**LED:** Bei neuen Fahrzeugen zunehmend Standard. Werkseitige LED-Scheinwerfer haben oft eine sehr lange Lebensdauer. Bei einem Defekt ist nicht unbedingt ein einzelnes Leuchtmittel austauschbar: Ursache kann das Steuergerät oder das gesamte Scheinwerfermodul sein.",
      ],
    },
    { type: "heading", text: "Anzeichen, dass Scheinwerfer ersetzt werden sollten" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Ein Scheinwerfer ist ausgefallen:** Ersetze die betroffene Lampe zeitnah. Mit nur einem Scheinwerfer ist die Sicht schlechter, und die Fahrt kann gegen Verkehrsvorschriften verstoßen. Bei Halogen oder Xenon kann der Austausch beider Lampen sinnvoll sein.",
        "**Deutlich geringere Helligkeit:** Halogen- und Xenonlampen werden oft schleichend schwächer. Leuchtet eine Seite merklich dunkler, kann ihre Lebensdauer bald enden.",
        "**Flackerndes Licht:** Flackern nach dem Einschalten oder bei Unebenheiten kann auf ein verschlissenes Leuchtmittel, einen Kontaktfehler oder die Stromversorgung hinweisen. Lass die Ursache prüfen.",
        "**Veränderte Lichtfarbe oder ungleichmäßiger Lichtkegel:** Besonders alternde Xenonlampen können gelblich oder rosa erscheinen. Ein asymmetrischer Lichtkegel kann auch durch falschen Einbau verursacht werden.",
        "**Warnmeldung im Cockpit:** Viele Fahrzeuge erkennen ausgefallene Außenleuchten und zeigen eine Meldung an. Prüfe, welches Licht betroffen ist.",
        "**Trübe oder vergilbte Streuscheibe:** UV-bedingte Alterung von Kunststoffscheiben reduziert die Lichtausbeute auch bei neuen Leuchtmitteln. Hier hilft möglicherweise eine fachgerechte Aufbereitung statt eines Lampenwechsels.",
      ],
    },
    { type: "heading", text: "Warum die Beleuchtung so wichtig für die Sicherheit ist" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Schlechte Sicht bei Nacht verringert die verfügbare Reaktionszeit und kann den benötigten Bremsweg im Verhältnis zur Sichtweite problematisch machen.",
        "Ein Auto mit nur einem funktionierenden Scheinwerfer kann von entgegenkommenden Verkehrsteilnehmern für ein Motorrad gehalten werden.",
        "Schwaches Licht erschwert das rechtzeitige Erkennen von Fußgängern, Radfahrern und Hindernissen.",
        "Defekte Scheinwerfer können Bußgelder oder Beanstandungen bei der Hauptuntersuchung nach sich ziehen; die konkreten Regeln hängen vom Land ab.",
      ],
    },
    { type: "heading", text: "Scheinwerferwechsel dokumentieren" },
    { type: "paragraph", text: "CarCare Diary hilft dir, den Austausch mit Datum und Notizen festzuhalten. So lässt sich später nachvollziehen, wann die Lampen eingebaut wurden und ob die andere Seite möglicherweise bald ebenfalls fällig ist. Notiere:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Lampenwechsels",
        "Lampentyp, Hersteller und möglichst Teilenummer",
        "Betroffene Seite: links, rechts oder beide",
        "Anlass des Wechsels, etwa Flackern, Defekt oder Helligkeitsverlust",
      ],
    },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-scheinwerferlampen-wechseln",
  cta: {
    kind: "replacement",
    headline: "Scheinwerferwechsel einfach festhalten",
    endHeadline: "Alle Scheinwerferwechsel an einem Ort",
    image: "log",
    subtitle: "Dokumentiere Lampentyp, Datum und den Austausch der linken oder rechten Seite in deiner Fahrzeughistorie.",
    endSubtitle: "Finde jederzeit heraus, wann du welche Lampe gewechselt hast.",
    imageAlt: "CarCare Diary mit Wartungseintrag für einen Scheinwerferwechsel",
  },
  seo: {
    title: "Scheinwerferlampen wechseln: Wann und worauf achten? | CarCare Diary",
    description: "Wann müssen Scheinwerferlampen gewechselt werden? Warnzeichen, Halogen-, Xenon- und LED-Unterschiede sowie Tipps zum Dokumentieren des Austauschs.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-headlights" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-headlights" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToReplaceHeadlightsDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
