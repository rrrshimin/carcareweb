import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/lenkrad-vibriert-ursachen";

const faqs = [
  {
    question: "Ist ein vibrierendes Lenkrad gefährlich?",
    answer: "Das hängt von Ursache und Stärke ab. Leichte Vibration durch Radunwucht ist oft zunächst lästig, sollte aber behoben werden. Zittern beim Bremsen, nach einem Radeinschlag oder durch ein beschädigtes Radlager ist sicherheitsrelevant und muss zeitnah geprüft werden. Ein stark beschädigtes Radlager kann schwerwiegend versagen.",
  },
  {
    question: "Kann zu niedriger Reifendruck das Lenkrad vibrieren lassen?",
    answer: "Niedriger Druck erzeugt normalerweise nicht die typische rhythmische Schwingung einer Radunwucht. Deutlich zu wenig Luft kann jedoch das Fahrverhalten verschlechtern, ungleichmäßigen Abrieb fördern und ein instabiles Lenkgefühl verursachen. Den Druck zu korrigieren ist ein sinnvoller erster Schritt.",
  },
  {
    question: "Kann Auswuchten ein vibrierendes Lenkrad beheben?",
    answer: "Wenn das Zittern hauptsächlich bei höherem Tempo und nicht beim Bremsen auftritt, ist eine Radunwucht eine häufige Ursache. Beim Auswuchten gleichen kleine Gewichte die Massenverteilung aus. Bleibt das Problem, sollten Reifen, Achsgeometrie und Fahrwerk überprüft werden.",
  },
  {
    question: "Was ist der Unterschied zwischen Auswuchten und Achsvermessung?",
    answer: "Beim **Auswuchten** wird die Massenverteilung von Reifen und Felge korrigiert, um geschwindigkeitsabhängige Schwingungen zu reduzieren. Bei der **Achsvermessung** werden die Winkel der Räder zum Fahrzeug eingestellt, um Geradeauslauf, Reifenverschleiß und Fahrverhalten zu verbessern. Beides sind unterschiedliche Arbeiten.",
  },
  {
    question: "Können verschlissene Bremsscheiben Lenkradvibrationen verursachen?",
    answer: "Ja. Unterschiedliche Scheibendicke oder ungleichmäßige Ablagerungen können ein wechselndes Bremsmoment erzeugen. Das ist meist im Bremspedal, manchmal auch im Lenkrad spürbar. Die Werkstatt prüft Scheiben und Beläge und entscheidet über Instandsetzung oder Ersatz.",
  },
  {
    question: "Wie dokumentiere ich Reifen- und Bremsenservice?",
    answer: "Halte Reifenpositionswechsel, Auswuchten, Achsvermessungen und den Wechsel von Belägen oder Scheiben mit Datum und Kilometerstand fest. CarCare Diary unterstützt getrennte Servicehistorien pro Fahrzeug.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Lenkrad vibriert",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum vibriert mein Lenkrad?",
    lede: "Wenn das Lenkrad zittert oder flattert, deutet das häufig auf ein Problem hin, das überprüft werden sollte. Entscheidend ist der Zeitpunkt: **bei Autobahntempo, beim Bremsen, nach einem Schlagloch oder dauerhaft**. Manche Ursachen sind vergleichsweise einfach zu beheben, andere betreffen die Fahrsicherheit.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dies sind mögliche Ursachen, keine Diagnose. Wenn Bremswirkung oder Lenkbarkeit leiden oder die Vibration nach einem starken Aufprall begann, sicher anhalten und das Fahrzeug prüfen lassen.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "- **Bei Autobahntempo:** Radunwucht, Reifenschaden oder verschlissenes Radlager. - **Beim Bremsen:** Ungleichmäßige Bremsscheibenoberfläche oder klemmender Bremssattel. - **Nach Schlagloch oder Bordsteinkontakt:** Verstellte Achsgeometrie, verbogene Felge oder Reifenschaden.",
  },
  blocks: [
    { type: "heading", text: "Häufige Ursachen nach Fahrsituation" },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Lenkrad vibriert bei Autobahntempo (etwa 70–120 km/h)",
          items: [
            "**Radunwucht:** Schon kleine Unterschiede in der Massenverteilung eines Rades erzeugen mit zunehmender Geschwindigkeit Schwingungen, die über das Fahrwerk ins Lenkrad gelangen. Fachgerechtes Auswuchten korrigiert diese Unwucht.",
            "**Beschädigter oder unrunder Reifen:** Standplatten, Beulen oder innere Strukturschäden können rhythmische Vibrationen auslösen. Ein beschädigter Reifen muss fachlich geprüft und gegebenenfalls ersetzt werden.",
            "**Verschlissenes oder lockeres Radlager:** Kann zusammen mit der Vibration ein geschwindigkeitsabhängiges Brummen oder Mahlen verursachen. Radlager sind sicherheitsrelevant; ein schwerer Defekt kann zum Verlust der Radführung führen.",
          ],
        },
        {
          title: "Lenkrad vibriert beim Bremsen",
          items: [
            "**Ungleichmäßige Bremsscheibendicke oder Oberflächenablagerungen:** Die Beläge greifen nicht über die ganze Umdrehung gleichmäßig. Das kann besonders bei mittlerem und starkem Bremsen im Pedal und Lenkrad pulsieren.",
            "**Schwergängiger Bremssattel:** Eine Seite bremst stärker oder löst nicht vollständig. Das Auto kann beim Bremsen ziehen und das Lenkrad zittern.",
          ],
        },
        {
          title: "Vibration nach Schlagloch oder Bordsteinkontakt",
          items: [
            "**Verstellte Radgeometrie:** Ein heftiger Stoß kann Spur- oder Sturzwerte verändern und damit Ziehen, Vibrationen oder ungleichmäßigen Reifenabrieb begünstigen.",
            "**Verbogene Felge oder geschädigter Reifen:** Auch bei unauffälliger Reifenaußenseite können die Karkasse oder Felge beschädigt sein. Fachlich prüfen lassen.",
            "**Beschädigtes Gleichlaufgelenk oder Antriebswelle:** Kann sich durch Ruckeln beim Beschleunigen oder in langsamen Kurven bemerkbar machen.",
          ],
        },
        {
          title: "Vibration zusammen mit ungleichmäßigem Reifenverschleiß",
          items: [
            "**Ungleichmäßig abgefahrene Reifen:** Sägezahn-, Auswaschungs- oder andere starke Abriebbilder schaffen eine unruhige Abrollfläche.",
            "**Verschlissene Stoßdämpfer oder Federbeine:** Wenn das Rad nicht mehr ausreichend gedämpft wird, kann es springen. Das begünstigt Auswaschungen und Lenkradvibrationen.",
          ],
        },
      ],
    },
    { type: "heading", text: "Wann du nicht weiterfahren solltest" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Die Vibration setzt plötzlich und stark ein, besonders nach einem Aufprall.",
        "Bremsweg, Bremsverhalten oder Spurtreue sind deutlich schlechter.",
        "Deutliches Mahlen oder Brummen begleitet das Zittern.",
        "Eine Felge ist sichtbar verbogen oder der Reifen beschädigt.",
      ],
    },
    { type: "heading", text: "Was du zuerst prüfen kannst" },
    { type: "paragraph", text: "Prüfe den vorgeschriebenen Reifendruck und sieh Reifen und Felgen auf erkennbare Schäden an. Beobachte, bei welcher Geschwindigkeit und in welcher Situation das Lenkrad zittert. Bei sicherheitsrelevanten Symptomen nicht versuchen, den Fehler durch weitere Probefahrten einzugrenzen. Räder auswuchten, Reifen prüfen und bei Bedarf Achsgeometrie und Fahrwerk kontrollieren lassen." },
    { type: "heading", text: "Was die Wartungshistorie verraten kann" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Wann die Räder zuletzt ausgewuchtet wurden.",
        "Daten zu Achsvermessung und Reifenpositionswechsel.",
        "Zustand und Erneuerung von Bremsscheiben und Bremsbelägen.",
        "Frühere Reifen- und Felgenschäden nach Schlaglöchern.",
        "Arbeiten an Radlagern, Stoßdämpfern oder Fahrwerk.",
      ],
    },
    { type: "heading", text: "Reifen- und Bremsenservice dokumentieren" },
    { type: "paragraph", text: "CarCare Diary kann Reifenwechsel, Auswuchten, Achsvermessungen und Bremsarbeiten mit Datum und Kilometerstand festhalten. So lässt sich prüfen, was zuletzt gemacht wurde und ob ein neues Geräusch oder Zittern danach auftrat." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "lenkrad-vibriert-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Lenkrad vibriert: Ursachen beim Fahren & Bremsen | CarCare Diary",
    description: "Warum zittert dein Lenkrad bei 80–120 km/h oder beim Bremsen? Mögliche Ursachen an Reifen, Rädern, Bremsen und Fahrwerk.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-steering-wheel-shaking" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-steering-wheel-shaking" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsMySteeringWheelShakingDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
