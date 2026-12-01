import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/wann-bremsbelaege-wechseln";

const faqs = [
  {
    question: "Wie lange halten Bremsbeläge?",
    answer: "Als grobe Orientierung gelten etwa 40.000 bis 80.000 km (25.000 bis 50.000 Meilen). Je nach Fahrweise, Belagmaterial, Gewicht und Streckenprofil kann die Lebensdauer deutlich kürzer oder länger sein. Regelmäßige Kontrollen sind verlässlicher als ein starrer Kilometerwert.",
  },
  {
    question: "Woran erkennt man verschlissene Bremsbeläge?",
    answer: "Typische Warnzeichen sind hohes Quietschen beim Bremsen, metallisches Schleifen, ein pulsierendes Pedal, ein längerer Bremsweg oder eine Bremsen-Warnleuchte. Lass die Ursache zeitnah prüfen.",
  },
  {
    question: "Verschleißen vordere Bremsbeläge schneller als hintere?",
    answer: "Meist ja. Wegen der Gewichtsverlagerung beim Verzögern übernehmen die Vorderradbremsen in vielen Fahrzeugen einen größeren Teil der Bremsarbeit.",
  },
  {
    question: "Kann ich meine Bremsbeläge selbst kontrollieren?",
    answer: "Bei manchen Felgen lässt sich die Belagstärke durch die Speichen erkennen. Eine genaue Messung sollte eine Fachwerkstatt vornehmen. Viele Hersteller empfehlen den Wechsel bei ungefähr 2 bis 3 mm verbleibendem Reibbelag, aber die Vorgaben können variieren.",
  },
  {
    question: "Sollte man Bremsbeläge auf beiden Seiten gleichzeitig wechseln?",
    answer: "Ja. Bremsbeläge werden grundsätzlich achsweise auf der linken und rechten Seite zusammen gewechselt. Ein einseitiger Wechsel kann zu unterschiedlichen Bremskräften führen.",
  },
  {
    question: "Wie dokumentiere ich den letzten Bremsbelagwechsel?",
    answer: "Erfasse Datum, Kilometerstand, betroffene Achse und bei Bedarf den Belagtyp. In CarCare Diary kannst du dafür einen Bremsenservice-Eintrag anlegen und die nächste Kontrolle nach Zeit oder Kilometerstand vormerken.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Bremsbeläge wechseln",
  hero: {
    category: "Wartung",
    readTime: "5 Min. Lesezeit",
    title: "Wann müssen Bremsbeläge gewechselt werden?",
    lede: "Die Lebensdauer von Bremsbelägen schwankt stärker als bei vielen anderen Verschleißteilen. Bei einem stark beladenen Stadtauto können sie nach weniger als 30.000 km verschlissen sein, bei einem überwiegend auf Autobahnen gefahrenen Fahrzeug deutlich über 70.000 km halten. Fahrstil, Belagmaterial, Fahrzeuggewicht und Straßenbedingungen spielen eine Rolle. Eine Sichtprüfung ist verlässlicher als ein fester Kilometerwert. Wer die Warnzeichen kennt, kann rechtzeitig reagieren, bevor die Verkehrssicherheit leidet.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: August 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Bremsbeläge halten häufig etwa **40.000 bis 80.000 km (25.000 bis 50.000 Meilen)**, aber der tatsächliche Verschleiß kann stark davon abweichen. Vordere Beläge verschleißen meist schneller als hintere. Lass die Bremsbeläge bei jedem Reifenwechsel oder mindestens einmal jährlich kontrollieren. Verlass dich nicht allein auf den Kilometerstand. *Allgemeine Orientierung - beachte die Vorgaben deines Fahrzeugherstellers.*",
  },
  blocks: [
    { type: "heading", text: "Wie lange halten Bremsbeläge normalerweise?" },
    { type: "paragraph", text: "Es gibt kaum ein Wartungsintervall, das so stark vom Einsatz abhängt. Selbst identische Beläge am selben Automodell können je nach Fahrbedingungen sehr unterschiedlich lange halten." },
    { type: "subheading", text: "Autobahnfahrten mit sanftem Bremsen" },
    { type: "paragraph", text: "**Einschätzung:** Eher am oberen Ende der Spannweite." },
    { type: "paragraph", text: "Wer gleichmäßig fährt und selten stark bremsen muss, beansprucht die Beläge weniger. Das verlängert ihre Lebensdauer." },
    { type: "subheading", text: "Stadtverkehr mit häufigem Anhalten" },
    { type: "paragraph", text: "**Einschätzung:** Eher am unteren Ende der Spannweite." },
    { type: "paragraph", text: "Stop-and-go-Verkehr erfordert viele Bremsvorgänge. Im dichten Stadtverkehr verschleißen Beläge oft deutlich schneller." },
    { type: "subheading", text: "Bergige Strecken" },
    { type: "paragraph", text: "**Einschätzung:** Teilweise deutlich kürzere Lebensdauer." },
    { type: "paragraph", text: "Die Motorbremse hilft, aber auf langen steilen Abfahrten müssen die Betriebsbremsen häufig und anhaltend arbeiten. In bergigen Regionen sind regelmäßige Kontrollen besonders wichtig." },
    { type: "subheading", text: "Anhängerbetrieb oder schwere Beladung" },
    { type: "paragraph", text: "**Einschätzung:** Kürzer als der Durchschnitt." },
    { type: "paragraph", text: "Je höher die Gesamtmasse, desto mehr Bewegungsenergie muss beim Bremsen abgebaut werden. Regelmäßige schwere Lasten beschleunigen den Verschleiß von Belägen und Bremsscheiben." },
    { type: "paragraph", text: "Deshalb empfehlen Hersteller oft eine Bremsenkontrolle bei jedem Reifenwechsel oder bei jeder zweiten Inspektion statt einer starren Kilometergrenze." },
    { type: "heading", text: "Warnzeichen für verschlissene Bremsbeläge" },
    { type: "paragraph", text: "Fünf Symptome sind besonders wichtig. Manche sind als Verschleißanzeige vorgesehen, andere deuten bereits auf ein Problem hin:" },
    { type: "subheading", text: "Quietschen oder Pfeifen beim Bremsen" },
    { type: "paragraph", text: "Viele Bremsbeläge besitzen einen metallischen Verschleißanzeiger. Ist der Belag weit abgenutzt, erzeugt dieser ein hochfrequentes Geräusch. Das ist als Warnung gedacht und sollte nicht ignoriert werden." },
    { type: "subheading", text: "Kratz- oder Schleifgeräusche von Metall auf Metall" },
    { type: "paragraph", text: "Wenn der Reibbelag vollständig abgenutzt ist, kann die metallische Trägerplatte an der Bremsscheibe schleifen. Dadurch entstehen schnell Schäden an der Scheibe. Lass die Bremse umgehend prüfen und vermeide das Weiterfahren." },
    { type: "subheading", text: "Vibrationen oder Pulsieren im Bremspedal" },
    { type: "paragraph", text: "Das kann auf ungleichmäßigen Verschleiß oder Probleme mit den Bremsscheiben, etwa durch Überhitzung, hinweisen. Auch wenn noch Belagmaterial vorhanden ist, muss die Bremsanlage kontrolliert werden." },
    { type: "subheading", text: "Längerer Bremsweg" },
    { type: "paragraph", text: "Braucht das Fahrzeug spürbar länger zum Anhalten, können verschlissene Beläge eine Ursache sein. Das ist sicherheitsrelevant und erfordert eine zeitnahe Überprüfung." },
    { type: "subheading", text: "Bremsen-Warnleuchte im Cockpit" },
    { type: "paragraph", text: "Manche Fahrzeuge haben elektronische Verschleißsensoren. Welche Störung eine Warnleuchte tatsächlich anzeigt, steht in der Betriebsanleitung deines Fahrzeugs." },
    { type: "heading", text: "Was passiert, wenn man verschlissene Bremsbeläge ignoriert?" },
    { type: "paragraph", text: "Bremsen gehören zu den sicherheitskritischen Bauteilen. Wer erkennbare Verschleißzeichen ignoriert, riskiert mehr als unangenehme Geräusche:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Schäden an den Bremsscheiben:** Metallkontakt kann Riefen und Verformungen verursachen. Statt nur der Beläge müssen dann auch die Scheiben ersetzt werden.",
        "**Schäden an den Bremssätteln:** Andauernder Metallkontakt kann weitere Bauteile beschädigen und die Reparatur verteuern.",
        "**Schlechtere Bremsleistung:** Der Bremsweg kann länger werden, gerade in Notfällen.",
        "**Nachlassende Wirkung bei hoher Temperatur:** Überlastete oder beschädigte Beläge können beim Bremsen an Wirkung verlieren.",
        "**Ungleichmäßiges Bremsen:** Bei stark unterschiedlichen Verschleißzuständen kann das Auto beim Bremsen zu einer Seite ziehen.",
      ],
    },
    { type: "paragraph", text: "Bremsbeläge sind deutlich günstiger als neue Bremsscheiben und Bremssättel. Wer frühzeitig reagiert, vermeidet häufig größere Folgeschäden." },
    { type: "heading", text: "Vorder- und Hinterradbremsen: Was verschleißt schneller?" },
    { type: "paragraph", text: "Bei den meisten Autos übernehmen die vorderen Bremsen einen größeren Teil der Bremsarbeit. Beim Verzögern verlagert sich das Gewicht nach vorn. Daraus ergibt sich häufig:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Vordere Beläge verschleißen meist schneller als hintere; in vielen Fällen um etwa 30 bis 50 %.",
        "Vordere Beläge werden deshalb oft häufiger gewechselt.",
        "Hintere Beläge können bei manchen Fahrzeugen deutlich länger halten.",
        "**Beläge immer achsweise wechseln:** links und rechts an derselben Achse gemeinsam.",
      ],
    },
    { type: "heading", text: "Bremsbelagwechsel dokumentieren" },
    { type: "paragraph", text: "Halte jeden Bremsenservice fest und notiere, welche Achse betroffen war und welchen Kilometerstand das Fahrzeug hatte. So kannst du spätere Kontrollen besser planen. Auch für eine Werkstatt sind diese Angaben hilfreich." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum und Kilometerstand jedes Bremsbelagwechsels",
        "Betroffene Achse: vorne, hinten oder beide",
        "Hersteller beziehungsweise Belagtyp, falls bekannt",
        "Hinweise zum Zustand der Bremsscheiben",
      ],
    },
    { type: "paragraph", text: "In CarCare Diary kannst du Arbeiten an den Bremsen mit Datum, Kilometerstand und Notizen eintragen. Für die nächste Kontrolle kannst du eine kilometerabhängige Erinnerung setzen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "wann-bremsbelaege-wechseln",
  cta: {
    kind: "replacement",
    headline: "Deine Bremsbelagwechsel dokumentieren",
    endHeadline: "Deine Bremsenwartung auf einen Blick",
    image: "log",
    subtitle: "Speichere Ersatzteil, Datum, Kilometerstand und Notizen zu jedem Wechsel - alles griffbereit auf deinem Smartphone.",
    endSubtitle: "Erfasse Services, behalte den Kilometerstand im Blick und speichere die Wartungshistorie auf deinem Smartphone.",
    imageAlt: "CarCare Diary: Eintrag für einen Fahrzeugservice hinzufügen",
  },
  seo: {
    title: "Bremsbeläge wechseln: Laufleistung und Warnzeichen | CarCare Diary",
    description: "Wie lange halten Bremsbeläge? Erfahre, welche Warnzeichen auf Verschleiß hinweisen, wann eine Kontrolle nötig ist und wie du Bremsenwartung dokumentierst.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-brake-pads" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-brake-pads" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-08-01",
  },
};

export const whenToReplaceBrakePadsDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
