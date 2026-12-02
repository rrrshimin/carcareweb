import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-candele-auto";

const faqs = [
  {
    question: "Ogni quanti chilometri si cambiano le candele?",
    answer: "Dipende dal motore e dal materiale. Alcuni programmi prevedono circa **48.000 km (30.000 miglia)** per candele convenzionali, circa **97.000 km (60.000 miglia)** per alcuni tipi al platino singolo e circa **161.000 km (100.000 miglia)** per iridio o doppio platino. Sono valori indicativi: l'intervallo specifico del costruttore e il tipo esatto di candela hanno sempre la precedenza.",
  },
  {
    question: "Quali sono i sintomi di candele consumate?",
    answer: "Difficoltà di avviamento, minimo instabile, vibrazioni, strappi, perdita di potenza, consumi superiori al normale e spia motore accesa. Sintomi simili possono dipendere da bobine o componenti del sistema di alimentazione; è importante diagnosticarne la causa.",
  },
  {
    question: "Candele usurate possono causare mancate accensioni?",
    answer: "Sì. Elettrodi erosi, depositi eccessivi o una distanza non corretta possono impedire la formazione della scintilla. Il cilindro interessato può quindi mancare l'accensione. La diagnostica può aiutare a distinguere una candela difettosa da problemi di bobina, iniettore o compressione.",
  },
  {
    question: "Possono danneggiare il catalizzatore?",
    answer: "Sì, soprattutto quando provocano mancate accensioni continue. Il carburante incombusto può raggiungere lo scarico e aumentare eccessivamente la temperatura del catalizzatore. Intervenire presto evita che un problema relativamente semplice provochi una riparazione molto più costosa.",
  },
  {
    question: "È meglio cambiare tutte le candele insieme?",
    answer: "In genere sì. Il gioco completo ha solitamente affrontato condizioni e chilometri simili. Sostituire tutte le candele previste dal motore nello stesso intervento favorisce un'accensione omogenea e riduce il rischio che un componente altrettanto vecchio si guasti poco dopo.",
  },
  {
    question: "Come posso registrare la sostituzione delle candele?",
    answer: "Annota data, chilometri, marca, modello, codice ricambio e eventuali sintomi. In CarCare Diary puoi salvare queste informazioni come parte dello storico manutenzione e configurare un promemoria in base all'intervallo corretto per la tua auto.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare le candele",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Ogni quanto bisogna cambiare le candele dell'auto?",
    lede: "Le candele di accensione generano la scintilla che avvia la combustione nei motori a benzina. Gli intervalli variano soprattutto in base al materiale degli elettrodi e al motore. Candele usurate possono provocare avviamento difficile, minimo irregolare, strappi in accelerazione e maggior consumo di carburante. Per conoscere la scadenza corretta, **controlla il manuale del veicolo e la specifica delle candele installate**.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Come riferimenti indicativi, alcune candele convenzionali al rame o nichel richiedono il cambio intorno a **48.000 km (30.000 miglia)**, quelle a platino singolo intorno a **97.000 km (60.000 miglia)** e quelle a doppio platino o iridio intorno a **161.000 km (100.000 miglia)** o più, quando il costruttore lo prevede. Non sono soglie universali: per il tuo motore hanno la precedenza il programma di manutenzione e il codice ricambio specificato.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se la spia di avaria motore **lampeggia** o il motore perde colpi in modo marcato, riduci il carico, fermati in sicurezza e richiedi una diagnosi. Continuare a guidare con forti mancate accensioni può danneggiare il catalizzatore.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Intervalli indicativi secondo il tipo di candela" },
    {
      type: "table",
      headers: ["Tipo", "Riferimento orientativo", "Caratteristiche"],
      rows: [
        ["Rame o lega di nichel", "Circa **48.000 km (30.000 miglia)**", "Comune su veicoli meno recenti e in alcune applicazioni originali. Gli elettrodi si consumano generalmente più in fretta e possono richiedere sostituzioni più frequenti."],
        ["Platino singolo", "Circa **97.000 km (60.000 miglia)**", "Il platino resiste meglio all'erosione rispetto ai materiali convenzionali; usato da molti costruttori dagli anni Novanta e ancora su alcuni modelli."],
        ["Doppio platino o iridio", "Circa **161.000 km (100.000 miglia)**", "Materiali resistenti alle alte temperature e all'usura, frequenti nei motori moderni. Alcuni programmi prevedono intervalli ancora più lunghi."],
      ],
      caption: "Valori orientativi convertiti a partire dalle miglia. Il tipo di candela e l'intervallo del costruttore hanno la precedenza.",
    },
    { type: "paragraph", text: "È indispensabile scegliere candele con **tipo, grado termico, lunghezza della filettatura, riferimento e distanza tra gli elettrodi** compatibili con il motore. Un componente scorretto può causare problemi di funzionamento o danni." },
    { type: "heading", text: "Segnali che possono indicare una sostituzione anticipata" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Avviamento difficoltoso:** una scintilla debole può rendere più difficile l'accensione a freddo. Anche batteria, motorino d'avviamento o bobine possono dare sintomi simili.",
        "**Minimo irregolare e vibrazioni:** mancate accensioni intermittenti possono rendere il motore instabile da fermo.",
        "**Strappi o esitazioni in accelerazione:** un cilindro che non brucia correttamente la miscela produce vuoti di potenza; possibili anche difetti di alimentazione o sensori.",
        "**Consumi aumentati:** una combustione inefficiente può sprecare carburante, ma prima di attribuirlo alle candele serve escludere altre cause.",
        "**Spia motore accesa:** possono comparire codici di mancata accensione come **P0300** (casuale/multipla) o **P0301-P0312** (cilindri specifici). Una diagnosi elettronica in officina aiuta a circoscrivere il problema.",
      ],
    },
    { type: "paragraph", text: "Nessuno di questi sintomi prova, da solo, che siano guaste le candele: anche bobine, iniettori, sensori e compressione del motore possono essere responsabili." },
    { type: "heading", text: "Cosa succede se aspetti troppo" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il motore può girare in modo sempre meno regolare e presentare mancate accensioni più frequenti.",
        "Carburante non bruciato può raggiungere lo scarico e **surriscaldare o danneggiare il catalizzatore**.",
        "Consumi ed emissioni possono aumentare.",
        "Le bobine possono essere sottoposte a uno sforzo maggiore quando gli elettrodi sono molto usurati.",
        "Se il guasto persiste in modo grave, possono insorgere ulteriori danni al motore.",
      ],
    },
    {
      type: "callout",
      tone: "danger",
      title: "Importante",
      body: "Una spia motore **lampeggiante** accompagnata da forti strappi richiede attenzione immediata, non soltanto un promemoria per il prossimo tagliando. Riduci il carico, fermati in sicurezza e richiedi una diagnosi: continuare con forti mancate accensioni può danneggiare il catalizzatore.",
    },
    { type: "heading", text: "Come registrare il cambio delle candele" },
    { type: "paragraph", text: "Con CarCare Diary puoi documentare la sostituzione e impostare un promemoria basato sul chilometraggio previsto per le candele effettivamente montate. Salva:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data e chilometri al momento dell'intervento.",
        "Tipo, marca e codice delle nuove candele.",
        "Numero di cilindri interessati e quantità sostituita.",
        "Stato delle candele rimosse e sintomi che hanno motivato il controllo.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Manutenzione per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-candele-auto",
  cta: {
    kind: "replacement",
    headline: "Registra ogni cambio delle candele",
    endHeadline: "La manutenzione dell'accensione sempre documentata",
    image: "log",
    subtitle: "Conserva chilometri, codice dei ricambi e note.",
    endSubtitle: "Registra ogni intervento sulle candele con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare le candele auto: intervalli e sintomi | CarCare Diary",
    description: "Scopri quando sostituire le candele di accensione, gli intervalli indicativi per rame, platino e iridio e i sintomi di usura.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-spark-plugs" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-bougies-allumage" },
      { hreflang: "de", path: "/de/blog/wann-zuendkerzen-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-bujias-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-spark-plugs" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceSparkPlugsIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
