import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-filtro-carburante";

const faqs = [
  {
    question: "Ogni quanti chilometri si cambia il filtro carburante?",
    answer: "Non esiste un intervallo valido per tutti. Alcuni veicoli con filtro esterno sostituibile prevedono indicativamente **32.000-48.000 km** (20.000-30.000 miglia), mentre altri hanno scadenze diverse e molti modelli moderni non richiedono un cambio programmato del filtro integrato. Segui sempre il manuale.",
  },
  {
    question: "La mia auto ha un filtro carburante accessibile?",
    answer: "Dipende dal modello. Alcuni hanno un filtro in linea che l'officina può sostituire separatamente, altri un elemento integrato nella pompa o nel serbatoio. Consulta il libretto o la documentazione tecnica del veicolo per capire quale soluzione è installata.",
  },
  {
    question: "Quali sintomi provoca un filtro del carburante intasato?",
    answer: "Avviamenti difficili, esitazioni in accelerazione, perdita di potenza sotto carico, minimo irregolare e spegnimenti possono essere compatibili con una portata ridotta. Sono sintomi non specifici: anche pompa, iniettori e accensione possono esserne la causa.",
  },
  {
    question: "I filtri benzina e diesel sono diversi?",
    answer: "Sì. I sistemi diesel prevedono spesso filtri con separatori d'acqua e intervalli di manutenzione specifici. Le auto a benzina possono avere filtri esterni oppure integrati nel serbatoio. Non usare un tipo di filtro o un intervallo previsto per un altro impianto.",
  },
  {
    question: "Posso cambiare il filtro carburante da solo?",
    answer: "Lavorare sull'alimentazione espone a **perdite, vapori infiammabili e possibili pressioni elevate**. Se non conosci la procedura esatta per depressurizzare e scollegare in sicurezza il sistema, affidati a un professionista. Odore di carburante o perdite richiedono attenzione immediata.",
  },
  {
    question: "Come posso registrare le sostituzioni del filtro carburante?",
    answer: "Registra data, chilometri, filtro installato ed eventuali sintomi prima e dopo il lavoro. In CarCare Diary puoi tenere uno storico per ogni veicolo e aggiungere promemoria quando il programma prevede un successivo cambio.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare il filtro carburante",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando cambiare il filtro del carburante?",
    lede: "Il programma di manutenzione del filtro carburante varia molto da un veicolo all'altro. Alcune auto hanno un filtro esterno sostituibile periodicamente; altre lo integrano nel modulo della pompa all'interno del serbatoio e non prevedono un cambio separato a intervalli regolari. Anche i sintomi di un filtro ostruito possono somigliare a guasti di pompa, iniettori o accensione: **prima di sostituirlo è importante capire la causa del problema**.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Controlla se la tua auto ha un filtro **esterno sostituibile**, uno **integrato nel serbatoio** o un filtro **diesel con separatore d'acqua**. Su alcuni modelli con filtro sostituibile gli intervalli possono essere intorno a **32.000-48.000 km** (20.000-30.000 miglia), ma cambiano notevolmente; molti veicoli moderni non prevedono un cambio programmato indipendente. Il libretto di manutenzione è il riferimento corretto.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Il circuito carburante è infiammabile e, in alcuni impianti, può essere **ad alta pressione** anche dopo lo spegnimento del motore. Non scollegare tubazioni o raccordi senza procedure, strumenti e competenze adeguati. Se avverti odore di carburante o noti perdite, **non avviare né continuare a guidare** il veicolo: allontanati da fonti di accensione e chiedi assistenza.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Tipi di filtro carburante e relativa manutenzione" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Filtro esterno in linea, sostituibile",
          items: [
            "È installato lungo il circuito di alimentazione e, su alcuni modelli, viene cambiato a una scadenza prescritta. La frequenza dipende da marca, motore e condizioni di utilizzo. Non applicare un intervallo generico senza controllare il manuale.",
          ],
          variant: "bullet",
        },
        {
          title: "Filtro integrato nel serbatoio o nella pompa",
          items: [
            "Su molte auto recenti il filtro è all'interno del modulo della pompa e non viene sostituito come un normale ricambio periodico. Può richiedere un intervento soltanto in caso di guasto o manutenzione specifica.",
          ],
          variant: "bullet",
        },
        {
          title: "Filtro principale diesel con separatore d'acqua",
          items: [
            "Numerosi motori diesel hanno un filtro con separatore d'acqua, da svuotare e sostituire secondo scadenze definite. Una spia può indicare acqua accumulata nel separatore. Rimandare la manutenzione può esporre pompa e iniettori a contaminazione.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Segnali di un possibile filtro carburante ostruito" },
    { type: "paragraph", text: "Questi sintomi possono dipendere anche da altri problemi del sistema di alimentazione o dell'accensione. Indicano che conviene indagare il circuito, **non che il filtro sia necessariamente la causa**." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Avviamento difficoltoso",
          items: [
            "Una portata ridotta può provocare pressione insufficiente e rendere l'accensione lenta, specialmente a freddo. Ma lo stesso sintomo può dipendere da pompa, iniettori o impianto di accensione.",
          ],
          variant: "bullet",
        },
        {
          title: "Esitazioni e strattoni in accelerazione",
          items: [
            "Quando chiedi più potenza, un filtro ostruito potrebbe limitare il flusso di carburante. L'auto può avere vuoti, incertezze o strattoni. Anche altri guasti possono provocare gli stessi effetti.",
          ],
          variant: "bullet",
        },
        {
          title: "Perdita di potenza sotto carico",
          items: [
            "Ad alti regimi o durante accelerazioni decise, la portata può non soddisfare la richiesta del motore, dando una momentanea sensazione di mancanza di carburante.",
          ],
          variant: "bullet",
        },
        {
          title: "Mancate accensioni o minimo irregolare",
          items: [
            "Una pressione di alimentazione troppo bassa può favorire una miscela magra e irregolarità di combustione. I codici letti con uno scanner aiutano a orientare la diagnosi, senza dimostrare da soli che il filtro sia responsabile.",
          ],
          variant: "bullet",
        },
        {
          title: "Motore che si spegne a bassa velocità o con serbatoio quasi vuoto",
          items: [
            "Un'ostruzione marcata può causare spegnimenti. In alcune condizioni il livello basso di carburante può rendere più evidente una restrizione già presente. Il sintomo richiede una diagnosi, non una sostituzione alla cieca.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa può succedere rimandando il cambio previsto" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La restrizione progressiva può sovraccaricare la pompa carburante e accelerarne l'usura.",
        "Sostituire una pompa guasta può costare molto più di un filtro.",
        "Una pressione insufficiente può peggiorare le prestazioni e favorire mancate accensioni.",
        "Sui diesel, l'acqua accumulata nel separatore può raggiungere componenti sensibili del sistema di iniezione.",
      ],
    },
    { type: "paragraph", text: "Il problema può anche dipendere da altri componenti. La diagnosi serve a evitare interventi inutili. Non tutti i veicoli moderni hanno un filtro di manutenzione sostituibile: l'intervallo corretto dipende dal sistema installato e dal programma del costruttore." },
    { type: "heading", text: "Come registrare il cambio del filtro carburante" },
    { type: "paragraph", text: "Salva:" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Data** della sostituzione.",
        "**Chilometraggio** registrato.",
        "Tipo di filtro (**in linea, integrato, principale diesel**) e marca o codice ricambio.",
        "Sintomi che hanno motivato il controllo e se sono scomparsi dopo l'intervento.",
      ],
    },
    { type: "paragraph", text: "In CarCare Diary puoi aggiungere la sostituzione allo storico manutenzione, scrivere note e impostare un promemoria se il costruttore prevede una scadenza regolare." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "App per lo storico manutenzione", href: "/it/app-storico-manutenzione-auto" },
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare il filtro aria motore", href: "/it/blog/quando-cambiare-filtro-aria-motore" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-filtro-carburante",
  cta: {
    kind: "interval",
    headline: "Tieni traccia del filtro carburante",
    endHeadline: "Conserva lo storico del sistema di alimentazione",
    image: "log",
    subtitle: "Ricambi, chilometri e scadenze in una cronologia ordinata.",
    endSubtitle: "Consulta le sostituzioni precedenti e programma la prossima quando è prevista.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Filtro carburante: quando cambiarlo e sintomi | CarCare Diary",
    description: "Ogni quanto cambiare il filtro benzina o diesel, sintomi di un filtro intasato, differenze fra sistemi e come registrare la sostituzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-fuel-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-carburant" },
      { hreflang: "de", path: "/de/blog/wann-kraftstofffilter-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-filtro-combustible" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-fuel-filter" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToChangeFuelFilterIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
