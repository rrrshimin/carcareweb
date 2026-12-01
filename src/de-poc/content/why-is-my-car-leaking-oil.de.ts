import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/oelverlust-auto-ursachen";

const faqs = [
  {
    question: "Darf ich mit einem Ölleck weiterfahren?",
    answer: "Das hängt vom Ausmaß ab. Sehr geringes Schwitzen ohne messbaren Ölverlust kann unter Beobachtung beim nächsten Service geklärt werden. Bei sinkendem Ölstand, Rauch oder leuchtender Öldruckwarnung ist Weiterfahren nicht sicher. Zu wenig Öl kann innerhalb kurzer Zeit schwere, irreparable Motorschäden verursachen.",
  },
  {
    question: "Was bedeutet die rote Öldruckwarnleuchte?",
    answer: "Sie weist auf einen Öldruck unterhalb des sicheren Bereichs hin. Ursachen können ein größeres Leck, sehr niedriger Ölstand, Probleme mit der Ölpumpe oder verstopfte Ölkanäle sein. **Sobald es sicher möglich ist, anhalten, Motor abstellen und nicht weiterfahren.** Ölstand prüfen und fachliche Hilfe holen.",
  },
  {
    question: "Was könnte statt Motoröl unter dem Auto liegen?",
    answer: "Motoröl ist meist dunkel und ölig. Getriebeöl kann rot oder braun sein; Kühlmittel ist häufig farbig und riecht süßlich. Bremsflüssigkeit wirkt meist klar bis bernsteinfarben und ist sicherheitskritisch. Servolenkungsöl kann ähnlich wie Getriebeöl aussehen. Reines Wasser von der Klimaanlage ist meist normal. Lage, Geruch und Farbe liefern Hinweise, aber keine sichere Diagnose.",
  },
  {
    question: "Kann ein lockerer Ölfilter undicht sein?",
    answer: "Ja. Wurde der Filter beim letzten Ölwechsel nicht korrekt befestigt oder liegt die Dichtung nicht richtig an, kann am Filtergehäuse Öl austreten. Bei einem frisch aufgetretenen Leck kurz nach dem Ölwechsel sollten Ölfilter und Ablassschraube geprüft werden.",
  },
  {
    question: "Wie findet eine Werkstatt die Ursache des Öllecks?",
    answer: "Manchmal lässt sich eine Undichtigkeit durch Sichtkontrolle von Filter, Ablassschraube und Motordichtungen erkennen. Bei schwer auffindbaren Stellen kann eine Werkstatt ein geeignetes UV-Kontrastmittel verwenden und den Austritt unter UV-Licht verfolgen. Bei älteren Motoren sind auch mehrere kleine Lecks möglich.",
  },
  {
    question: "Wie kann ich Ölverlust und Reparaturen nachverfolgen?",
    answer: "Dokumentiere jeden Ölwechsel mit Datum und Kilometerstand. Notiere die Stelle des Ölflecks, die Entwicklung des Ölstands und alle durchgeführten Reparaturen. In CarCare Diary lassen sich diese Informationen als Notizen zu Wartungseinträgen speichern.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Ölverlust am Auto",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum verliert mein Auto Motoröl?",
    lede: "Ein Ölleck sollte geprüft und nicht ignoriert werden. Zu wenig Motoröl kann schon nach kurzer Zeit schwere Schäden verursachen. Häufige Stellen sind **Ölablassschraube, Ölfilter, Ventildeckeldichtung, Ölwannendichtung und Wellendichtringe**. Prüfe zuerst Ölstand und Warnleuchten, bevor du nach der Undichtigkeit suchst.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  shortAnswer: {
    label: "Kurzantwort",
    body: "Eine verschlissene Dichtung der Ölablassschraube, ein undichter Ölfilter, die Ventildeckel- oder Ölwannendichtung sowie Motorwellendichtungen gehören zu den typischen Ursachen. **Leuchtet die rote Öldruckwarnleuchte, ist der Ölstand kritisch niedrig oder tritt Rauch aus dem Motorraum aus, nicht weiterfahren.** Sicher anhalten, Motor abstellen und Hilfe organisieren. **Nicht weiterfahren, wenn:** - die rote Ölkannen-Warnleuchte leuchtet; - der Ölstand am Peilstab auf oder unter MIN liegt; - Rauch oder Dampf aus dem Motorraum kommt; - schnell große Öltropfen oder eine Pfütze entstehen. Dieser Artikel ist eine Orientierung und ersetzt keine Diagnose.",
  },
  blocks: [
    { type: "heading", text: "Ölstand und Warnleuchte zuerst kontrollieren" },
    { type: "paragraph", text: "Der Ölstand kann bei abgestelltem Motor auf ebenem Untergrund nach den Vorgaben im Handbuch geprüft werden. Eine rote **Öldruckwarnleuchte** ist besonders ernst zu nehmen: Sie zeigt zu geringen Öldruck an, nicht bloß einen anstehenden Ölwechsel. Weiterfahren kann den Motor zerstören. Auch stark sinkender Ölstand oder Rauch sind Gründe, das Fahrzeug nicht weiterzubewegen, bevor die Ursache geklärt ist." },
    { type: "heading", text: "Nicht jeder Fleck unter dem Auto ist Motoröl" },
    {
      type: "table",
      headers: ["Flüssigkeit", "Typisches Aussehen", "Hinweise"],
      rows: [
        ["Motoröl", "Braun bis schwarz, ölig", "Häufig unter Motor oder vorderem Fahrzeugbereich; heiß mitunter verbrannter Geruch"],
        ["Kühlmittel", "Oft grün, orange oder rosa", "Häufig süßlicher Geruch; Stand bei kaltem Motor prüfen"],
        ["Getriebeöl", "Je nach Typ rot bis braun, ölig", "Meist im Bereich des Getriebes"],
        ["Bremsflüssigkeit", "Klar bis hell bernsteinfarben", "Oft im Bereich der Räder oder des Hauptbremszylinders; sicherheitskritisch"],
        ["Servolenkungsöl", "Rot, bernsteinfarben oder klar", "Bei hydraulischer Lenkung oft vorne an Lenkgetriebe oder Leitungen"],
        ["Klimaanlagen-Kondenswasser", "Klar und geruchlos", "Im warmen Wetter normal"],
      ],
    },
    { type: "paragraph", text: "Farbe und Geruch können helfen, sind aber keine sichere Identifizierung. **Bei Verdacht auf Bremsflüssigkeitsverlust nicht weiterfahren.**" },
    { type: "heading", text: "Häufige Ursachen für Motorölverlust" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Ölablassschraube oder Dichtring:** Die Schraube wird beim Ölwechsel gelöst. Ist das Gewinde beschädigt oder der Dichtring verschlissen beziehungsweise vergessen, kann die Stelle tropfen. Auffällig oft kurz nach einem Ölwechsel.",
        "**Ölfilterdichtung:** Ein nicht korrekt montierter Filter oder eine schlecht sitzende Dichtung kann im Filterbereich undicht werden. Tritt nach einem Ölwechsel Öl aus, sollten Filter und Ablassschraube zuerst geprüft werden.",
        "**Ventildeckeldichtung:** Die Gummidichtung oben am Motor kann mit der Zeit hart und rissig werden. Öl läuft dann an den Seiten herunter oder gelangt auf heiße Bauteile, was nach verbranntem Öl riechen kann.",
        "**Ölwannendichtung:** Die Abdichtung der Ölwanne unten am Motor kann altern und eher einen langsamen, dauerhaften Verlust als ein plötzlich großes Leck verursachen.",
        "**Hinterer Kurbelwellendichtring:** An der Verbindung zwischen Motor und Getriebe kann Öl austreten, oft im Bereich der Getriebeglocke.",
        "**Nockenwellen- oder weitere Kurbelwellendichtringe:** Dichtungen rotierender Wellen können undicht werden; solche Lecks werden mitunter bei Arbeiten am Zahn- oder Keilrippenriemen entdeckt.",
      ],
    },
    { type: "heading", text: "Welche Angaben aus der Wartungshistorie helfen?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Datum des letzten Ölwechsels: Bei kurzem zeitlichem Abstand kommen Ablassschraube und Filter als Ursache infrage.",
        "Frühere Hinweise auf defekte Dichtungen oder den Filter.",
        "Geschwindigkeit, mit der der Ölstand sinkt.",
        "Frühere Reparaturen an undichten Stellen und deren Ergebnis.",
      ],
    },
    { type: "heading", text: "Ölwechsel und Lecks dokumentieren" },
    { type: "paragraph", text: "CarCare Diary kann Ölwechsel mit Datum und Kilometerstand speichern. Ergänze Notizen dazu, **wo Öl gefunden wurde, ob der Stand sank und was die Werkstatt repariert hat**. Eine solche Historie erleichtert die Einordnung wiederkehrender Lecks." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "oelverlust-auto-ursachen",
  cta: {
    kind: "symptom",
    headline: "CarCare Diary kostenlos herunterladen",
    endHeadline: "Wartungshistorie auf dem Smartphone",
    image: "log",
    imageAlt: "CarCare Diary: Wartungseintrag hinzufügen",
  },
  seo: {
    title: "Auto verliert Öl: Ursachen & was du prüfen solltest | CarCare Diary",
    description: "Ölflecken unter dem Auto? Mögliche Ursachen von Ölfilter bis Dichtung, Warnzeichen bei niedrigem Öldruck und Hinweise zur Reparaturhistorie.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-leaking-oil" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-leaking-oil" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyIsMyCarLeakingOilDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
