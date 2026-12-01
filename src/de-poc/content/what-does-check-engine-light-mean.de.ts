import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/motorkontrollleuchte-leuchtet-ursachen";

const faqs = [
  {
    question: "Kann ich mit leuchtender Motorkontrollleuchte weiterfahren?",
    answer: "Bei dauerhaft leuchtender MKL ohne weitere Symptome ist eine vorsichtige Fahrt zu einer Werkstatt häufig möglich, aber der Fehler sollte bald geprüft werden. **Blinkt die Leuchte**, deutet das oft auf eine aktive Fehlzündung hin, die den Katalysator beschädigen kann. Reduziere die Belastung; bei starkem Ruckeln oder Leistungsverlust halte sicher an und fahre nicht weiter.",
  },
  {
    question: "Was ist der Unterschied zwischen einer leuchtenden und einer blinkenden MKL?",
    answer: "Eine dauerhaft leuchtende MKL weist auf einen gespeicherten Fehler hin, der nicht zwingend sofort kritisch sein muss. Blinken deutet auf einen aktiven, dringlichen Fehler hin, häufig eine Fehlzündung. Weiterfahren unter starker Belastung kann den Katalysator beschädigen.",
  },
  {
    question: "Wie finde ich heraus, welcher Fehlercode gespeichert wurde?",
    answer: "Der Fehlerspeicher lässt sich mit einem kompatiblen OBD-II-Diagnosegerät oder in einer Werkstatt auslesen. Manche Teilehändler bieten diesen Service ebenfalls an. Der Code zeigt den betroffenen Bereich, ist aber allein noch keine vollständige Ursachenanalyse.",
  },
  {
    question: "Kann die Motorkontrollleuchte von selbst ausgehen?",
    answer: "Ja. Wenn die Ursache nicht mehr besteht, etwa nach dem Festziehen eines losen Tankdeckels, kann die Leuchte nach mehreren Fahrzyklen ausgehen. Besteht das eigentliche Problem fort, bleibt sie an oder erscheint erneut. Das bloße Löschen des Fehlercodes behebt keinen Defekt.",
  },
  {
    question: "Ist die Motorkontrollleuchte dasselbe wie die Serviceanzeige?",
    answer: "Nein. Die MKL signalisiert einen durch die Fahrzeugdiagnose erkannten Fehler. Eine Service- oder Wartungsanzeige, oft mit Schraubenschlüssel-Symbol, erinnert dagegen an eine planmäßige Wartung nach Zeit oder Kilometerstand.",
  },
  {
    question: "Wie dokumentiere ich Reparaturen nach einer Motorkontrollleuchte?",
    answer: "Notiere den OBD-Fehlercode, die Diagnose, reparierte oder ersetzte Bauteile, Datum und Kilometerstand. In CarCare Diary kannst du diese Angaben in den Notizen zum Reparatureintrag festhalten und später wiederfinden.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Motorkontrollleuchte",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Motorkontrollleuchte leuchtet: Was bedeutet das?",
    lede: "Die Motorkontrollleuchte (MKL, englisch „Check Engine“) zeigt an, dass die On-Board-Diagnose des Fahrzeugs einen Fehler erkannt und einen Fehlercode gespeichert hat. Leuchtet sie **dauerhaft**, solltest du die Ursache zeitnah prüfen lassen. **Blinkt** sie, kann ein aktiver Fehler wie eine Fehlzündung vorliegen, der den Katalysator schnell beschädigen kann. Die möglichen Auslöser reichen vom lockeren Tankdeckel bis zum defekten Sensor. Welcher Fehler tatsächlich gemeldet wurde, zeigt erst das Auslesen per OBD-Diagnosegerät.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dieser Artikel beschreibt typische Fehlerursachen und ersetzt keine Diagnose. Ein Fehlercode benennt oft ein betroffenes System oder einen Sensor, beweist aber noch nicht, welches Bauteil defekt ist.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "**Leuchtet die Motorkontrollleuchte dauerhaft**, wurde ein Fehler erkannt, der untersucht werden muss, aber nicht immer sofort kritisch ist. **Blinkt sie**, ist die Situation dringlicher: Reduziere die Geschwindigkeit, beschleunige nicht stark und halte an, sobald es sicher möglich ist - insbesondere bei unrundem Motorlauf, Leistungsverlust oder anderen Warnzeichen. Lass das Fahrzeug umgehend prüfen. Ein OBD-Diagnosegerät oder eine Werkstatt kann den gespeicherten Fehlercode auslesen.",
  },
  blocks: [
    { type: "heading", text: "Motorkontrollleuchte leuchtet oder blinkt: der Unterschied" },
    { type: "subheading", text: "Die Leuchte brennt dauerhaft" },
    { type: "paragraph", text: "Die Fahrzeugdiagnose hat einen Fehler erkannt und im Fehlerspeicher hinterlegt. Er muss nicht in diesem Moment aktiv sein. Wenn der Motor normal läuft und keine weiteren Warnzeichen auftreten, ist häufig noch eine vorsichtige Fahrt zur Werkstatt möglich. Ignorieren solltest du die Meldung trotzdem nicht." },
    { type: "subheading", text: "Die Motorkontrollleuchte blinkt" },
    { type: "paragraph", text: "Das deutet auf einen akuten Fehler hin, häufig auf Fehlzündungen. Nicht verbrannter Kraftstoff kann in den Abgastrakt gelangen und den Katalysator überhitzen. Vermeide starke Beschleunigung und hohe Belastung. Bei spürbar unrundem Lauf oder Leistungsverlust fahre nicht weiter, sondern halte sicher an und organisiere Hilfe." },
    { type: "heading", text: "Was du zuerst tun solltest" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Tankdeckel kontrollieren:** Prüfe, ob er richtig geschlossen ist. Bei manchen Fahrzeugen kann ein undichter Tankverschluss einen Fehler im Tankentlüftungssystem auslösen.",
        "**Auf weitere Symptome achten:** Läuft der Motor unruhig? Gibt es Leistungsverlust, seltsame Gerüche oder ungewöhnliche Geräusche?",
        "**Leuchtenverhalten merken:** Leuchtet die MKL konstant oder blinkt sie?",
        "**Fehlercode auslesen lassen:** Nutze einen passenden OBD-II-Scanner oder fahre zu einer Werkstatt. Nicht jeder Fehlercode bedeutet, dass sofort ein Sensor ausgetauscht werden muss.",
        "**Fehler nicht einfach löschen:** Bevor du den Code zurücksetzt, solltest du die Ursache verstehen und beheben. Sonst kann die Warnung wiederkehren oder die Diagnose erschwert werden.",
      ],
    },
    { type: "heading", text: "Häufige Ursachen für die Motorkontrollleuchte" },
    { type: "paragraph", text: "Die folgende Liste ist nicht vollständig. Fehlercodes weisen auf mögliche Fehlerbereiche hin; die tatsächliche Ursache muss weiter diagnostiziert werden." },
    { type: "subheading", text: "Lockerer, beschädigter oder fehlender Tankdeckel" },
    { type: "paragraph", text: "Ein undichter Tankdeckel kann Kraftstoffdämpfe entweichen lassen und eine Meldung des Verdunstungsemissionssystems auslösen. Nach dem korrekten Verschließen kann die Leuchte nach mehreren Fahrzyklen ausgehen, sofern keine andere Ursache vorliegt." },
    { type: "subheading", text: "Defekte Lambdasonde (Sauerstoffsensor)" },
    { type: "paragraph", text: "Lambdasonden messen den Sauerstoffgehalt im Abgas. Das Motorsteuergerät nutzt diese Werte zur Gemischregelung. Eine fehlerhafte Sonde kann den Verbrauch und die Abgaswerte verschlechtern und Fehlercodes auslösen." },
    { type: "subheading", text: "Fehlzündungen in einem oder mehreren Zylindern" },
    { type: "paragraph", text: "Fehlzündungen entstehen etwa durch verschlissene Zündkerzen, defekte Zündspulen, Probleme mit Einspritzdüsen oder fehlende Kompression. Sie können eine blinkende MKL verursachen und den Katalysator schädigen." },
    { type: "subheading", text: "Unzureichende Katalysatorwirkung" },
    { type: "paragraph", text: "Der Katalysator reduziert Schadstoffe im Abgas. Ein entsprechender Fehlercode kann auf einen gealterten Katalysator hindeuten, aber auch durch vorgelagerte Probleme wie eine defekte Lambdasonde oder wiederholte Fehlzündungen entstehen." },
    { type: "subheading", text: "Problem mit dem Luftmassenmesser (LMM)" },
    { type: "paragraph", text: "Der Luftmassenmesser ermittelt die angesaugte Luftmenge. Das Steuergerät verwendet den Wert für die Kraftstoffdosierung. Verschmutzung oder Defekte können den Motorlauf beeinträchtigen und eine Fehlermeldung auslösen." },
    { type: "subheading", text: "Störung im Tankentlüftungs-/EVAP-System" },
    { type: "paragraph", text: "Dieses System fängt Kraftstoffdämpfe aus dem Tank auf. Undichtigkeiten, darunter auch ein lockerer Tankdeckel, können Fehlercodes auslösen. Solche Fehler gehen nicht immer mit spürbaren Fahrsymptomen einher, sollten aber untersucht werden." },
    { type: "subheading", text: "Verschlissene Zündkerzen oder defekte Zündspulen" },
    { type: "paragraph", text: "Fehler der Zündanlage können Fehlzündungen auslösen. Die Fehlercodes können auf einzelne Zylinder hinweisen und die weitere Eingrenzung erleichtern." },
    { type: "heading", text: "Welche Wartungsdaten bei der Fehlersuche helfen" },
    { type: "paragraph", text: "Die Werkstatt profitiert von einer nachvollziehbaren Wartungshistorie. Besonders nützlich sind:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Letzter Wechsel von Zündkerzen und andere Arbeiten an der Zündanlage",
        "Wechsel von Motorluft- und Kraftstofffilter",
        "Ölwechselhistorie, insbesondere bei erheblich überzogenen Wartungsintervallen",
        "Frühere Motorkontrollleuchten-Fehlercodes und durchgeführte Reparaturen",
        "Kürzlich erfolgte Arbeiten an Sensoren oder abgasrelevanten Bauteilen",
      ],
    },
    { type: "heading", text: "Reparaturen und Fehlercodes dokumentieren" },
    { type: "paragraph", text: "Wurde der Fehler diagnostiziert und behoben, notiere den Fehlercode, die festgestellte Ursache, die durchgeführten Arbeiten sowie Datum und Kilometerstand. In CarCare Diary kannst du einem Wartungs- oder Reparatureintrag detaillierte Notizen hinzufügen. So lässt sich später nachvollziehen, ob ein Problem bereits aufgetreten ist und welche Reparatur geholfen hat." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "motorkontrollleuchte-leuchtet-ursachen",
  cta: {
    kind: "symptom",
    headline: "Reparaturen und Fehlercodes festhalten",
    endHeadline: "Behalte die Reparaturhistorie im Blick",
    image: "log",
    subtitle: "Dokumentiere, was an deinem Auto geprüft und repariert wurde - mit Datum, Kilometerstand und Notizen.",
    endSubtitle: "Wartungen und Reparaturen an einem Ort erfassen, statt später nach alten Werkstattbelegen zu suchen.",
    imageAlt: "CarCare Diary: Reparaturen dokumentieren",
  },
  seo: {
    title: "Motorkontrollleuchte leuchtet oder blinkt: Ursachen und Tipps | CarCare Diary",
    description: "Was bedeutet eine gelbe oder blinkende Motorkontrollleuchte? Erfahre die häufigsten Ursachen, wie du Fehlercodes ausliest und wann du anhalten solltest.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/what-does-check-engine-light-mean" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/what-does-check-engine-light-mean" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whatDoesCheckEngineLightMeanDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
