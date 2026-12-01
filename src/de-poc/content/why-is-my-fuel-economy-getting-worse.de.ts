import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/auto-verbraucht-mehr-sprit-ursachen";

const faqs = [
  {
    question: "Wie stark kann niedriger Reifendruck den Verbrauch erhöhen?",
    answer: "Als grobe Orientierung gilt für einen Druck von etwa 10 psi (rund 0,7 bar) unter Sollwert ein möglicher Mehrverbrauch im Bereich von etwa 0,5 bis 3 %, abhängig von Fahrzeug und Bedingungen. Das ist kein fester Wert. Bei deutlich zu wenig Druck summiert sich der Effekt. Die Prüfung und Korrektur des Reifendrucks ist ein sinnvoller erster Schritt.",
  },
  {
    question: "Erhöht ein verschmutzter Luftfilter den Verbrauch?",
    answer: "Bei modernen Einspritzmotoren kann das Motormanagement einen verringerten Luftdurchsatz teilweise ausgleichen, sodass die Auswirkungen oft geringer sind als bei älteren Vergasermotoren. Ein stark zugesetzter Filter kann dennoch Leistung und Effizienz beeinträchtigen. Ist der Wechsel lange her, sollte der Filter kontrolliert werden.",
  },
  {
    question: "Können abgenutzte Zündkerzen mehr Kraftstoffverbrauch verursachen?",
    answer: "Ja. Verschlissene Zündkerzen können Fehlzündungen oder unvollständige Verbrennung verursachen. Dadurch wird Kraftstoff schlechter in Leistung umgesetzt. Sind die Kerzen laut Wartungsplan überfällig, ist ihr Zustand ein sinnvoller Prüfpunkt.",
  },
  {
    question: "Ist saisonal unterschiedlicher Verbrauch normal?",
    answer: "Ja. Im Winter benötigen Motoren länger zum Aufwärmen; bei kurzen Fahrten ist das besonders spürbar. Kältere Luft, geänderter Reifendruck und in manchen Märkten andere Kraftstoffmischungen können ebenfalls dazu beitragen.",
  },
  {
    question: "Sollte ich mir Sorgen machen, wenn der Verbrauch plötzlich steigt?",
    answer: "Ein langsamer Anstieg kann mit Wartung und Nutzung zusammenhängen. Eine plötzliche deutliche Verschlechterung, besonders zusammen mit Motorkontrollleuchte oder unrundem Motorlauf, kann auf Sensor-, Einspritz- oder Abgasregelungsprobleme hinweisen. Eine Fehlerspeicherprüfung ist dann sinnvoll.",
  },
  {
    question: "Wie kann ich den Verbrauch über längere Zeit verfolgen?",
    answer: "Notiere beim Tanken Datum, Kilometerstand und Menge. Daraus lässt sich der Verbrauch je Tankfüllung berechnen. In Kombination mit einer dokumentierten Servicehistorie in CarCare Diary kannst du vergleichen, wann sich etwas geändert hat und welche Wartungen davor stattgefunden haben.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Höherer Kraftstoffverbrauch",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Warum verbraucht mein Auto immer mehr Kraftstoff?",
    lede: "Wenn dein Auto über längere Zeit deutlich mehr Benzin oder Diesel braucht, gibt es oft eine erklärbare Ursache. Häufig spielen aufgeschobene Wartungen eine Rolle: **zu geringer Reifendruck, stark verschmutzter Luftfilter, abgenutzte Zündkerzen oder schleifende Bremsen** können die Effizienz verringern. Auch Wetter, Fahrstil und Zuladung wirken sich aus. Bei einem plötzlichen starken Anstieg sollte ein Defekt an Motor oder Abgasregelung geprüft werden.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Wartungsbezogene Ursachen sind unter anderem **Reifendruck, Motorluftfilter, Zündkerzen, Motoröl, Kraftstofffilter, klemmende Bremsen und Achsgeometrie**. Kälte, Klimaanlage, Gewicht und Fahrstil können den Verbrauch ebenfalls erhöhen. Tritt die Änderung plötzlich zusammen mit der Motorkontrollleuchte auf, ist eine Fehlerspeicherprüfung sinnvoll.",
  },
  blocks: [
    { type: "heading", text: "Wartungsfaktoren, die den Verbrauch beeinflussen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Reifendruck:** Bei zu wenig Luft steigt der Rollwiderstand. Vor allem ein deutlicher Druckverlust an mehreren Rädern erhöht den Kraftstoffbedarf. [Reifendruck prüfen](/de/blog/wann-reifendruck-pruefen)",
        "**Motorluftfilter:** Ein zugesetzter Filter begrenzt die Luftzufuhr. Bei älteren Vergasermotoren wirkt sich das oft stärker auf den Verbrauch aus. Moderne Einspritzsysteme können teilweise kompensieren, aber ein stark verschmutzter Filter bleibt problematisch. [Motorluftfilter](/de/blog/wann-motorluftfilter-wechseln)",
        "**Zündkerzen:** Verschlissene oder verrußte Kerzen können Fehlzündungen und unvollständige Verbrennung verursachen. Weitere Hinweise sind schlechte Leistung, unrunder Leerlauf oder schwieriges Starten. [Zündkerzen](/de/blog/wann-zuendkerzen-wechseln)",
        "**Motoröl:** Stark gealtertes Öl oder die falsche Viskosität kann die innere Reibung erhöhen. Verwende die vorgeschriebene Spezifikation und halte die Wechselintervalle ein. [Motoröl](/de/blog/wann-motoroel-wechseln)",
        "**Kraftstofffilter:** Ein stark zugesetzter Filter kann die Versorgung einschränken und zu schlechter Beschleunigung oder Leistungseinbußen führen. Nicht bei jedem Fahrzeug ist er als regelmäßiges Wechselteil vorgesehen. [Kraftstofffilter](/de/blog/wann-kraftstofffilter-wechseln)",
        "**Achsgeometrie und schleifende Bremsen:** Räder mit falscher Spureinstellung rollen nicht optimal; ein klemmender Bremssattel erzeugt dauerhafte Reibung. Beides kann den Bedarf an Antriebsleistung erhöhen. [Achsvermessung](/de/blog/wann-achsvermessung-spureinstellung)",
      ],
    },
    { type: "heading", text: "Andere Einflussfaktoren" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Kalte Temperaturen:** Motoren benötigen länger bis zur Betriebstemperatur. Kurzstrecken fallen stärker ins Gewicht; auch der Reifendruck sinkt bei Kälte oft.",
        "**Klimaanlage:** Der Kompressor benötigt Antriebsenergie. Der Mehrverbrauch fällt besonders im Stadtverkehr auf.",
        "**Dachträger und Zuladung:** Dachaufbauten erhöhen den Luftwiderstand selbst ohne Gepäck; mehr Fahrzeuggewicht wirkt sich vor allem bei häufigem Beschleunigen aus.",
        "**Fahrweise:** Starkes Beschleunigen, hohe Reisegeschwindigkeit, häufiges Bremsen und Kurzstrecken erhöhen typischerweise den Verbrauch. Gleichmäßiges Fahren hilft.",
        "**Kraftstoffart und Qualität:** Eine vom Hersteller abweichende Oktanzahl oder Mischung kann sich bei bestimmten Fahrzeugen auf die Verbrennung auswirken.",
        "**Motor- oder Abgasregelungsfehler:** Defekte Lambdasonde, Luftmassenmesser oder andere Sensoren können das Gemisch beeinflussen. Bei gleichzeitig leuchtender Motorkontrollleuchte den Fehlerspeicher auslesen lassen.",
      ],
    },
    { type: "heading", text: "Was du zuerst prüfen kannst" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Reifendruck aller vier Reifen mit den Sollwerten am Fahrzeug vergleichen.",
        "Datum und korrekte Spezifikation des letzten Motorölwechsels prüfen.",
        "Nachsehen, wann Luftfilter und Zündkerzen zuletzt gewechselt wurden.",
        "Bei Motorkontrollleuchte eine professionelle OBD-Fehlerspeicherprüfung veranlassen.",
        "Überlegen, ob sich Strecke, Temperaturen, Zuladung, Fahrstil oder Kraftstoff zuletzt verändert haben.",
      ],
    },
    { type: "heading", text: "Was die Wartungshistorie verraten kann" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ölwechsel und verwendete Ölspezifikation.",
        "Luftfilter- und Zündkerzenwechsel.",
        "Reifenservice und Achsvermessung.",
        "Hinweise auf klemmende Bremsen oder kürzliche Bremsreparaturen.",
        "Frühere Motorkontrollleuchten und Fehlerdiagnosen.",
      ],
    },
    { type: "heading", text: "Kraftstoffverbrauch und Wartungen nachvollziehen" },
    { type: "paragraph", text: "Halte Tankdatum, Kilometerstand und getankte Menge fest, um den Verbrauch selbst über mehrere Tankfüllungen zu berechnen. CarCare Diary dokumentiert Wartungen mit Datum und Kilometerstand; so kannst du einen Verbrauchsanstieg zeitlich mit durchgeführten oder fälligen Servicearbeiten vergleichen. **Nicht behaupten, die App erfasse Tankvorgänge automatisch oder berechne zwingend den Verbrauch, sofern nicht im aktuellen Produkt bestätigt.**" },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "auto-verbraucht-mehr-sprit-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Auto verbraucht mehr Sprit: Häufige Ursachen | CarCare Diary",
    description: "Steigt dein Benzin- oder Dieselverbrauch? Reifendruck, Luftfilter, Zündkerzen, Bremsen und Fahrbedingungen als mögliche Ursachen prüfen.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-fuel-economy-getting-worse" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-fuel-economy-getting-worse" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsMyFuelEconomyGettingWorseDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
