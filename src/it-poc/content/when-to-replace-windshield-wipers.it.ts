import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-spazzole-tergicristallo";

const faqs = [
  {
    question: "Ogni quanto vanno sostituite le spazzole tergicristallo?",
    answer: "Una frequenza orientativa è ogni **6-12 mesi**, ma il loro stato reale è più importante. Clima caldo, freddo intenso, vetro sporco e uso frequente possono abbreviarne la durata. Cambiale quando non puliscono più bene, anche se sono state installate da poco.",
  },
  {
    question: "Quali segnali mostrano che le spazzole sono consumate?",
    answer: "Strisce, aloni, saltelli, rumori, gomme tagliate o indurite e zone del vetro che restano bagnate. Prima puoi pulire parabrezza e bordo della spazzola; se i sintomi non scompaiono, è probabile che occorra la sostituzione.",
  },
  {
    question: "Devo cambiare le spazzole anteriori e quella posteriore insieme?",
    answer: "Non necessariamente. Le spazzole anteriori e posteriore possono avere lunghezze, materiali e utilizzo differenti. Controlla ciascuna in base alle condizioni: quelle anteriori spesso lavorano più di frequente, mentre la posteriore può invecchiare per esposizione al sole anche se usata raramente.",
  },
  {
    question: "Il tipo di spazzola influisce sulla durata?",
    answer: "Sì. Le spazzole tradizionali con telaio, quelle piatte (*flat blade*) e i modelli per l'inverno reagiscono in modo diverso a temperature, pressione e ghiaccio. La qualità della gomma e la compatibilità con parabrezza e braccio contano, ma nessun tipo elimina la necessità di controllarle.",
  },
  {
    question: "Posso cambiare i tergicristalli da solo?",
    answer: "Su molte auto sì. Occorre scegliere la lunghezza e l'attacco corretti, sollevare il braccio con attenzione e seguire le istruzioni per sganciare la vecchia spazzola. **Non lasciare ricadere il braccio metallico senza spazzola sul vetro**, perché potrebbe scheggiare o rompere il parabrezza. Alcuni modelli richiedono una posizione di servizio specifica.",
  },
  {
    question: "Come registro il cambio delle spazzole in CarCare Diary?",
    answer: "Aggiungi un intervento con data e note, specificando se hai cambiato il set anteriore, quello posteriore o entrambi, e salva marca e codice ricambio. Puoi aggiungere un promemoria per controllarle prima della stagione piovosa.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare i tergicristalli",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Ogni quanto cambiare le spazzole tergicristallo?",
    lede: "Le **spazzole tergicristallo** si consumano per effetto dei raggi UV, del calore, del freddo e dello sfregamento sul vetro. Quando perdono elasticità o aderenza, possono lasciare strisce e aree non pulite proprio quando la pioggia riduce maggiormente la visibilità. Il momento della sostituzione dipende più dalle **prestazioni reali** che dai chilometri percorsi.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Molti automobilisti cambiano le spazzole ogni **6-12 mesi**, ma è soltanto un'indicazione. Sostituiscile prima se lasciano aloni, saltellano, fanno rumore, presentano tagli nella gomma o non puliscono più tutta la superficie del parabrezza.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se non riesci a mantenere una **visibilità sufficiente** sotto la pioggia, **fermati in un luogo sicuro** e risolvi il problema prima di ripartire. Non continuare a guidare se non vedi adeguatamente la strada.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Durata delle spazzole in base al clima e all'uso" },
    { type: "paragraph", text: "La gomma è esposta a radiazioni UV, ozono, temperature variabili e continui passaggi sul vetro. L'effetto cambia a seconda dell'ambiente in cui è utilizzata l'auto." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Climi caldi e soleggiati",
          items: [
            "Il sole e le alte temperature possono indurire e screpolare rapidamente il bordo in gomma, specialmente quando l'auto resta all'aperto per molte ore. Può essere necessario controllare e sostituire le spazzole più spesso che in un clima temperato.",
          ],
          variant: "bullet",
        },
        {
          title: "Climi freddi con neve e ghiaccio",
          items: [
            "Le basse temperature e l'uso delle spazzole su un parabrezza ghiacciato possono danneggiare la gomma. Cercare di staccare spazzole congelate o azionarle sul ghiaccio può causare strappi e deformazioni. In alcune condizioni, modelli invernali specifici possono essere più adatti.",
          ],
          variant: "bullet",
        },
        {
          title: "Climi miti e utilizzo moderato",
          items: [
            "Quando le temperature sono moderate e le spazzole non sono sottoposte a condizioni estreme, un set di qualità può avvicinarsi o superare i dodici mesi di utilizzo. Il criterio decisivo rimane la qualità della pulizia, non il calendario da solo.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Segnali che indicano spazzole da cambiare" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Strisce e aloni sul vetro:** l'acqua viene spostata in modo irregolare e resta una pellicola che ostacola la vista. Il bordo può essere indurito o sporco.",
        "**Saltelli e vibrazioni:** invece di scorrere in modo uniforme, la gomma si muove a scatti. La causa può essere deformazione, contaminazione o pressione non uniforme del braccio.",
        "**Fischi, cigolii o altri rumori:** il bordo può essere asciutto, irrigidito, danneggiato oppure il vetro può essere molto sporco.",
        "**Gomma tagliata o screpolata:** cerca fessure, parti staccate o sezioni del bordo mancanti. Questi difetti compromettono la pulizia.",
        "**Zone che restano bagnate:** se la spazzola non tocca correttamente una fascia del parabrezza, può esserci una deformazione o un problema di pressione.",
      ],
    },
    { type: "paragraph", text: "Prima di sostituirle, puoi pulire delicatamente vetro e spazzole per escludere un semplice deposito di sporco. Se il problema persiste, cambiale." },
    { type: "heading", text: "Perché i tergicristalli contano per la sicurezza" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La scarsa visibilità anteriore riduce il tempo utile per reagire agli ostacoli e rende più difficile guidare in modo sicuro.",
        "Aloni e strisce aumentono i riflessi dei fari altrui di notte, rendendo più fastidioso l'abbagliamento.",
        "Durante un temporale intenso, spazzole consumate possono lasciare il parabrezza quasi illeggibile proprio nel momento peggiore.",
        "La sostituzione delle spazzole costa relativamente poco rispetto al beneficio sulla sicurezza.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Visibilità",
      body: "Se non riesci a **vedere adeguatamente** la strada, **non continuare a guidare**: fermati in sicurezza finché la visibilità non è ripristinata.",
    },
    { type: "heading", text: "Come registrare la sostituzione delle spazzole" },
    { type: "paragraph", text: "In **CarCare Diary** puoi annotare un cambio con data, chilometraggio e note. Sapere quando è stato montato l'ultimo set aiuta a organizzare una verifica prima di una stagione piovosa. Salva:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data del cambio.",
        "Posizione: anteriori, posteriore o tutte.",
        "Marca, modello, lunghezza o codice ricambio, se vuoi acquistare nuovamente lo stesso tipo.",
        "Motivo della sostituzione e condizioni riscontrate, per esempio strisce, rumori o gomma indurita.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando sostituire le lampadine dei fari", href: "/it/blog/quando-cambiare-lampadine-fari-auto" },
        { label: "Checklist manutenzione auto", href: "/it/blog/checklist-manutenzione-auto" },
        { label: "Quando cambiare la batteria", href: "/it/blog/quando-cambiare-batteria-auto" },
        { label: "Piano manutenzione per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-spazzole-tergicristallo",
  cta: {
    kind: "replacement",
    headline: "Registra anche i piccoli interventi",
    endHeadline: "Tutta la manutenzione auto in un unico storico",
    image: "log",
    subtitle: "Ricorda quando hai cambiato le spazzole e quali hai montato.",
    endSubtitle: "Registra ogni cambio delle spazzole con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare le spazzole tergicristallo | CarCare Diary",
    description: "Scopri ogni quanto sostituire i tergicristalli, come riconoscere strisce e rumori e perché la visibilità sotto la pioggia è essenziale.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-windshield-wipers" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-essuie-glaces-voiture" },
      { hreflang: "de", path: "/de/blog/wann-scheibenwischer-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-escobillas-limpiaparabrisas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-windshield-wipers" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceWindshieldWipersIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
