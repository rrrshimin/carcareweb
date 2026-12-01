import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/de/blog/bremsen-quietschen-ursachen";

const faqs = [
  {
    question: "Sind quietschende Bremsen immer gefährlich?",
    answer: "Nicht unbedingt. Nach Regen, nächtlicher Kondensation oder bei den ersten morgendlichen Bremsungen ist kurzes Quietschen häufig und verschwindet, sobald die Scheibe trocken und frei von Flugrost ist. **Anhaltendes Quietschen bei jeder Bremsung oder Schleifgeräusche** sind aber nicht normal und sollten zeitnah untersucht werden.",
  },
  {
    question: "Was ist der Verschleißanzeiger am Bremsbelag?",
    answer: "Das ist bei vielen Belägen eine kleine Metalllasche, die beim Erreichen einer bestimmten Mindeststärke die Bremsscheibe berührt. Das erzeugt einen hohen Warnton, der auf den nötigen Belagwechsel aufmerksam macht. Ist das Geräusch beim Bremsen regelmäßig zu hören, sollten die Beläge bald geprüft werden.",
  },
  {
    question: "Können verglaste Bremsbeläge quietschen?",
    answer: "Ja. Durch starke Hitze kann sich auf Belag oder Scheibe eine harte, geglättete Reibfläche bilden, beispielsweise beim dauernden leichten Bremsen bergab oder durch fehlerhaftes Einbremsen. Die Beläge können quietschen und weniger wirksam bremsen. Eine Fachwerkstatt entscheidet, ob Beläge oder Bremsscheiben ersetzt beziehungsweise bearbeitet werden müssen.",
  },
  {
    question: "Wie lange darf ich mit quietschenden Bremsen weiterfahren?",
    answer: "Das hängt von der Ursache ab. Quietscht ein Verschleißanzeiger, sollten die Beläge in den nächsten Tagen geprüft werden. Bei Schleifgeräuschen, verringerter Bremsleistung oder verändertem Pedalgefühl **nicht weiterfahren**, sondern die Bremsen unmittelbar fachlich prüfen lassen. Bei Bremsproblemen ist eine frühe Untersuchung sicherer als eine Vermutung.",
  },
  {
    question: "Können neue Bremsbeläge quietschen?",
    answer: "Ja. In der Einbremsphase passen sich Belag und Scheibe aneinander an. Ein leichtes Geräusch kann nach einigen Hundert Kilometern verschwinden. Einige sportliche Belagmischungen sind generell geräuschfreudiger. Hält starkes Quietschen an, sollten die Montage und die gewählte Belagart überprüft werden.",
  },
  {
    question: "Wie dokumentiere ich Bremsenreparaturen?",
    answer: "Halte jeden Belag- und Scheibenwechsel sowie Bremsflüssigkeitsservice mit Datum, Kilometerstand, betroffener Achse, verwendeten Teilen und Befunden fest. CarCare Diary ermöglicht detaillierte Bremsen-Wartungseinträge mit Notizen und Hinweise zur nächsten Prüfung.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Bremsen quietschen",
  hero: {
    category: "Fehlersuche",
    readTime: "5 Min. Lesezeit",
    title: "Warum quietschen meine Bremsen?",
    lede: "Bremsengeräusche können harmlos oder ein dringendes Warnsignal sein. Ein kurzes, leichtes Quietschen nach Regen oder bei den ersten Bremsungen am Morgen kommt häufig vor. **Dauerhaftes Quietschen, Schleifen, ein pulsierendes Bremspedal oder nachlassende Bremswirkung sind dagegen nicht normal** und müssen überprüft werden. Bremsen sind sicherheitsrelevant. Im Zweifel solltest du eine Fachwerkstatt aufsuchen.",
  },
  lastUpdatedLabel: "Zuletzt aktualisiert: April 2026",
  prefaceCallout: {
    title: "Wichtig",
    body: "Dieser Ratgeber beschreibt mögliche Ursachen, ersetzt aber keine Diagnose. Bei schwächerer Bremswirkung, Schleifgeräuschen, Ziehen zur Seite oder einer Bremswarnleuchte halte an, sobald das sicher möglich ist, und lass die Bremsanlage prüfen.",
  },
  shortAnswer: {
    label: "Kurzantwort",
    body: "Häufige Ursachen sind **Verschleißanzeiger an Bremsbelägen, Bremsstaub, Feuchtigkeit und Flugrost, verglaste Beläge oder Bremsscheiben sowie lockere Bauteile**. Ein kurzes Quietschen nach Regen ist oft unproblematisch. Anhaltendes Quietschen, metallisches Schleifen oder Veränderungen der Bremsleistung sollten zeitnah untersucht werden.",
  },
  blocks: [
    { type: "heading", text: "Wann Bremsengeräusche sofort geprüft werden müssen" },
    { type: "paragraph", text: "**Lass die Bremsen unverzüglich prüfen, wenn du Folgendes bemerkst:**" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Schleifen oder Geräusche wie Metall auf Metall beim Bremsen",
        "Deutlich längerer Bremsweg",
        "Fahrzeug zieht beim Bremsen auf eine Seite",
        "Bremspedal fühlt sich weich oder schwammig an oder sinkt ungewöhnlich weit durch",
        "Vibrationen oder Pulsieren am Bremspedal",
        "Bremswarnleuchte im Kombiinstrument leuchtet",
      ],
    },
    { type: "heading", text: "Häufige Ursachen für quietschende Bremsen" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Verschleißanzeiger am Bremsbelag:** Viele Beläge haben einen kleinen metallischen Anzeiger, der ab einer bestimmten Restdicke an der Scheibe schleift und einen hohen, wiederkehrenden Ton erzeugt. Das ist eine beabsichtigte Warnung. Beläge zeitnah prüfen lassen.",
        "**Feuchtigkeit und Flugrost über Nacht:** Auf Bremsscheiben aus Eisen bildet sich bei Regen oder Standzeit oft oberflächlicher Rost. Die ersten Bremsvorgänge entfernen ihn meist, sodass das Geräusch schnell verschwindet. Dann ist es häufig unbedenklich.",
        "**Bremsstaub und Fremdkörper:** Feiner Staub oder kleine Partikel zwischen Belag und Scheibe können quietschen. Manchmal verschwindet das von selbst; sonst ist eine Reinigung bei der Bremsenprüfung nötig.",
        "**Verglaste Bremsbeläge oder Bremsscheiben:** Durch Überhitzung, etwa bei langem leichten Bremsen bergab, kann eine harte, glatte Oberfläche entstehen. Das kann Geräusche auslösen und die Bremswirkung reduzieren. Eine Werkstatt muss beurteilen, ob Ersatz oder Bearbeitung nötig ist.",
        "**Stark abgefahrene Beläge:** Ist das Reibmaterial über den Verschleißanzeiger hinaus abgetragen, kann die metallische Trägerplatte die Scheibe berühren. Ein mahlendes Schleifen ist dringender als bloßes Quietschen.",
        "**Lockere oder trockene Befestigungsteile:** Halteklammern, Dämpfbleche oder Bremssattelbauteile können sich lösen oder korrodieren. Das führt zu Klappern oder Quietschen, ohne dass der Belag zwingend verbraucht ist.",
        "**Neue Beläge beim Einbremsen:** Frisch montierte Beläge können in den ersten einigen Hundert Kilometern Geräusche machen, bis sich ihre Oberfläche an die Bremsscheibe angepasst hat. Bleibt das Geräusch, muss die Montage geprüft werden.",
      ],
    },
    { type: "heading", text: "Welche Wartungshistorie bei Bremsengeräuschen hilft" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Wann die Bremsbeläge zuletzt erneuert wurden und bei welchem Kilometerstand",
        "Wann Bremsscheiben zuletzt gewechselt oder geprüft wurden",
        "Verlauf der Bremsflüssigkeitswechsel",
        "Frühere Beobachtungen zu Geräuschen, Vibrationen oder Ziehen beim Bremsen",
        "Kilometer seit dem letzten Bremsenservice",
      ],
    },
    { type: "heading", text: "Bremsenservice dokumentieren" },
    { type: "paragraph", text: "In CarCare Diary kannst du Belag- und Scheibenwechsel sowie Bremsflüssigkeitsservice als Einträge erfassen. Speichere Datum, Kilometerstand, verwendete Teile und Beobachtungen zu Geräuschen oder Symptomen. Eine nachvollziehbare Bremsen-Historie hilft bei der Wartungsplanung und bei späteren Werkstattgesprächen." },
  ],
  faqHeading: "Häufige Fragen",
  faqs: [...faqs],
  ctaSlug: "bremsen-quietschen-ursachen",
  cta: {
    kind: "symptom",
    headline: "Bremsenservice und Reparaturen dokumentieren",
    endHeadline: "Deine Bremsen-Historie an einem Ort",
    image: "log",
    subtitle: "Erfasse Belagwechsel, Bremsscheiben und Werkstattbefunde in deiner Fahrzeughistorie.",
    endSubtitle: "Vergangene Reparaturen und den nächsten Prüftermin leichter nachvollziehen.",
    imageAlt: "Bremsenwartung als Serviceeintrag in CarCare Diary",
  },
  seo: {
    title: "Bremsen quietschen: Ursachen und Sicherheit | CarCare Diary",
    description: "Warum quietschen Bremsen? Häufige Ursachen von Feuchtigkeit bis abgefahrenen Belägen und wann du die Bremsen prüfen lassen solltest.",
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: "/blog/why-are-my-brakes-squeaking" },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: "/blog/why-are-my-brakes-squeaking" },
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-04-01",
  },
};

export const whyAreMyBrakesSqueakingDe: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
