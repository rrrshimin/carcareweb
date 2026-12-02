import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quali-liquidi-auto-controllare";

const faqs = [
  {
    question: "Ogni quanto devo controllare i liquidi dell'auto?",
    answer: "Dipende dal fluido. L'olio motore si può verificare ogni poche settimane e prima di un viaggio lungo; il refrigerante circa mensilmente, sempre a freddo; il liquido freni a ogni tagliando. Per cambio, servosterzo e differenziali valgono le procedure specifiche del costruttore.",
  },
  {
    question: "Posso rabboccare i liquidi da solo?",
    answer: "Alcuni, come il lavavetri e in determinate condizioni l'olio motore, possono essere rabboccati seguendo il manuale e usando il prodotto corretto. Per refrigerante, freni, cambio e servosterzo occorre prestare particolare attenzione alla sicurezza, alla compatibilità e alle procedure previste. Se non sei sicuro, rivolgiti a un'officina.",
  },
  {
    question: "Cosa significa dover rabboccare spesso lo stesso liquido?",
    answer: "Può indicare una perdita o un problema dell'impianto. In un circuito di raffreddamento chiuso il livello non dovrebbe calare regolarmente; anche una diminuzione importante del liquido freni è da controllare. Rabboccare senza identificare la causa può nascondere un problema crescente.",
  },
  {
    question: "Posso aprire il tappo del refrigerante a motore caldo?",
    answer: "**No.** Il circuito può essere in pressione e il liquido molto caldo può fuoriuscire provocando ustioni. Attendi che il motore si raffreddi completamente e segui la procedura del manuale prima di controllare o rabboccare.",
  },
  {
    question: "Di che colore dovrebbe essere il liquido freni?",
    answer: "Di solito è trasparente o giallo paglierino quando è nuovo, ma può scurirsi con l'uso. Un colore marrone molto scuro può indicare contaminazione; non sostituisce però un controllo tecnico del contenuto d'acqua e dello stato del circuito.",
  },
  {
    question: "Come posso registrare lo storico dei cambi dei liquidi?",
    answer: "Per ogni servizio annota data, chilometri, prodotto utilizzato, quantità se nota e osservazioni. CarCare Diary permette di conservare queste informazioni in registrazioni dedicate alla manutenzione e di programmare promemoria per le scadenze successive.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Liquidi auto da controllare",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quali liquidi dell'auto bisogna controllare?",
    lede: "Verificare livelli e condizioni dei liquidi è uno dei modi più semplici per prevenire guasti. Ogni fluido ha una funzione specifica: un livello troppo basso o un prodotto degradato può provocare danni costosi. Olio motore, refrigerante e liquido freni sono fondamentali; a seconda dell'auto possono esserci anche liquidi del cambio, del servosterzo e dei differenziali.",
  },
  shortAnswer: {
    label: "In breve",
    body: "I liquidi principali sono **olio motore, liquido refrigerante e liquido freni**, oltre all'olio del cambio e al liquido del servosterzo **se presenti e controllabili**. Non dimenticare il lavavetri e, sui veicoli interessati, gli oli di differenziale e ripartitore. Procedure e intervalli cambiano molto tra i modelli: consulta il libretto.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "**Non aprire mai il tappo del radiatore o del circuito refrigerante quando il motore è caldo:** il liquido in pressione può provocare gravi ustioni. Se il livello del liquido freni cala sensibilmente, compare un avviso o la frenata non è normale, fai controllare subito l'impianto. Se la frenata non è sicura, non guidare.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Tabella dei sette liquidi principali" },
    {
      type: "table",
      headers: ["Liquido", "A cosa serve", "Come controllarlo", "Perché conta", "Approfondimento"],
      rows: [
        [
          "**Olio motore**",
          "Lubrifica gli organi interni e riduce attrito e calore.",
          "Controlla l'astina secondo le istruzioni del veicolo, con livello tra MIN e MAX.",
          "Poco olio o olio fortemente degradato possono danneggiare rapidamente il motore.",
          "[Cambio olio motore](/it/blog/quando-cambiare-olio-motore)",
        ],
        [
          "**Liquido refrigerante / antigelo**",
          "Regola la temperatura e protegge da gelo e surriscaldamento.",
          "Verifica il livello nel vaso di espansione **a motore freddo**; non aprire il tappo a caldo.",
          "Un livello basso può causare surriscaldamento e gravi danni.",
          "[Liquido refrigerante](/it/blog/quando-cambiare-liquido-refrigerante)",
        ],
        [
          "**Liquido freni**",
          "Trasmette idraulicamente la forza del pedale ai freni.",
          "Controlla il serbatoio e i riferimenti MIN/MAX.",
          "Livello basso può indicare perdita o pastiglie usurate: serve una verifica.",
          "[Liquido freni](/it/blog/quando-cambiare-liquido-freni)",
        ],
        [
          "**Olio del cambio**",
          "Lubrifica la trasmissione e favorisce cambiata e funzionamento corretti.",
          "Alcuni cambi hanno un'astina, altri sono sigillati: segui il manuale.",
          "Una quantità insufficiente o fluido degradato accelera l'usura del cambio.",
          "[Olio del cambio](/it/blog/quando-cambiare-olio-cambio)",
        ],
        [
          "**Liquido servosterzo**",
          "Fornisce assistenza idraulica allo sterzo, se il veicolo la utilizza.",
          "Verifica il serbatoio secondo manuale; molte auto hanno servosterzo elettrico senza fluido.",
          "Un calo può rendere lo sterzo pesante e indicare perdite.",
          "[Liquido servosterzo](/it/blog/quando-cambiare-liquido-servosterzo)",
        ],
        [
          "**Liquido lavavetri**",
          "Pulisce il parabrezza e mantiene la visibilità.",
          "Controlla il serbatoio e rabbocca con il prodotto adatto.",
          "Non danneggia il motore se manca, ma riduce la visibilità quando serve pulire il vetro.",
          "—",
        ],
        [
          "**Olio differenziale / ripartitore**",
          "Lubrifica gli ingranaggi di differenziale e scatola di rinvio sui veicoli interessati.",
          "Spesso richiede un tappo di controllo e un intervento in officina.",
          "La manutenzione trascurata favorisce usura e guasti agli ingranaggi.",
          "—",
        ],
      ],
    },
    { type: "heading", text: "Quanto spesso verificare i livelli" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Olio motore:** ogni poche settimane o prima di un lungo viaggio. È uno dei controlli più importanti. Un livello troppo basso può provocare danni gravi in poco tempo. Esegui la verifica secondo le istruzioni specifiche del costruttore.",
        "**Refrigerante:** mensilmente o a ogni tagliando. Controlla il serbatoio di espansione **solo quando il motore è freddo**. Non aprire il tappo del radiatore per un controllo rapido.",
        "**Liquido freni:** a ogni tagliando. Un livello basso può essere legato all'usura delle pastiglie o a una perdita. La sostituzione del fluido segue comunque una scadenza, anche quando il livello è corretto.",
        "**Olio trasmissione:** secondo il programma o se emergono sintomi. Alcuni cambi sono sigillati e richiedono procedure specifiche. Non cercare di controllarli con metodi generici: segui le istruzioni dell'auto.",
        "**Liquido servosterzo:** indicativamente una volta al mese, se presente. Il controllo riguarda gli impianti idraulici. Le auto con servosterzo elettrico in genere non hanno questo serbatoio.",
        "**Liquido lavavetri:** quando necessario. Rabbocca il serbatoio con liquido lavavetri idoneo. Nei climi freddi usa un prodotto che resista alle temperature previste, anziché semplice acqua.",
      ],
    },
    { type: "paragraph", text: "Gli oli di differenziale e ripartitore, se previsti, seguono i controlli e gli intervalli del costruttore, spesso in officina." },
    { type: "heading", text: "Segnali che un liquido richiede attenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Olio motore estremamente scuro, granuloso o molto sotto il minimo.",
        "Refrigerante color ruggine, scolorito o che richiede rabbocchi frequenti.",
        "Liquido freni marrone molto scuro o livello calato in modo importante.",
        "Olio del cambio particolarmente scuro, con odore di bruciato o livello troppo basso, se verificabile.",
        "Sterzo diventato pesante o pompa idraulica che fischia quando giri il volante.",
        "Contaminazione evidente di qualunque fluido, per esempio olio lattiginoso per possibile miscela con refrigerante.",
      ],
    },
    { type: "paragraph", text: "Un rabbocco ripetuto non è manutenzione risolutiva: potrebbe esserci una perdita. Fai individuare la causa." },
    { type: "heading", text: "Perché è utile conservare lo storico dei liquidi" },
    { type: "paragraph", text: "Conoscere soltanto il livello attuale non basta. Annotare **quando è stato cambiato il fluido, quale specifica è stata usata e a quanti chilometri** aiuta a distinguere un normale intervento programmato da una perdita o da un problema ricorrente. Uno storico ordinato può essere utile anche quando cambi officina o vendi l'auto." },
    { type: "heading", text: "Come registrare i controlli e i cambi in CarCare Diary" },
    { type: "paragraph", text: "Per ogni controllo o servizio, salva la **data**, il **chilometraggio**, il **tipo e la specifica del fluido**, l'eventuale quantità rabboccata e le anomalie osservate. CarCare Diary permette di tenere note di manutenzione e promemoria per gli interventi futuri, secondo le funzioni disponibili nel piano. Non misura automaticamente i livelli del veicolo." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare il liquido refrigerante", href: "/it/blog/quando-cambiare-liquido-refrigerante" },
        { label: "Quando cambiare il liquido dei freni", href: "/it/blog/quando-cambiare-liquido-freni" },
        { label: "Quando cambiare l'olio del cambio", href: "/it/blog/quando-cambiare-olio-cambio" },
        { label: "Quando cambiare il liquido del servosterzo", href: "/it/blog/quando-cambiare-liquido-servosterzo" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quali-liquidi-auto-controllare",
  cta: {
    kind: "checklist",
    headline: "Tieni traccia dei liquidi della tua auto",
    endHeadline: "Tutti i cambi di liquidi in un unico storico",
    image: "log",
    subtitle: "Scadenze e interventi ordinati, senza affidarti alla memoria.",
    endSubtitle: "Consulta quando è stato seguito ogni impianto e imposta promemoria per il prossimo servizio.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Liquidi auto da controllare: elenco e frequenza | CarCare Diary",
    description: "Quali liquidi dell'auto controllare: olio motore, refrigerante, freni, cambio e altri fluidi. Come verificarli e registrare la manutenzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/what-car-fluids-should-i-check" },
      { hreflang: "fr", path: "/fr/blog/quels-liquides-verifier-voiture" },
      { hreflang: "de", path: "/de/blog/auto-fluessigkeiten-kontrollieren" },
      { hreflang: "es", path: "/es/blog/que-liquidos-coche-revisar" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/what-car-fluids-should-i-check" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whatCarFluidsShouldICheckIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
