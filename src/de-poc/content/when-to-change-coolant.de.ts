import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-kuehlmittel-wechseln";

const faqs = [
  {
    question: "Wie oft sollte man das Kühlmittel wechseln?",
    answer: "Das hängt vom Fahrzeug und Kühlmitteltyp ab. Bei älteren Fahrzeugen mit herkömmlichem Kühlmittel galten oft 2 Jahre oder rund 48.000 km. Viele moderne Fahrzeuge verwenden Langzeit-Kühlmittel mit etwa 5 Jahren oder 160.000 km und mehr. Manche Hersteller verlangen stattdessen regelmäßige Zustandskontrollen. Der Wartungsplan ist maßgeblich.",
  },
  {
    question: "Wofür ist Kühlmittel eigentlich da?",
    answer: "Es transportiert Wärme aus dem Motor zum Kühler und schützt so vor Überhitzung. Gleichzeitig verhindert Frostschutz das Einfrieren, und Zusätze schützen vor Rost und Ablagerungen. Diese Schutzstoffe bauen sich mit der Zeit ab.",
  },
  {
    question: "Woran erkennt man, dass das Kühlmittel gewechselt werden muss?",
    answer: "Mögliche Hinweise sind eine erhöhte Motortemperatur, ein sinkender Kühlmittelstand, bräunliche oder verschmutzte Flüssigkeit, süßlicher Geruch oder nachlassende Heizleistung. Diese Symptome können auch auf Defekte hinweisen und sollten untersucht werden.",
  },
  {
    question: "Kann man Kühlmittel selbst nachfüllen?",
    answer: "Grundsätzlich kann man das passende Kühlmittel im Ausgleichsbehälter nachfüllen, **aber nur bei vollständig abgekühltem Motor**. Öffne niemals einen heißen, unter Druck stehenden Kühlkreislauf. Verwende ausschließlich eine vom Hersteller freigegebene Sorte; inkompatible Kühlmittel können Probleme verursachen.",
  },
  {
    question: "Ist der Kühlmitteltyp wichtig?",
    answer: "Ja. Herkömmliche Kühlmittel, OAT, HOAT und weitere Varianten nutzen unterschiedliche Schutzstoffpakete und sind nicht beliebig miteinander mischbar. Falsches Kühlmittel kann den Korrosionsschutz verschlechtern. Prüfe die vorgeschriebene Spezifikation.",
  },
  {
    question: "Wie behalte ich Kühlmittelwechsel im Blick?",
    answer: "Erfasse Datum, Kilometerstand und Kühlmitteltyp. Je nach Fahrzeug gelten zeit- und/oder kilometerabhängige Intervalle. In CarCare Diary kannst du solche Einträge festhalten und die nächste Wartung vormerken.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Kühlmittel wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann sollte man das Kühlmittel wechseln?",
    lede: "Kühlmittel beziehungsweise Frostschutz schützt den Motor vor Überhitzung, Frost und Korrosion im Kühlsystem. Die Wechselintervalle unterscheiden sich je nach Fahrzeug und Kühlmitteltyp deutlich. Ältere Fahrzeuge benötigen häufig kürzere Intervalle, während moderne Langzeit-Kühlmittel viel länger verwendbar sein können. Verbindlich ist der Wartungsplan deines Fahrzeugs.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Die Intervalle unterscheiden sich stark. Bei älteren Fahrzeugen mit herkömmlichem Kühlmittel waren oft **etwa 2 Jahre oder 48.000 km (30.000 Meilen)** vorgesehen. Bei modernen Fahrzeugen mit Langzeit-Kühlmittel können es **5 Jahre oder 160.000 km und mehr (100.000+ Meilen)** sein. Prüfe die Betriebsanleitung: Sowohl der Kühlmitteltyp als auch das Fahrzeugalter sind entscheidend. *Dies sind allgemeine Richtwerte. Halte dich an die Wartungsanleitung deines Fahrzeugs.*",
  },
  blocks: [
    { type: "heading", text: "Was Kühlmittel macht und warum es gewechselt werden muss" },
    { type: "paragraph", text: "Das Kühlmittel strömt durch Motor und Kühler, nimmt Wärme auf und gibt sie wieder ab. So verhindert es, dass der Motor überhitzt. Frostschutzmittel schützt bei niedrigen Temperaturen; Korrosionsschutz-Zusätze sollen Rost, Kalkablagerungen und elektrochemische Korrosion in metallischen Bauteilen reduzieren." },
    { type: "paragraph", text: "Diese Zusätze verbrauchen sich im Laufe der Zeit. Danach schützt das Kühlmittel die Bauteile nicht mehr zuverlässig vor Korrosion - selbst wenn die Flüssigkeit noch klar und farbig aussieht. Deshalb ist ein Wechsel nach Wartungsplan sinnvoll, auch wenn das Kühlsystem scheinbar normal funktioniert." },
    { type: "heading", text: "Übliche Kühlmittel-Wechselintervalle" },
    { type: "subheading", text: "Herkömmliches Kühlmittel mit anorganischen Zusätzen" },
    { type: "paragraph", text: "**Intervall:** Etwa alle 2 Jahre oder 48.000 km (30.000 Meilen)." },
    { type: "paragraph", text: "Vor allem in älteren Fahrzeugen verbreitet. Die Schutzstoffe halten nicht so lange, weshalb häufigere Wechsel vorgesehen sind. Häufig ist das Mittel grün oder gelb, die Farbe ist aber kein verlässliches Erkennungsmerkmal." },
    { type: "subheading", text: "OAT-Kühlmittel (Organic Acid Technology)" },
    { type: "paragraph", text: "**Intervall:** Etwa alle 5 Jahre oder 160.000 km (100.000 Meilen)." },
    { type: "paragraph", text: "Kommt in vielen modernen Fahrzeugen zum Einsatz. Organische Säuretechnologie ermöglicht längere Standzeiten. Das Mittel ist häufig orange, rot oder rosa. Nicht wahllos mit herkömmlichem Kühlmittel mischen." },
    { type: "subheading", text: "HOAT-Kühlmittel (Hybrid Organic Acid Technology)" },
    { type: "paragraph", text: "**Intervall:** Häufig ungefähr 5 Jahre, je nach Freigabe unterschiedlich." },
    { type: "paragraph", text: "HOAT kombiniert verschiedene Korrosionsschutz-Technologien und wird von mehreren Herstellern eingesetzt. Wechselintervall und Mischbarkeit hängen von der genauen Rezeptur ab." },
    { type: "callout", tone: "warning", title: "Wichtig", body: "Die Farbe sagt nicht zuverlässig aus, welche Kühlmittel-Spezifikation enthalten ist. Hersteller können für ähnliche Rezepturen verschiedene Farben verwenden. Entscheidend ist die Freigabe in der Betriebsanleitung." },
    { type: "heading", text: "Hinweise, dass das Kühlsystem früher geprüft werden sollte" },
    { type: "subheading", text: "Die Motortemperatur steigt ungewöhnlich stark" },
    { type: "paragraph", text: "Wenn die Temperaturanzeige über den gewohnten Bereich steigt, könnte das Kühlsystem an Wirkung verlieren. Prüfe bei abgekühltem Motor zunächst den Kühlmittelstand und lass mögliche Lecks oder ein defektes Thermostat untersuchen." },
    { type: "subheading", text: "Der Kühlmittelstand fällt unter Minimum" },
    { type: "paragraph", text: "Ein dichtes Kühlsystem sollte normalerweise keine Flüssigkeit verlieren. Ein sinkender Stand deutet häufig auf eine Undichtigkeit hin - etwa an Schläuchen, Kühler, Ausgleichsbehälter oder im Motor. Nachfüllen ohne Ursachenklärung behebt das Problem nicht." },
    { type: "subheading", text: "Das Kühlmittel ist rostbraun oder enthält Schmutzpartikel" },
    { type: "paragraph", text: "Nachlassender Korrosionsschutz kann Rost und Ablagerungen verursachen. Trübes, schlammiges oder bräunliches Kühlmittel sollte untersucht werden; häufig ist eine Spülung des Kühlsystems nötig." },
    { type: "subheading", text: "Süßlicher Geruch aus dem Motorraum" },
    { type: "paragraph", text: "Kühlmittel riecht charakteristisch süßlich. Ein solcher Geruch außen am Auto oder im Innenraum kann auf ein Leck hinweisen. Ignoriere das nicht: Kühlmittelverlust kann zur Überhitzung führen." },
    { type: "subheading", text: "Die Heizung wird nicht mehr richtig warm" },
    { type: "paragraph", text: "Die Innenraumheizung nutzt Wärme aus dem Kühlkreislauf. Deutlich geringere Heizleistung kann auf einen niedrigen Kühlmittelstand, Luft im System oder ein fehlerhaftes Thermostat hinweisen." },
    { type: "subheading", text: "Weißer Rauch oder Dampf aus dem Auspuff" },
    { type: "paragraph", text: "Etwas Kondenswasser bei kaltem Auspuff ist normal. Anhaltender dichter weißer Rauch kann dagegen bedeuten, dass Kühlmittel in den Brennraum gelangt, etwa bei einer defekten Zylinderkopfdichtung. Das sollte zeitnah in einer Werkstatt geprüft werden." },
    { type: "heading", text: "Was passiert, wenn man den Kühlmittelwechsel ignoriert?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Korrosion an Kühler, Wasserpumpe, Wärmetauscher und Zylinderkopf",
        "Kalk- und Schmutzablagerungen, die die Kühlleistung verschlechtern",
        "Überhitzung mit möglichen Schäden an der Zylinderkopfdichtung oder am Motor",
        "Verschleiß an Dichtungen der Wasserpumpe durch gealtertes, saures Kühlmittel",
        "Verstopfung des Heizungswärmetauschers durch Ablagerungen",
      ],
    },
    { type: "heading", text: "Kühlmittelwechsel dokumentieren" },
    { type: "paragraph", text: "Notiere den Wechsel mit Datum, Kilometerstand und verwendeter Kühlmittel-Spezifikation. Gerade bei Langzeit-Kühlmitteln ist das Datum wichtig. Bei kürzeren Intervallen solltest du auch die Kilometerleistung im Blick behalten." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des Wechsels beziehungsweise der Spülung",
        "Kilometerstand beim Service",
        "Verwendeter Kühlmitteltyp (z. B. OAT, HOAT oder herkömmlich)",
        "Anmerkungen zum Zustand des alten Kühlmittels",
      ],
    },
    { type: "paragraph", text: "In CarCare Diary kannst du Arbeiten am Kühl- oder Flüssigkeitssystem mit Datum und Kilometerstand eintragen und eine Erinnerung für den nächsten Wartungstermin festlegen." },
    { type: "heading", text: "Sicherheitshinweis" },
    { type: "paragraph", text: "**Öffne niemals den Kühlerdeckel oder den Deckel des Kühlmittel-Ausgleichsbehälters bei warmem oder heißem Motor.** Das Kühlsystem steht unter Druck; die Flüssigkeit kann deutlich über 100 °C heiß werden. Lass den Motor vollständig abkühlen, bevor du den Stand kontrollierst oder Kühlmittel nachfüllst." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-kuehlmittel-wechseln",
  cta: {
    kind: "interval",
    headline: "Kühlmittelwechsel nach Datum und Kilometerstand verfolgen",
    endHeadline: "Deine Kühlmittelwechsel übersichtlich dokumentiert",
    image: "log",
    subtitle: "Erfasse jeden Service mit Datum und Kilometerstand und lass dich an anstehende Wartungen erinnern.",
    endSubtitle: "Erfasse Wartungen, Kilometerstände und die Fahrzeughistorie direkt auf deinem Smartphone.",
    imageAlt: "CarCare Diary: Eintrag für eine Fahrzeugwartung hinzufügen",
  },
  seo: {
    title: "Kühlmittel wechseln: Intervalle und Warnzeichen | CarCare Diary",
    description: "Wann muss Kühlmittel gewechselt werden? Erfahre mehr über Frostschutz, Wechselintervalle, Leckanzeichen und die Dokumentation deiner Wartung.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-coolant" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-coolant" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whenToChangeCoolantDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
