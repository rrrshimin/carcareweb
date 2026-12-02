import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-olio-motore";

const faqs = [
  {
    question: "Ogni quanto va cambiato l'olio motore?",
    answer: "Dipende da auto, motore e lubrificante. Per molti veicoli moderni con olio completamente sintetico vengono indicati circa 12.000-16.000 km (7.500-10.000 miglia) oppure 12 mesi. Per veicoli meno recenti o con olio minerale, spesso 4.800-8.000 km (3.000-5.000 miglia). Segui sempre le specifiche del costruttore.",
  },
  {
    question: "Cosa succede se aspetto troppo a cambiare l'olio?",
    answer: "Con il tempo e l'uso l'olio perde efficacia nella lubrificazione e nella protezione del motore. Ritardi prolungati possono favorire morchie, usura e, nei casi peggiori, danni meccanici. È una manutenzione poco costosa rispetto alle possibili conseguenze.",
  },
  {
    question: "L'olio sintetico dura più di quello minerale?",
    answer: "In generale sì. È formulato per resistere meglio al calore e al deterioramento e spesso permette intervalli maggiori. Tuttavia la scadenza dipende dal motore e dall'utilizzo: non scegliere automaticamente l'intervallo più lungo.",
  },
  {
    question: "Lo stile di guida influisce sulla frequenza del cambio?",
    answer: "Sì. Tragitti inferiori a circa 8 km, traffico intenso, traino, temperature estreme e strade polverose possono richiedere cambi più frequenti. L'uso prevalente in autostrada, con clima mite, consente più spesso di rispettare l'intervallo normale.",
  },
  {
    question: "Come faccio a sapere quando è previsto il prossimo cambio d'olio?",
    answer: "Registra data e chilometraggio dell'ultimo intervento e imposta un promemoria basato sul tempo o sui chilometri. CarCare Diary ti aiuta a conservare le voci dello storico e a ricordare la successiva scadenza senza rifare ogni volta i calcoli.",
  },
  {
    question: "Posso fidarmi dell'indicatore della vita residua dell'olio sul cruscotto?",
    answer: "In molte auto moderne è una stima calcolata dalle condizioni di guida, non un'analisi diretta dell'olio. È un riferimento utile insieme agli intervalli massimi del costruttore. Ricordati di azzerarlo dopo ogni cambio, secondo le istruzioni del veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare l'olio motore",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare l'olio motore?",
    lede: "Gli intervalli di sostituzione dell'olio si sono allungati molto nelle auto moderne. Molti costruttori indicano per gli oli completamente sintetici intervalli compresi tra **10.000 e 16.000 km** (circa 6.000-10.000 miglia); gli oli minerali richiedono di solito cambi più frequenti. Contano sia i chilometri sia il tempo trascorso: vale la scadenza che arriva per prima. Per conoscere l'intervallo esatto della tua auto, consulta il libretto di uso e manutenzione.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Per molte auto moderne con olio completamente sintetico, una fascia orientativa è **12.000-16.000 km** (7.500-10.000 miglia) oppure **12 mesi**, a seconda di quale limite si raggiunge prima. Con olio minerale vengono spesso indicati **4.800-8.000 km** (3.000-5.000 miglia). Fa sempre fede il programma del costruttore per il tuo motore.",
    footnote: "Queste indicazioni sono generali: verifica sempre gli intervalli prescritti per il tuo veicolo.",
  },
  blocks: [
    { type: "callout", tone: "danger", title: "Sicurezza", body: "**Spia della pressione dell'olio accesa:** può indicare una pressione dell'olio insufficiente, non semplicemente un livello basso. Fermati in sicurezza, spegni il motore e fai verificare il problema prima di proseguire." },
    { type: "primaryCta" },
    { type: "heading", text: "Intervalli indicativi per tipo di olio" },
    { type: "paragraph", text: "Non esiste un intervallo valido per ogni auto: contano formulazione dell'olio, progettazione del motore e condizioni d'uso. Ecco alcuni riferimenti generali." },
    { type: "subheading", text: "Olio minerale" },
    { type: "paragraph", text: "**Intervallo indicativo:** 4.800-8.000 km (3.000-5.000 miglia) oppure 3-6 mesi." },
    { type: "paragraph", text: "Sopporta meno bene le temperature elevate rispetto ai lubrificanti sintetici e tende a richiedere sostituzioni più frequenti." },
    { type: "subheading", text: "Olio semisintetico" },
    { type: "paragraph", text: "**Intervallo indicativo:** 8.000-12.000 km (5.000-7.500 miglia) oppure 6 mesi." },
    { type: "paragraph", text: "È una soluzione intermedia: più stabile dell'olio minerale, ma spesso con intervalli inferiori a quelli del totalmente sintetico." },
    { type: "subheading", text: "Olio completamente sintetico" },
    { type: "paragraph", text: "**Intervallo indicativo:** 12.000-16.000 km (7.500-10.000 miglia) oppure 12 mesi." },
    { type: "paragraph", text: "È diffuso sulle auto moderne. Alcuni costruttori ammettono persino circa 24.000 km (15.000 miglia), ma soltanto quando previsto dal libretto." },
    { type: "paragraph", text: "Se l'auto dispone di un indicatore della vita residua dell'olio, questo stima la durata in base ai dati di guida. È utile, ma va considerato insieme ai limiti massimi indicati dal costruttore, non al loro posto." },
    { type: "heading", text: "Uso gravoso: quando ridurre l'intervallo" },
    { type: "paragraph", text: "Molte case automobilistiche distinguono fra condizioni normali e condizioni gravose. Potresti rientrare nel secondo caso se guidi spesso in una o più di queste situazioni:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Tragitti brevi, inferiori a circa 8 km (5 miglia), nei quali il motore non raggiunge pienamente la temperatura d'esercizio.",
        "Traffico cittadino con fermate e ripartenze frequenti.",
        "Traino di rimorchi o trasporto abituale di carichi pesanti.",
        "Temperature estremamente alte o basse.",
        "Percorsi polverosi, sabbiosi o fuoristrada.",
        "Lunghi periodi con motore al minimo, ad esempio per consegne o veicoli di servizio.",
      ],
    },
    { type: "paragraph", text: "Se diverse condizioni ti riguardano, segui il piano per uso gravoso del libretto: spesso prevede intervalli ridotti al 50-75% rispetto a quelli normali." },
    { type: "heading", text: "Segnali che richiedono attenzione prima della scadenza" },
    { type: "subheading", text: "Olio molto scuro sull'astina" },
    { type: "paragraph", text: "L'olio nuovo è tipicamente ambrato. Che si scurisca con l'uso è normale, ma una consistenza densa, granulosa o particolarmente contaminata può richiedere una verifica." },
    { type: "subheading", text: "Livello dell'olio che cala tra un cambio e l'altro" },
    { type: "paragraph", text: "Un certo consumo può essere normale nei motori più vecchi. Calo marcato, perdite o combustione d'olio meritano invece un controllo senza attendere il prossimo tagliando." },
    { type: "subheading", text: "Spia della pressione dell'olio accesa" },
    { type: "paragraph", text: "**Attenzione:** la spia può indicare una pressione dell'olio insufficiente, non semplicemente un livello basso. Fermati in sicurezza, spegni il motore e fai verificare il problema prima di proseguire." },
    { type: "subheading", text: "Motore più rumoroso del solito" },
    { type: "paragraph", text: "Una lubrificazione insufficiente aumenta l'attrito. Ticchettii o battiti nuovi possono essere sintomi di un problema da approfondire." },
    { type: "subheading", text: "Odore di bruciato nel vano motore" },
    { type: "paragraph", text: "Può indicare olio che perde e raggiunge componenti caldi. Controlla la presenza di perdite e rivolgiti a un meccanico se necessario." },
    { type: "heading", text: "Cosa succede se rimandi il cambio dell'olio" },
    { type: "paragraph", text: "Con il calore, l'ossidazione e le impurità, l'olio perde gradualmente le proprie caratteristiche. Può lubrificare meno efficacemente e favorire la formazione di morchie. Nel tempo possono verificarsi:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Aumento dell'attrito tra le parti mobili del motore.",
        "Depositi che ostacolano il passaggio dell'olio.",
        "Usura accelerata di cuscinetti, alberi a camme e cilindri.",
        "Consumi maggiori per l'aumento delle resistenze interne.",
        "Surriscaldamento per la minore capacità di smaltire il calore.",
        "Danni al motore costosi da riparare.",
      ],
    },
    { type: "paragraph", text: "Il cambio dell'olio è un intervento relativamente economico rispetto ai danni che può evitare. Seguire le scadenze diventa più semplice quando registri ogni intervento." },
    { type: "heading", text: "Come tenere traccia dei cambi d'olio" },
    { type: "paragraph", text: "Registra il cambio appena viene eseguito, annota il chilometraggio e la gradazione utilizzata, poi imposta un promemoria per la prossima scadenza. I dati essenziali sono:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data del cambio dell'olio.",
        "Chilometri indicati dal contachilometri al momento dell'intervento.",
        "Tipo e gradazione dell'olio (per esempio 5W-30 completamente sintetico).",
      ],
    },
    { type: "paragraph", text: "Con CarCare Diary puoi salvare gli interventi con data, chilometri e note e impostare promemoria in base alla data o al chilometraggio. Nel tempo costruisci uno storico utile anche quando vendi l'auto o mostri gli interventi a un'officina." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "Quando invertire gli pneumatici", href: "/it/blog/ogni-quanti-chilometri-invertire-pneumatici" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-olio-motore",
  cta: {
    kind: "interval",
    headline: "Registra il prossimo cambio d'olio",
    endHeadline: "Tutti i cambi d'olio in un unico storico",
    image: "log",
    subtitle: "Salva data, chilometraggio e dettagli di ogni intervento e imposta promemoria per le prossime scadenze.",
    endSubtitle: "Registra gli interventi, tieni aggiornati i chilometri e conserva lo storico dell'auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare l'olio motore: km, tempi e segnali | CarCare Diary",
    description: "Scopri quando cambiare l'olio motore in base ai chilometri, al tempo e al tipo di olio, quali segnali osservare e come registrare i tagliandi.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-engine-oil" },
      { hreflang: "fr", path: "/fr/blog/quand-faire-vidange-voiture" },
      { hreflang: "de", path: "/de/blog/wann-motoroel-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-aceite-motor" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-engine-oil" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToChangeEngineOilIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
