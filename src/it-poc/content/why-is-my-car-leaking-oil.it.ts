import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/perche-auto-perde-olio";

const faqs = [
  {
    question: "Si può guidare con una perdita d'olio?",
    answer: "Dipende dalla gravità. Una minima trasudazione senza calo rilevante del livello può essere monitorata fino a un controllo prossimo. Una perdita che fa scendere l'olio, produce fumo o accende la spia di pressione **non è compatibile con una guida sicura**. Una lubrificazione insufficiente può danneggiare rapidamente il motore.",
  },
  {
    question: "Che cosa indica la spia rossa dell'olio?",
    answer: "In genere segnala una pressione di lubrificazione sotto il livello sicuro. Le cause possono includere perdita importante, livello troppo basso, guasto alla pompa o ostruzioni. Fermati e spegni il motore appena è sicuro; non proseguire sperando che la spia scompaia.",
  },
  {
    question: "Quali altri liquidi possono lasciare una macchia sotto l'auto?",
    answer: "Potrebbe trattarsi di refrigerante, olio cambio, liquido freni, fluido servosterzo o acqua di condensa del climatizzatore. Colore e odore aiutano solo a orientarsi. Se sospetti una perdita dell'impianto frenante, non continuare a guidare prima di una verifica.",
  },
  {
    question: "Un filtro olio allentato può causare una perdita?",
    answer: "Sì. Un filtro serrato in modo scorretto o con la guarnizione non posizionata bene può perdere nel punto di montaggio. Se il problema nasce dopo un cambio olio, filtro e tappo di scarico sono tra i primi elementi che un professionista dovrebbe esaminare.",
  },
  {
    question: "Come posso capire da dove esce esattamente l'olio?",
    answer: "Un'officina può ispezionare i punti abituali e, se necessario, utilizzare un tracciante visibile con lampada UV. Una macchia sul pavimento non identifica sempre il punto d'origine, soprattutto su auto più vecchie con diverse piccole perdite.",
  },
  {
    question: "Come registro i cambi olio e le perdite?",
    answer: "Annota data, chilometraggio, tipo di olio, punto in cui è apparsa la macchia, variazioni del livello e riparazioni. In CarCare Diary puoi aggiungere queste osservazioni agli interventi per creare uno storico utile al meccanico.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Perdita di olio motore",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché la mia auto perde olio?",
    lede: "Non ignorare una perdita di olio: un motore che lavora con lubrificazione insufficiente può danneggiarsi gravemente in poco tempo. Tra le cause più comuni ci sono la rondella del tappo di scarico, il filtro olio, le guarnizioni del coperchio punterie e della coppa oppure i paraoli del motore. **Prima di cercare la perdita, verifica il livello e soprattutto se è sicuro continuare a guidare.**",
  },
  shortAnswer: {
    label: "In breve",
    body: "Le perdite possono provenire da **tappo di scarico, guarnizione del filtro, coperchio punterie, coppa dell'olio o paraoli**. Controlla subito il livello. Se si accende la **spia rossa della pressione dell'olio**, il livello è criticamente basso o compare fumo, **fermati in sicurezza, spegni il motore e chiedi assistenza**.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Questa guida elenca cause possibili, **non è una diagnosi**. La **spia rossa della pressione dell'olio** avverte di pressione insufficiente, non solo di livello basso. Se si accende, il livello è criticamente basso o compare fumo, **fermati in sicurezza, spegni il motore e chiedi assistenza**.",
    },
    { type: "heading", text: "Fermati e richiedi assistenza se" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Si accende la **spia rossa della pressione dell'olio**, spesso rappresentata da un'oliera.",
        "Il livello è al minimo o sotto il minimo, soprattutto se compaiono altri sintomi.",
        "Noti fumo o vapore dal vano motore.",
        "Si forma rapidamente una grande chiazza o la perdita è intensa.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Controlla per prima cosa il livello e la spia dell'olio" },
    { type: "paragraph", text: "La spia rossa di solito avverte di **pressione di lubrificazione insufficiente**, non semplicemente di livello basso. Il problema potrebbe derivare da una perdita, dalla pompa dell'olio o da un altro guasto al circuito. Se si accende durante la marcia, non aspettare che si spenga: fermati dove è sicuro e spegni il motore. Controlla il livello secondo il manuale e chiama assistenza se necessario." },
    { type: "paragraph", text: "Una piccola trasudazione che non modifica il livello non ha la stessa urgenza di una perdita attiva, ma ogni perdita persistente deve essere investigata." },
    { type: "heading", text: "Non tutte le macchie sotto l'auto sono olio motore" },
    {
      type: "table",
      headers: ["Fluido", "Aspetto tipico", "Odore", "Zona in cui compare spesso"],
      rows: [
        ["**Olio motore**", "Marrone o nero, untuoso", "Oleoso; bruciato se tocca parti calde", "Sotto il motore, verso il centro o il davanti"],
        ["**Refrigerante**", "Verde, rosa, arancione o altri colori", "Spesso dolciastro", "Radiatore, manicotti o vano motore"],
        ["**Olio cambio**", "Rosso o marrone, oleoso", "Oleoso", "Vicino alla trasmissione"],
        ["**Liquido freni**", "Chiaro o giallo ambrato", "Leggero odore chimico", "Presso ruote o pompa freni; **problema di sicurezza**"],
        ["**Fluido servosterzo**", "Rossastro, ambrato o trasparente", "Oleoso", "Parte anteriore, zona cremagliera sterzo"],
        ["**Condensa del climatizzatore**", "Acqua trasparente", "Senza odore", "Sotto l'auto con clima caldo; normalmente innocua"],
      ],
    },
    { type: "paragraph", text: "Colore, odore e posizione sono soltanto indizi e possono variare per prodotto e veicolo. Non toccare fluidi sconosciuti senza protezione." },
    { type: "heading", text: "Cause comuni delle perdite di olio" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tappo di scarico e rondella:** una rondella deformata, una filettatura danneggiata o un serraggio scorretto possono causare gocciolamenti, spesso dopo il cambio olio.",
        "**Guarnizione del filtro:** un filtro allentato o montato male può perdere nell'area di contatto. Se la perdita è comparsa subito dopo il tagliando, è tra i primi elementi da verificare insieme al tappo.",
        "**Guarnizione coperchio punterie:** con il tempo può irrigidirsi e creparsi. L'olio può scendere sui lati del motore ed emanare odore di bruciato su parti roventi.",
        "**Guarnizione della coppa:** l'unione tra coppa e monoblocco può trasudare lentamente nella parte inferiore.",
        "**Paraolio posteriore dell'albero motore:** una perdita dietro il motore, vicino alla giunzione con il cambio, può richiedere una riparazione impegnativa.",
        "**Paraoli di albero motore o alberi a camme:** con l'età possono perdere intorno agli alberi in rotazione, talvolta durante la manutenzione delle cinghie.",
      ],
    },
    { type: "heading", text: "Cosa può rivelare lo storico di manutenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La data dell'ultimo cambio olio, utile per capire se il problema sia legato a filtro o tappo.",
        "Una guarnizione già segnalata come umida o da sostituire.",
        "Specifica e quantità dell'olio utilizzato e chilometri al momento della prima perdita.",
        "Riparazioni precedenti di paraoli, coppa e coperchio punterie.",
        "L'andamento del livello da quando è comparsa la macchia.",
      ],
    },
    { type: "heading", text: "Come documentare cambi olio e perdite" },
    { type: "paragraph", text: "Con CarCare Diary puoi registrare cambi olio con data e chilometraggio, descrivere nelle note dove hai notato la chiazza, quanto è variato il livello e quale riparazione è stata effettuata. Una cronologia aiuta il meccanico a collegare il problema ai lavori precedenti." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare il filtro olio", href: "/it/blog/quando-cambiare-filtro-olio" },
        { label: "Perché il motore si surriscalda", href: "/it/blog/perche-motore-auto-si-surriscalda" },
        { label: "Come registrare la manutenzione", href: "/it/blog/come-registrare-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "perche-auto-perde-olio",
  cta: {
    kind: "symptom",
    headline: "Registra ogni cambio olio e le riparazioni",
    endHeadline: "Uno storico chiaro della manutenzione del motore",
    image: "log",
    subtitle: "Conserva perdite, livelli e interventi sul motore.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Perdita olio motore: cause e rischi | CarCare Diary",
    description: "Scopri perché l'auto perde olio, come distinguere le macchie sotto il veicolo e quando fermarti per evitare danni al motore.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-leaking-oil" },
      { hreflang: "fr", path: "/fr/blog/fuite-huile-moteur-voiture" },
      { hreflang: "de", path: "/de/blog/oelverlust-auto-ursachen" },
      { hreflang: "es", path: "/es/blog/fuga-aceite-motor-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-leaking-oil" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsMyCarLeakingOilIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
