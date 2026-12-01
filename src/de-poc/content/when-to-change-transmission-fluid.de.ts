import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-getriebeoel-wechseln";

const faqs = [
  {
    question: "Wie oft sollte man Getriebeöl wechseln?",
    answer: "Das variiert je nach Fahrzeug und Getriebeart. Für manche Schalt-, Automatik- und CVT-Getriebe sind 48.000 bis 97.000 km ein genannter Bereich. Andere Hersteller sehen deutlich längere Intervalle oder eine Lebensdauerfüllung vor. DSG/DCT-Getriebe haben eigene Vorgaben. Verlasse dich nicht auf eine pauschale Zahl, sondern auf den Serviceplan.",
  },
  {
    question: "Was bedeutet „Lifetime“-Getriebeöl?",
    answer: "Manche Hersteller bezeichnen eine Füllung als lebenslang und sehen keinen planmäßigen Wechsel vor. Wie „Lebensdauer“ praktisch auszulegen ist, wird unter Werkstätten unterschiedlich bewertet. Auch bei einer solchen Füllung können hohe Temperaturen und schwere Nutzung die Flüssigkeit belasten. Ob außerhalb des Herstellerplans ein Wechsel sinnvoll ist, solltest du mit einer qualifizierten Werkstatt besprechen.",
  },
  {
    question: "Welche Anzeichen sprechen für einen nötigen Getriebe-Check?",
    answer: "Verzögertes Einkuppeln, ruckartige Gangwechsel, Durchrutschen, Heulen, Brandgeruch und stark verfärbtes oder verbrannt riechendes Öl. Diese Symptome können auch durch interne Defekte entstehen. Besonders bei Kraftverlust oder Durchrutschen sollte zeitnah eine Werkstatt prüfen.",
  },
  {
    question: "Kann ich den Getriebeölstand selbst prüfen?",
    answer: "Manche ältere Automatikgetriebe besitzen einen Peilstab. Viele moderne Getriebe sind dagegen geschlossen und müssen bei einer bestimmten Öltemperatur und mit besonderem Verfahren geprüft werden. Schaltgetriebe werden oft über eine Einfüll-/Kontrollöffnung überprüft. Folge ausschließlich der Anleitung für dein Modell.",
  },
  {
    question: "Beeinflusst mein Fahrstil die Lebensdauer des Getriebeöls?",
    answer: "Ja. Anhängerbetrieb, schwere Lasten, Bergfahrten, dichter Stadtverkehr, sportliches Fahren und große Hitze erhöhen die thermische Belastung. Für erschwerte Bedingungen kann der Hersteller kürzere Intervalle vorschreiben.",
  },
  {
    question: "Wie dokumentiere ich den Getriebeölwechsel?",
    answer: "Notiere Datum, Kilometerstand, Getriebetyp, genaue Flüssigkeitsspezifikation und eventuelle Auffälligkeiten. CarCare Diary kann dafür Wartungseinträge und Erinnerungen nach Zeit oder Laufleistung speichern.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Getriebeöl wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man Getriebeöl wechseln?",
    lede: "Die Wechselintervalle unterscheiden sich stark nach **Schaltgetriebe, Wandlerautomatik, CVT und Doppelkupplungsgetriebe (DSG/DCT)**. Auch Anhängerbetrieb, Stop-and-go-Verkehr, hohe Temperaturen und sportliches Fahren beeinflussen die Belastung. Manche Hersteller nennen sehr lange Intervalle, andere sehen regelmäßige Ölwechsel vor. Die Betriebsanleitung deines Fahrzeugs ist der Ausgangspunkt. Auffälligkeiten beim Schalten sollten unabhängig vom Intervall untersucht werden.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Es gibt **kein einheitliches Getriebeöl-Wechselintervall**. Bei manchen Schalt-, Automatik- oder CVT-Getrieben nennen Hersteller Bereiche um **48.000 bis 97.000 km** (30.000 bis 60.000 Meilen), bei anderen wesentlich längere oder gar keine planmäßigen Wechsel. Für DSG/DCT sind die Vorgaben besonders getriebeabhängig. Verwende ausschließlich eine freigegebene Flüssigkeit und prüfe den Wartungsplan für dein Modell.",
  },
  blocks: [
    { type: "heading", text: "Wechselintervalle nach Getriebeart" },
    { type: "subheading", text: "Schaltgetriebe" },
    { type: "paragraph", text: "**Häufig genannter Orientierungsbereich: 48.000 bis 97.000 km.** Schaltgetriebe verwenden üblicherweise ein spezielles Getriebeöl, kein normales Automatikgetriebeöl (ATF). Das Intervall und die Viskosität hängen von Konstruktion und Hersteller ab. Rennstrecke oder Anhängerbetrieb können kürzere Wartungsintervalle erforderlich machen." },
    { type: "subheading", text: "Wandlerautomatik (ATF)" },
    { type: "paragraph", text: "**Stark modellabhängig - Wartungsplan prüfen.** Manche Hersteller nennen 48.000 bis 97.000 km, andere deutlich längere Zeiträume oder eine sogenannte Lebensdauerfüllung. Häufiger Stop-and-go-Verkehr, hohe Last und Anhängerbetrieb können als erschwerte Betriebsbedingungen gelten." },
    { type: "subheading", text: "Stufenloses Getriebe (CVT)" },
    { type: "paragraph", text: "**Bei manchen Modellen ebenfalls etwa 48.000 bis 97.000 km**, aber nicht pauschal. CVT-Öl besitzt besondere Eigenschaften und ist **nicht mit herkömmlichem ATF austauschbar**. Die falsche Flüssigkeit kann das Getriebe beschädigen." },
    { type: "subheading", text: "Doppelkupplungsgetriebe (DCT/DSG)" },
    { type: "paragraph", text: "Hier gelten spezifische Herstellervorgaben. Einige Getriebe haben im Öl laufende Kupplungen und benötigen regelmäßig Service; andere verwenden trockene Kupplungen. Getriebetyp und konkrete Öl-Spezifikation müssen genau stimmen." },
    { type: "heading", text: "Symptome: Wann das Getriebe geprüft werden sollte" },
    { type: "paragraph", text: "Die folgenden Zeichen können mit Ölzustand oder Füllstand zusammenhängen, aber auch auf mechanische, hydraulische oder elektronische Fehler hinweisen. **Nicht durch einen ungeprüften Ölwechsel selbst diagnostizieren.**" },
    { type: "subheading", text: "Verzögerung beim Einlegen von D oder R" },
    { type: "paragraph", text: "Wenn nach dem Schalten aus P in D oder R eine auffällige Pause entsteht, können niedriger Ölstand, alternde Flüssigkeit oder ein Problem mit dem Hydraulikdruck beteiligt sein." },
    { type: "subheading", text: "Harte, ruckartige Gangwechsel" },
    { type: "paragraph", text: "Sauberes, spezifikationsgerechtes Öl trägt zur Schmierung und zum richtigen Druck für Kupplungen und Schaltvorgänge bei. Verschlechterte Öleigenschaften können Ruckeln verstärken, gerade unter Last." },
    { type: "subheading", text: "Durchrutschen oder kurzzeitiger Kraftverlust" },
    { type: "paragraph", text: "Wenn das Getriebe während der Fahrt einen Gang verliert oder ständig zwischen Gängen sucht, ist das ein **ernstes Warnzeichen**. Lass es zeitnah fachgerecht prüfen." },
    { type: "subheading", text: "Heulen, Brummen oder Schleifen" },
    { type: "paragraph", text: "Ungewöhnliche Getriebegeräusche während der Fahrt oder beim Schalten können auf Schmierungsprobleme oder inneren Verschleiß hinweisen. Die Ursache sollte diagnostiziert werden." },
    { type: "subheading", text: "Brandgeruch am Getriebe" },
    { type: "paragraph", text: "Überhitztes oder stark gealtertes Getriebeöl kann verbrannt riechen. Das kann auf eine hohe thermische Belastung oder ein anderes Getriebeproblem hindeuten." },
    { type: "subheading", text: "Sehr dunkles oder verbrannt riechendes Öl" },
    { type: "paragraph", text: "Frisches ATF ist bei vielen Fahrzeugen rötlich und relativ klar, die Farbe ist jedoch nicht bei allen Spezifikationen gleich. Stark dunkles oder trübes Öl mit Brandgeruch ist ein möglicher Anlass zur Kontrolle." },
    { type: "heading", text: "Warum überzogene Ölwechsel problematisch sein können" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Schlechtere Schmier- und Wärmeabfuhr-Eigenschaften erhöhen möglicherweise den inneren Verschleiß.",
        "Kupplungspakete und Bremsbänder können unter unzureichender Schmierung stärker leiden.",
        "Ablagerungen können sich am Ventilkörper und an Kupplungsteilen bilden.",
        "Unter hoher Last steigt das Risiko einer Überhitzung.",
        "Schwerwiegende Getriebeschäden können eine teure Überholung oder einen Austausch erforderlich machen.",
      ],
    },
    { type: "paragraph", text: "Diese Risiken bedeuten nicht, dass jedes Getriebe ohne regelmäßigen Ölwechsel sofort Schaden nimmt. Entscheidend sind die für dein Getriebe vorgesehenen Intervalle und Bedingungen." },
    { type: "heading", text: "Getriebeöl-Service dokumentieren" },
    { type: "paragraph", text: "Erfasse nach jedem Getriebe-Service:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand",
        "**Genauen Öltyp mit Herstellerfreigabe / Spezifikation**",
        "Falls relevant: betreute Getriebeart",
        "Beobachteten Ölzustand, Getriebesymptome und Werkstattnotizen",
        "Nächsten vorgesehenen Prüf- oder Wechseltermin",
      ],
    },
    { type: "paragraph", text: "CarCare Diary hilft dir, diese Informationen zusammen mit der übrigen Fahrzeugwartung zu speichern und eine Erinnerung nach Datum oder Kilometerstand einzustellen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-getriebeoel-wechseln",
  cta: {
    kind: "interval",
    headline: "Getriebeöl-Service ganz einfach dokumentieren",
    endHeadline: "Deine Getriebe-Wartungshistorie an einem Ort",
    image: "log",
    subtitle: "Speichere Öltyp, Kilometerstand und Datum des Getriebeservices an einem Ort.",
    endSubtitle: "Halte jeden Service fest und behalte den nächsten Termin im Blick.",
    imageAlt: "CarCare Diary: Getriebeölwechsel als Wartungseintrag",
  },
  seo: {
    title: "Getriebeöl wechseln: Wann bei Automatik, DSG und Schalter? | CarCare Diary",
    description: "Wann sollte man Getriebeöl wechseln? Erfahre, welche Intervalle für Schaltgetriebe, Automatik, CVT und DSG gelten und welche Anzeichen einen Check erfordern.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-transmission-fluid" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-transmission-fluid" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToChangeTransmissionFluidDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
