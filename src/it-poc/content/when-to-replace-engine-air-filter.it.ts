import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-filtro-aria-motore";

const faqs = [
  {
    question: "Ogni quanto va cambiato il filtro aria motore?",
    answer: "Molti costruttori prevedono circa **19.000-24.000 km (12.000-15.000 miglia)** in condizioni normali, ma l'intervallo dipende dal modello. Strade sterrate, molta polvere e forte inquinamento possono richiedere un cambio più frequente. Controllare visivamente il filtro a ogni cambio dell'olio è un modo pratico per valutarne lo stato.",
  },
  {
    question: "Come capire se il filtro aria motore è da sostituire?",
    answer: "Rimuovilo e controllalo seguendo il manuale. Un comune filtro in carta nuovo è bianco o quasi bianco; se è grigio chiaro può essere ancora utilizzabile. Un filtro molto ostruito è spesso grigio scuro o marrone, con sporco intrappolato nelle pieghe. La difficoltà della luce a passare attraverso il materiale può essere un altro indizio. Le prestazioni ridotte hanno molte possibili cause e non dimostrano da sole che il filtro sia da cambiare.",
  },
  {
    question: "Quali problemi può causare un filtro aria motore sporco?",
    answer: "Se è molto intasato, può ridurre il flusso d'aria e contribuire a una risposta più lenta all'acceleratore, minimo irregolare, consumi leggermente maggiori e, in alcune situazioni, segnali legati alla miscela aria-carburante. Gli stessi sintomi possono però dipendere da candele, iniettori, sensori o impianto di alimentazione. Il filtro è un elemento da controllare, non automaticamente l'unico responsabile.",
  },
  {
    question: "Posso pulire il filtro aria motore invece di sostituirlo?",
    answer: "Alcuni **filtri sportivi riutilizzabili**, per esempio in cotone oliato, sono progettati per essere lavati e trattati con prodotti specifici. I comuni filtri di carta pieghettata, invece, non sono generalmente riutilizzabili e vanno sostituiti. L'aria compressa può togliere polvere superficiale ma non ripristina necessariamente la capacità di trattenere le particelle fini.",
  },
  {
    question: "È facile sostituire il filtro dell'aria motore?",
    answer: "Su molte auto si trova in una scatola di plastica collegata al condotto di aspirazione, chiusa da clip o viti e accessibile senza attrezzi speciali. È importante scegliere un filtro con specifiche compatibili con il veicolo. Controlla manuale e codice del filtro presente prima di acquistare il ricambio.",
  },
  {
    question: "Come registro la sostituzione del filtro aria motore?",
    answer: "Annota data e chilometraggio: conoscere il contachilometri del cambio precedente è utile per stimare il prossimo intervallo. In CarCare Diary puoi registrare l'intervento con note e programmare un promemoria chilometrico.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare il filtro aria motore",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando cambiare il filtro aria motore?",
    lede: "Il **filtro dell'aria motore** impedisce a polvere, sabbia e detriti di entrare nel sistema di aspirazione. Molti programmi di manutenzione prevedono la sostituzione intorno a **19.000-24.000 km** (circa **12.000-15.000 miglia**) in condizioni normali. Strade sterrate, forte inquinamento e traffico intenso possono richiedere un cambio anticipato. **Controllarne visivamente le condizioni** è spesso più utile che basarsi soltanto sui chilometri.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Per molti veicoli, in condizioni ordinarie, considera un intervallo indicativo di **19.000-24.000 km (12.000-15.000 miglia)**. Verifica il manuale del tuo modello e controlla il filtro durante i tagliandi, soprattutto se percorri spesso strade polverose. Un filtro molto intasato va sostituito anche prima della scadenza.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "A cosa serve il filtro aria motore" },
    { type: "paragraph", text: "Il filtro si trova nel circuito di aspirazione, tra la presa d'aria e il motore. Trattiene polvere, sabbia, polline, insetti e altri detriti, impedendo che raggiungano cilindri, pistoni, sensori e altri componenti. Un motore ha bisogno di grandi quantità d'aria pulita per funzionare correttamente: le particelle abrasive possono provocare usura interna." },
    { type: "paragraph", text: "Mentre trattiene lo sporco, il filtro lascia passare progressivamente meno aria. Un filtro solo leggermente sporco ha spesso un impatto limitato, perché le centraline moderne compensano in parte le variazioni del flusso. Se però è **molto ostruito**, può limitare l'aria aspirata e peggiorare le prestazioni. **Non è lo stesso componente del filtro abitacolo**, che pulisce l'aria destinata ai passeggeri." },
    { type: "heading", text: "Intervalli di sostituzione più comuni" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Uso normale su strade asfaltate",
          badge: "19.000-24.000 km · 12.000-15.000 miglia",
          items: [
            "**Indicativamente 19.000-24.000 km (12.000-15.000 miglia)** in molti programmi di manutenzione, con percorsi autostradali, extraurbani o misti e qualità dell'aria normale. Non sostituisce l'intervallo prescritto dal costruttore.",
          ],
          variant: "bullet",
        },
        {
          title: "Strade sterrate o molto polverose",
          badge: "Controllo più frequente",
          items: [
            "**Controllalo più spesso e sostituiscilo prima se necessario.** Percorsi su ghiaia, cantieri e zone molto secche possono ostruire il filtro rapidamente. Se sono condizioni abituali, ispezionalo a ogni cambio olio.",
          ],
          variant: "bullet",
        },
        {
          title: "Traffico intenso e aria molto inquinata",
          badge: "Possibile sostituzione anticipata",
          items: [
            "Fermate e ripartenze frequenti in aree con alto particolato possono rendere necessaria una sostituzione anticipata, anche a parità di chilometri rispetto alla guida in autostrada.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Come controllare visivamente il filtro aria motore" },
    { type: "paragraph", text: "Apri la scatola del filtro secondo le istruzioni del costruttore, estrailo con attenzione e osservalo in buona luce. Per i comuni filtri in carta pieghettata:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Bianco o quasi bianco:** nuovo o poco usato; di solito non richiede interventi.",
        "**Grigio chiaro con qualche residuo:** usato ma spesso ancora funzionale; valuta la sostituzione se è vicino alla scadenza.",
        "**Grigio molto scuro, marrone o pieghe piene di sporco:** può essere da sostituire. Se la luce non passa attraverso il materiale osservato in controluce, è un ulteriore indizio di intasamento.",
      ],
    },
    { type: "paragraph", text: "Il solo colore non consente sempre di valutare ogni tipo di filtro, e il metodo dipende dal materiale. Usa l'ispezione insieme alle istruzioni del produttore e chiudi sempre correttamente la scatola del filtro." },
    { type: "heading", text: "Sintomi a cui un filtro molto sporco può contribuire" },
    { type: "paragraph", text: "Questi segnali possono dipendere anche da componenti non collegati al filtro. Controllarlo è utile, ma **non presumere che sia sempre la causa**." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Accelerazione meno pronta",
          items: [
            "Una limitazione importante dell'aria aspirata può rendere la risposta all'acceleratore più lenta. Sintomi simili possono derivare da candele, alimentazione o sensori.",
          ],
          variant: "bullet",
        },
        {
          title: "Minimo irregolare",
          items: [
            "Un motore che gira in modo instabile al minimo può risentire di una restrizione del flusso d'aria, ma ci sono molte altre possibili cause.",
          ],
          variant: "bullet",
        },
        {
          title: "Consumo di carburante leggermente superiore",
          items: [
            "In alcune condizioni un filtro ostruito può contribuire a un consumo maggiore. L'effetto dipende dal sistema di gestione del motore e dal grado di intasamento.",
          ],
          variant: "bullet",
        },
        {
          title: "Spia motore accesa, in certi casi",
          items: [
            "Una restrizione grave che influisce sulla miscela aria-carburante può generare un codice di errore e accendere la spia motore. **Fai leggere il codice** prima di attribuire la spia al filtro.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa succede se trascuri il filtro dell'aria" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il passaggio dell'aria si riduce progressivamente con l'accumulo di detriti.",
        "Un filtro sovraccarico potrebbe lasciare passare particelle fini nell'aspirazione.",
        "Possono peggiorare prestazioni e, in alcune condizioni, consumi.",
        "Alcuni componenti dell'aspirazione possono essere sottoposti a maggiore sollecitazione.",
      ],
    },
    { type: "paragraph", text: "Il filtro dell'aria è fra i componenti di manutenzione più economici. Cambiarlo quando previsto è un intervento semplice che contribuisce a proteggere parti del motore molto più costose. Se persistono problemi di accelerazione, minimo o avvisi sul cruscotto, serve una diagnosi indipendente." },
    { type: "heading", text: "Come registrare la sostituzione del filtro aria" },
    { type: "paragraph", text: "CarCare Diary permette di salvare ogni sostituzione con data, chilometraggio e note. Registra:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data del cambio.",
        "Chilometraggio del veicolo al momento della sostituzione.",
        "Marca o codice ricambio del filtro, utile per acquisti futuri.",
        "Condizioni del filtro rilevate durante l'ispezione.",
      ],
    },
    { type: "paragraph", text: "Con il chilometraggio annotato puoi impostare un promemoria per la successiva ispezione o sostituzione in base al programma del veicolo." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare il filtro abitacolo", href: "/it/blog/quando-cambiare-filtro-abitacolo" },
        { label: "Quando cambiare il filtro olio", href: "/it/blog/quando-cambiare-filtro-olio" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-filtro-aria-motore",
  cta: {
    kind: "replacement",
    headline: "Registra il cambio del filtro aria motore",
    endHeadline: "Lo storico dei filtri della tua auto, sempre a portata di mano",
    image: "log",
    subtitle: "Tieni traccia dei chilometri e non perdere la prossima scadenza.",
    endSubtitle: "Registra ogni sostituzione e programma il controllo successivo in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare il filtro aria motore | CarCare Diary",
    description: "Scopri ogni quanto sostituire il filtro aria motore, come controllarlo e quali sintomi possono indicare un filtro intasato.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-engine-air-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-air-moteur" },
      { hreflang: "de", path: "/de/blog/wann-motorluftfilter-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-filtro-aire-motor" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-engine-air-filter" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceEngineAirFilterIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};