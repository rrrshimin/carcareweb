import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/perche-motore-auto-si-surriscalda";

const faqs = [
  {
    question: "Cosa devo fare se la temperatura dell'auto sale mentre guido?",
    answer: "Disattivare il climatizzatore può ridurre il carico del motore. Accendere il riscaldamento può dissipare parte del calore per un breve momento, ma **non sostituisce la necessità di fermarti**. Se la temperatura sale, vedi vapore o compare un avviso, accosta in sicurezza, spegni il motore e non aprire il circuito caldo. Chiedi assistenza.",
  },
  {
    question: "Posso continuare a guidare con il motore surriscaldato?",
    answer: "No. Anche un episodio relativamente breve ma grave può deformare la testata, danneggiare la guarnizione o compromettere altri componenti. Fermati appena è sicuro e fai verificare l'auto prima di riprendere la marcia.",
  },
  {
    question: "Perché non devo aprire il tappo del refrigerante quando è caldo?",
    answer: "Il sistema lavora in pressione. Togliendo il tappo, il refrigerante può bollire e uscire con vapore molto caldo, causando gravi ustioni. Attendi il raffreddamento completo e segui la procedura del costruttore.",
  },
  {
    question: "Un livello basso di olio motore può causare surriscaldamento?",
    answer: "Sì. L'olio riduce l'attrito e contribuisce a dissipare calore. Un livello molto basso aumenta attriti e temperatura interna. Se si accende la spia rossa della pressione dell'olio, fermati e spegni il motore.",
  },
  {
    question: "Come può un termostato difettoso far scaldare troppo il motore?",
    answer: "Il termostato regola il passaggio del refrigerante al radiatore. Se resta bloccato chiuso, il calore non viene smaltito in modo sufficiente e la temperatura sale. Il problema richiede diagnosi e, se confermato, sostituzione del componente.",
  },
  {
    question: "Come registro la manutenzione del circuito di raffreddamento?",
    answer: "Annota ogni cambio di liquido, riparazione a pompa, termostato o radiatore ed episodio di temperatura elevata con data, chilometri e osservazioni. CarCare Diary permette di consultare lo storico per singolo veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Motore surriscaldato",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché il motore dell'auto si surriscalda?",
    lede: "Un motore surriscaldato richiede un intervento immediato. Se si accende la spia della temperatura o l'indicatore arriva nella zona rossa, **fermati non appena puoi farlo in sicurezza**. Non cercare di raggiungere l'officina continuando a guidare: il calore eccessivo può danneggiare la guarnizione della testata e altri componenti. Le cause possibili includono una perdita o scarsità di refrigerante, un termostato o una pompa dell'acqua difettosi, un radiatore ostruito o la ventola che non funziona.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Tra le cause più comuni ci sono **livello basso del refrigerante, perdite, termostato bloccato, pompa dell'acqua guasta, radiatore ostruito e malfunzionamento della ventola**. Se vedi vapore o una spia di temperatura, accosta in un luogo sicuro. **Non aprire il tappo del liquido refrigerante a motore caldo.**",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Questa guida illustra cause possibili, **non sostituisce una diagnosi**. Se la temperatura sale, vedi vapore o compare un avviso, **fermati, spegni il motore quando è sicuro e richiedi assistenza**. **Non aprire il tappo del radiatore o della vaschetta finché il sistema è caldo.** Attendi il **raffreddamento completo**: il tempo necessario varia e un numero fisso di minuti non è una garanzia.",
    },
    { type: "heading", text: "Quando fermarti subito" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "L'indicatore della temperatura è nella zona rossa o si accende la relativa spia.",
        "Vedi vapore o fumo uscire dal cofano.",
        "Senti un forte odore dolciastro, compatibile con refrigerante su parti calde.",
        "Compaiono altri avvisi anomali mentre la temperatura continua a salire.",
      ],
    },
    { type: "paragraph", text: "**Non aprire il tappo del radiatore o della vaschetta finché il sistema è caldo.** Il liquido in pressione può fuoriuscire violentemente e causare ustioni. Attendi il completo raffreddamento e fatti assistere se la causa non è chiara." },
    { type: "primaryCta" },
    { type: "heading", text: "Cause frequenti del surriscaldamento" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Livello basso o perdita di refrigerante:** il liquido trasferisce calore dal motore al radiatore. Può fuoriuscire da manicotti, radiatore, pompa o guarnizione della testata. Osserva la vaschetta a motore freddo.",
        "**Termostato bloccato:** se resta chiuso, il refrigerante non raggiunge correttamente il radiatore e la temperatura può aumentare rapidamente.",
        "**Pompa dell'acqua difettosa:** girante danneggiata, cuscinetti usurati o un paraolio che perde possono ridurre la circolazione. A volte si notano rumori o gocciolamenti vicino alla pompa.",
        "**Radiatore ostruito o danneggiato:** insetti, foglie, sporcizia esterna, depositi interni o alette deformate limitano lo scambio termico.",
        "**Guasto alla ventola di raffreddamento:** una ventola elettrica ferma o, su alcuni veicoli, un problema al giunto della ventola azionata a cinghia riduce il flusso d'aria, specialmente in coda o al minimo.",
        "**Manicotti collassati o ostruiti:** una piega o un deterioramento interno può restringere il passaggio del liquido anche quando il tubo appare normale dall'esterno.",
        "**Guarnizione della testata danneggiata:** i gas di combustione possono entrare nel circuito, aumentando la pressione. Possibili indizi sono fumo bianco persistente, refrigerante che diminuisce senza macchie o contaminazione dell'olio. Serve una verifica urgente.",
      ],
    },
    { type: "heading", text: "Cosa puoi controllare in sicurezza solo a motore freddo" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Aspetta che il motore sia completamente freddo.** Il tempo necessario varia con veicolo, temperatura e gravità del guasto: non usare un numero fisso di minuti come garanzia.",
        "Controlla visivamente il livello nella vaschetta traslucida; non aprire tappi se permane calore o pressione.",
        "Cerca macchie di refrigerante sotto l'auto e vicino ai componenti del raffreddamento.",
        "Controlla il livello di olio come indicato dal manuale: un livello insufficiente può contribuire al problema.",
        "Osserva eventuali tracce secche o umidità vicino a radiatore, manicotti e pompa.",
      ],
    },
    { type: "paragraph", text: "Se noti una perdita importante, olio contaminato o fumo bianco persistente, **non ripartire prima di una verifica professionale**." },
    { type: "heading", text: "Come aiuta lo storico di manutenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Rivela quando è stato cambiato il refrigerante e quale prodotto è stato impiegato.",
        "Mostra precedenti riparazioni a radiatore, manicotti, termostato, ventola e pompa dell'acqua.",
        "Permette di capire se il livello era già sceso più volte e se erano necessari rabbocchi.",
        "Documenta eventuali episodi precedenti di surriscaldamento o lavori alla testata.",
        "Aiuta a collegare l'inizio del problema a un intervento recente.",
      ],
    },
    { type: "heading", text: "Come registrare gli episodi di surriscaldamento" },
    { type: "paragraph", text: "In CarCare Diary puoi conservare cambi del refrigerante, riparazioni e anomalie con data, chilometraggio e note. In officina sarà più facile spiegare quando si è manifestato il problema e quali componenti sono già stati controllati." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Perdita di refrigerante", href: "/it/blog/perdita-liquido-refrigerante-auto" },
        { label: "Quando cambiare il refrigerante", href: "/it/blog/quando-cambiare-liquido-refrigerante" },
        { label: "Fumo bianco dallo scarico", href: "/it/blog/fumo-bianco-scarico-auto" },
        { label: "Checklist manutenzione", href: "/it/blog/checklist-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "perche-motore-auto-si-surriscalda",
  cta: {
    kind: "symptom",
    headline: "Registra riparazioni e cambi di refrigerante",
    endHeadline: "Conserva lo storico del raffreddamento del motore",
    image: "log",
    subtitle: "Conserva temperature, perdite e interventi sul raffreddamento.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Motore surriscaldato: cause e cosa fare | CarCare Diary",
    description: "Scopri perché il motore si surriscalda, quando fermarti, perché non aprire il tappo a caldo e come registrare le riparazioni.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-overheating" },
      { hreflang: "fr", path: "/fr/blog/moteur-voiture-surchauffe-causes" },
      { hreflang: "de", path: "/de/blog/motor-ueberhitzt-ursachen" },
      { hreflang: "es", path: "/es/blog/motor-coche-se-calienta-causas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-overheating" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsMyCarOverheatingIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
