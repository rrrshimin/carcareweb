import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/manutenzione-auto-per-chilometraggio";

const faqs = [
  {
    question: "Un programma basato sui chilometri va bene per tutte le auto?",
    answer: "No. Ogni costruttore pubblica intervalli specifici per motore, cambio e trasmissione. Anche traino, traffico, autostrada, temperature e stile di guida cambiano l'usura. La tabella è un riferimento di supporto; il libretto resta la fonte principale.",
  },
  {
    question: "Devo seguire i chilometri o la scadenza in mesi?",
    answer: "Entrambi. Se è previsto un intervallo \"ogni X km oppure Y mesi\", va rispettato il limite che arriva prima. La cinghia di distribuzione, quando presente, è particolarmente importante da controllare anche in base agli anni, perché la gomma invecchia anche sulle auto poco usate.",
  },
  {
    question: "Guidare in condizioni gravose richiede più manutenzione?",
    answer: "Sì. Traino, carichi elevati, fuoristrada, tragitti sotto circa 8 km, traffico intenso, caldo o freddo estremi e ambienti polverosi possono richiedere intervalli più brevi. Consulta il piano per uso gravoso del tuo veicolo.",
  },
  {
    question: "Come capisco quando cambiare le pastiglie dei freni?",
    answer: "Le pastiglie vanno ispezionate periodicamente e sostituite in base allo spessore residuo, non a una distanza fissa. Alcune hanno indicatori metallici che fischiano, altre sensori elettronici. Un meccanico può misurarle durante i controlli.",
  },
  {
    question: "Qual è il modo migliore per gestire le scadenze della manutenzione?",
    answer: "Registra subito ogni intervento con data e chilometri, poi imposta il prossimo promemoria. Conserva anche che cosa è stato fatto e da chi: uno storico ordinato è utile quando vendi l'auto o devi dimostrare una manutenzione eseguita.",
  },
  {
    question: "Posso rimandare un tagliando se l'auto sembra andare bene?",
    answer: "Non è una strategia affidabile. Alcune scadenze superate possono produrre sintomi, ma altri componenti, come la cinghia di distribuzione, possono guastarsi senza preavviso e causare danni importanti. Il programma serve a prevenire problemi, non soltanto a reagire ai sintomi.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Manutenzione auto per chilometraggio",
  hero: {
    category: "Tabelle e riferimenti",
    readTime: "6 min di lettura",
    title: "Manutenzione auto per chilometraggio",
    lede: "Seguire la manutenzione è più semplice quando sai quali interventi ricadono nelle varie fasce di chilometraggio. Questa guida riassume i lavori più comuni, dai cambi d'olio che in alcuni piani partono da 8.000-12.000 km fino a interventi oltre 100.000 km, come candele e cinghia di distribuzione. Gli intervalli effettivi dipendono da veicolo, motore, fluidi e costruttore: considera la tabella un riferimento e consulta sempre il libretto.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Tra gli intervalli indicativi spesso citati: olio ogni **8.000-12.000 km** (5.000-7.500 miglia), filtri ogni **24.000-48.000 km** (15.000-30.000 miglia), alcuni fluidi ogni **48.000-96.000 km** (30.000-60.000 miglia) e, secondo il tipo, candele o distribuzione intorno a **96.000-160.000 km** (60.000-100.000 miglia). Non sono scadenze universali: il programma del costruttore prevale sempre.",
    footnote: "Questi intervalli sono generali: verifica il programma di manutenzione della tua auto.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Come usare la tabella per chilometraggio" },
    { type: "paragraph", text: "La tabella raggruppa gli interventi più comuni per fasce indicative, non per obblighi validi su tutti i modelli." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Gli intervalli sono generali: alcune auto prevedono controlli o sostituzioni in momenti diversi.",
        "Se il costruttore indica chilometri **oppure** mesi/anni, prevale la scadenza che arriva prima.",
        "L'uso gravoso può richiedere intervalli più brevi.",
        "La distribuzione è un intervento critico: verifica se il motore monta una cinghia o una catena.",
      ],
    },
    { type: "heading", text: "Tabella manutenzione auto per chilometraggio" },
    {
      type: "table",
      headers: ["Fascia indicativa", "Intervento", "Note"],
      rows: [
        ["Ogni **8.000-12.000 km (5.000-7.500 miglia)**", "Olio motore e filtro", "Dipende da olio minerale o sintetico, motore e stile di guida. Segui il libretto."],
        ["Ogni **8.000-12.000 km (5.000-7.500 miglia)**", "Rotazione pneumatici", "Spesso consigliata in corrispondenza dei cambi d'olio, quando compatibile con tipo di gomme e trazione."],
        ["Ogni **8.000-12.000 km (5.000-7.500 miglia)**", "Pressione pneumatici, livelli, luci", "Controlli rapidi, importanti per sicurezza, consumi e usura delle gomme."],
        ["Ogni **19.000-24.000 km (12.000-15.000 miglia)**", "Controllo filtro aria motore", "La sostituzione è spesso discussa intorno a 24.000-48.000 km; anticipare il controllo in zone polverose."],
        ["Ogni **19.000-24.000 km (12.000-15.000 miglia)**", "Controllo filtro abitacolo", "Può avere scadenze simili a quelle del filtro aria; incide su portata della ventilazione e qualità dell'aria."],
        ["Ogni **19.000-24.000 km (12.000-15.000 miglia)**", "Controllo visivo freni", "Verificare spessore pastiglie, stato dischi e livello liquido anche se non ci sono sintomi."],
        ["Circa **40.000-80.000 km (25.000-50.000 miglia)**", "Ispezione / eventuale cambio pastiglie", "La durata dipende da uso, peso e tipo di impianto. Decidere in base allo spessore misurato, non ai soli km."],
        ["Circa **40.000-80.000 km (25.000-50.000 miglia)**", "Valutazione stato pneumatici", "Controllare profondità battistrada, età, mescola e danni; molti pneumatici hanno indicatori di usura."],
        ["Circa **48.000-96.000 km (30.000-60.000 miglia)**", "Liquido freni", "Molti costruttori indicano circa 2 anni, anche indipendentemente dai km. Assorbe umidità e la temperatura di ebollizione diminuisce."],
        ["Circa **48.000-96.000 km (30.000-60.000 miglia)**", "Refrigerante / antigelo", "Dipende fortemente dal prodotto; i refrigeranti a lunga durata possono avere scadenze molto più lunghe."],
        ["Circa **48.000-96.000 km (30.000-60.000 miglia)**", "Olio della trasmissione", "Dipende da cambio manuale, automatico, CVT o doppia frizione e dalle condizioni d'uso."],
        ["Circa **48.000-96.000 km (30.000-60.000 miglia)**", "Liquido servosterzo idraulico", "Solo nei sistemi idraulici e quando previsto dal costruttore; molte auto hanno servosterzo elettrico."],
        ["Circa **96.000-160.000 km (60.000-100.000 miglia)**", "Candele", "Candele tradizionali talvolta circa 48.000 km, al platino circa 96.000 km, all'iridio o doppio platino circa 160.000 km o oltre. Segui specifiche e intervalli del motore."],
        ["Circa **96.000-160.000 km (60.000-100.000 miglia)**", "Cinghia di distribuzione, se presente", "Alcuni motori usano catene. È previsto anche un limite temporale, spesso intorno a 5-7 anni, variabile per modello. **Intervento critico:** controllare il libretto."],
        ["Circa **96.000-160.000 km (60.000-100.000 miglia)**", "Tubi del raffreddamento e cinghie", "Controllare tagli, rigonfiamenti, crepe o deterioramento e sostituire gli elementi danneggiati indipendentemente dai km."],
      ],
    },
    { type: "heading", text: "Perché i chilometri non bastano" },
    { type: "paragraph", text: "Il chilometraggio aiuta a stimare l'usura, ma non racconta tutto: altre condizioni possono incidere altrettanto." },
    { type: "subheading", text: "Anni trascorsi" },
    { type: "paragraph", text: "Gomma e materiali di cinghia, tubi e guarnizioni invecchiano anche se l'auto percorre pochi chilometri. Lo stesso vale per alcuni liquidi, fra cui refrigerante e liquido freni. Le scadenze a tempo non vanno ignorate." },
    { type: "subheading", text: "Condizioni di guida" },
    { type: "paragraph", text: "Traino, montagna, temperature estreme, tragitti molto brevi e traffico cittadino intenso possono aumentare l'usura rispetto all'autostrada. Molti costruttori prevedono un programma dedicato all'uso gravoso." },
    { type: "subheading", text: "Tipo di fluido" },
    { type: "paragraph", text: "Oli minerali e sintetici, refrigeranti convenzionali e a lunga durata e fluidi per trasmissioni CVT o automatiche tradizionali hanno requisiti differenti. Conta la specifica del liquido realmente utilizzato." },
    { type: "subheading", text: "Progetto del veicolo e del motore" },
    { type: "paragraph", text: "Un motore più vecchio con candele tradizionali ha esigenze diverse da un motore moderno con candele all'iridio e trasmissione con specifiche particolari. Non esiste una tabella universale." },
    { type: "heading", text: "Tieni traccia della manutenzione realmente eseguita" },
    { type: "paragraph", text: "Il programma ti dice quando controllare una voce; lo storico ti dice quando hai effettivamente svolto il lavoro. Ti servono entrambi: uno definisce l'obiettivo, l'altro conferma l'intervento." },
    { type: "paragraph", text: "Con CarCare Diary puoi registrare data, chilometri e note di ogni manutenzione, impostare promemoria per le prossime scadenze e consultare lo storico per veicolo. La gestione di più veicoli dipende dal piano attivo." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare il liquido refrigerante", href: "/it/blog/quando-cambiare-liquido-refrigerante" },
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "Quando cambiare il liquido freni", href: "/it/blog/quando-cambiare-liquido-freni" },
        { label: "Quando cambiare l'olio della trasmissione", href: "/it/blog/quando-cambiare-olio-cambio" },
        { label: "Quando sostituire il filtro abitacolo", href: "/it/blog/quando-cambiare-filtro-abitacolo" },
        { label: "Quando sostituire il filtro aria motore", href: "/it/blog/quando-cambiare-filtro-aria-motore" },
        { label: "Quando sostituire le candele", href: "/it/blog/quando-cambiare-candele-auto" },
        { label: "Quando sostituire la cinghia di distribuzione", href: "/it/blog/quando-cambiare-cinghia-distribuzione" },
        { label: "Quando invertire gli pneumatici", href: "/it/blog/ogni-quanti-chilometri-invertire-pneumatici" },
      ],
    },
    {
      type: "links",
      intro: "Anche:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "App per lo storico manutenzione", href: "/it/app-storico-manutenzione-auto" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "manutenzione-auto-per-chilometraggio",
  cta: {
    kind: "checklist",
    headline: "Tutte le scadenze della manutenzione in un'app",
    endHeadline: "Registra ogni tagliando con data e chilometri",
    image: "log",
    subtitle: "Trasforma ogni controllo in una voce con data, chilometri e note e imposta promemoria per i prossimi interventi.",
    endSubtitle: "Conserva interventi, chilometraggio e storico della tua auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Manutenzione auto per km: tabella dei controlli | CarCare Diary",
    description: "Consulta una tabella indicativa della manutenzione auto per chilometraggio: olio, gomme, filtri, freni, liquidi, candele e distribuzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/car-maintenance-schedule-by-mileage" },
      { hreflang: "fr", path: "/fr/blog/tableau-entretien-voiture-kilometrage" },
      { hreflang: "de", path: "/de/blog/auto-wartungsplan-kilometer" },
      { hreflang: "es", path: "/es/blog/mantenimiento-coche-por-kilometros" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/car-maintenance-schedule-by-mileage" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const carMaintenanceScheduleByMileageIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
