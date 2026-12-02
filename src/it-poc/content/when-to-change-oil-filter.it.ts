import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-filtro-olio";

const faqs = [
  {
    question: "Il filtro dell'olio va cambiato a ogni cambio olio?",
    answer: "**In genere sì.** La maggior parte dei programmi di manutenzione prevede di sostituire insieme olio e filtro. Un filtro usato può contenere particelle e residui che contaminerebbero subito il nuovo lubrificante. Segui comunque le istruzioni specifiche del veicolo.",
  },
  {
    question: "A cosa serve il filtro dell'olio motore?",
    answer: "Trattiene particelle di usura, residui di combustione e altri contaminanti mentre il lubrificante circola nel motore. Quando il materiale filtrante si satura, la resistenza aumenta e la valvola di bypass può lasciare passare olio non filtrato per mantenere il flusso.",
  },
  {
    question: "Il tipo di filtro influisce sull'intervallo di manutenzione?",
    answer: "Sì. Materiali, capacità e specifiche cambiano. Se il motore prevede intervalli lunghi con olio sintetico, serve un filtro adatto a quella durata. L'intervallo da seguire resta quello previsto dal costruttore, non quello pubblicizzato genericamente dal filtro.",
  },
  {
    question: "Posso sostituire soltanto il filtro senza cambiare l'olio?",
    answer: "Tecnicamente su alcuni motori è possibile, ma non è la manutenzione abituale: in genere si sostituiscono insieme. Se stai intervenendo per una perdita o un filtro difettoso, un meccanico può indicare la procedura corretta e valutare se sia necessario cambiare anche l'olio.",
  },
  {
    question: "Quali segnali indicano problemi con il filtro olio?",
    answer: "Perdite nella sua zona, rumori nuovi del motore, olio contaminato e avvisi di pressione possono giustificare controlli. Questi sintomi **non indicano automaticamente** un filtro guasto. Se si accende la spia della pressione dell'olio, fermati in sicurezza e spegni il motore.",
  },
  {
    question: "Come posso tenere traccia dei cambi del filtro olio?",
    answer: "Registra data, chilometri, specifiche dell'olio, marca o codice del filtro e prossima scadenza. CarCare Diary ti permette di salvare ogni intervento e consultare la cronologia insieme ai cambi d'olio precedenti.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare il filtro dell'olio",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando cambiare il filtro dell'olio?",
    lede: "Sulla maggior parte delle auto il filtro dell'olio si sostituisce **a ogni cambio dell'olio motore**. Il filtro trattiene particelle di usura e contaminanti che circolano nel lubrificante. Se si satura o interviene la valvola di bypass, parte dell'olio potrebbe continuare a circolare senza essere filtrata. L'intervallo giusto dipende dal tipo di olio, dal filtro e soprattutto dal programma previsto dal costruttore.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Per la maggior parte dei veicoli, **cambia il filtro insieme all'olio motore**, seguendo la scadenza del manuale. Usa un filtro compatibile e adatto all'intervallo previsto. Non allungare la durata del filtro soltanto perché l'olio è sintetico.",
  },
  blocks: [
    { type: "callout", tone: "danger", title: "Sicurezza", body: "Se si accende la **spia rossa della pressione dell'olio** mentre il motore gira, fermati appena è sicuro e spegni il motore. Non dare per scontato che sia soltanto un filtro vecchio: una perdita di pressione può danneggiare rapidamente il motore." },
    { type: "primaryCta" },
    { type: "heading", text: "Cambio olio e filtro: ogni quanto si fanno insieme?" },
    { type: "paragraph", text: "L'intervallo di sostituzione del filtro è strettamente legato a quello dell'olio. Quasi sempre si cambiano insieme." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Olio minerale o convenzionale",
          badge: "4.800-12.000 km · 3.000-7.500 miglia",
          items: [
            "Su alcuni veicoli gli intervalli storici sono di circa **4.800-12.000 km** (3.000-7.500 miglia), a seconda del motore e del programma del costruttore. Il filtro normalmente va sostituito **a ogni cambio olio**.",
          ],
          variant: "bullet",
        },
        {
          title: "Olio interamente sintetico",
          badge: "12.000-24.000 km · 7.500-15.000 miglia",
          items: [
            "Numerosi costruttori prevedono intervalli più lunghi, spesso attorno a **12.000-24.000 km** (7.500-15.000 miglia), in funzione di motore, uso e specifiche. Anche in questo caso il filtro va cambiato insieme all'olio; deve essere omologato o idoneo alla durata richiesta.",
          ],
          variant: "bullet",
        },
        {
          title: "Scadenza indicata nel libretto",
          items: [
            "Il manuale stabilisce **viscosità, specifica dell'olio, tipo di filtro e intervallo** corretti per il tuo motore. Traino, frequenti percorsi brevi, polvere e temperature estreme possono richiedere scadenze ridotte rispetto all'uso normale.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "paragraph", text: "*I chilometraggi riportati sono intervalli indicativi di alcuni programmi di manutenzione, non istruzioni valide per ogni auto.*" },
    { type: "heading", text: "Che cosa succede all'interno del filtro dell'olio" },
    { type: "paragraph", text: "Capire come funziona aiuta a comprendere perché di solito si sostituisce a ogni cambio:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Il materiale filtrante trattiene particelle metalliche, residui carboniosi e sottoprodotti della combustione mentre l'olio circola.",
        "Con l'uso, il materiale si riempie di contaminanti e aumenta la resistenza al passaggio dell'olio.",
        "Se la differenza di pressione supera una soglia, la **valvola di bypass** può aprirsi per mantenere il flusso. In questo caso l'olio può passare senza essere filtrato.",
        "L'olio contaminato può accelerare l'usura di bronzine, alberi a camme e pareti dei cilindri.",
      ],
    },
    { type: "paragraph", text: "La valvola di bypass è una protezione del circuito, non un motivo per ignorare la sostituzione del filtro." },
    { type: "heading", text: "Segnali che possono indicare un problema al filtro" },
    { type: "paragraph", text: "Questi sintomi possono riguardare il sistema di lubrificazione e avere diverse cause. Non attribuire automaticamente il problema al filtro." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Spia pressione olio accesa",
          items: [
            "La bassa pressione può dipendere da livello insufficiente, pompa dell'olio, perdite o altri problemi; nei casi gravi può essere coinvolto anche un filtro ostruito. **Spegni il motore appena puoi farlo in sicurezza e fai verificare la causa.** Non continuare a circolare.",
          ],
          variant: "bullet",
        },
        {
          title: "Olio molto scuro o con particelle",
          items: [
            "È normale che l'olio si scurisca durante l'uso. Se però appare molto contaminato poco dopo il cambio o presenta particelle visibili, potrebbero esserci problemi di manutenzione o usura. Non dimostra da solo che il filtro sia guasto.",
          ],
          variant: "bullet",
        },
        {
          title: "Perdita d'olio nella zona del filtro",
          items: [
            "Una perdita può dipendere da una guarnizione danneggiata, un filtro montato male o una vecchia guarnizione rimasta sulla sede. Tracce d'olio fresco sotto il motore meritano attenzione tempestiva.",
          ],
          variant: "bullet",
        },
        {
          title: "Rumori insoliti: ticchettii o battiti",
          items: [
            "Rumori legati a lubrificazione insufficiente, soprattutto all'avviamento, possono essere associati a problemi di qualità, flusso o pressione dell'olio. Fai controllare eventuali rumori nuovi o persistenti.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Conseguenze di un cambio olio e filtro rimandato" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "L'olio perde parte delle proprietà lubrificanti e detergenti, aumentando l'usura interna.",
        "Possono formarsi morchie su superfici e condotti.",
        "Un filtro saturo può funzionare in bypass e far circolare olio non filtrato.",
        "La lubrificazione degradata, se protratta, può causare danni al motore costosi o irreversibili.",
      ],
    },
    { type: "heading", text: "Come registrare il cambio del filtro olio" },
    { type: "paragraph", text: "Annota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Data** del cambio.",
        "**Chilometraggio** al momento dell'intervento.",
        "Tipo, **viscosità e marca dell'olio**.",
        "Marca o specifica del **filtro montato**.",
        "Prossima scadenza per data o chilometraggio, secondo il libretto.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary permette di creare una registrazione per olio e filtro, aggiungere note tecniche e impostare un promemoria per il prossimo tagliando." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-filtro-olio",
  cta: {
    kind: "interval",
    headline: "Registra i cambi di olio e filtro",
    endHeadline: "Tutto lo storico di olio e filtri in un unico posto",
    image: "log",
    subtitle: "Date, chilometri e specifiche sempre a portata di mano.",
    endSubtitle: "Registra i tagliandi e programma il prossimo intervento in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare il filtro olio: tempi e segnali | CarCare Diary",
    description: "Scopri ogni quanto sostituire il filtro olio, perché cambiarlo insieme all'olio motore, i segnali di problemi e come registrare il tagliando.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-oil-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-huile" },
      { hreflang: "de", path: "/de/blog/wann-oelfilter-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-filtro-aceite" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-oil-filter" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToChangeOilFilterIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
