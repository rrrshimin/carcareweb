import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-controllare-aria-condizionata-auto";

const faqs = [
  {
    question: "Ogni quanto va controllata l'aria condizionata dell'auto?",
    answer: "Non esiste un intervallo universale come per certi cambi dell'olio. Alcuni costruttori includono verifiche del climatizzatore nei tagliandi periodici, mentre altri raccomandano soprattutto controlli in presenza di sintomi. Se l'estate precedente raffreddava già poco, un controllo prima del caldo è prudente. Segui il programma previsto per il tuo veicolo.",
  },
  {
    question: "Il gas dell'aria condizionata va ricaricato regolarmente?",
    answer: "No. Un impianto efficiente è un circuito chiuso e **non dovrebbe consumare refrigerante come un fluido di esercizio**. Se una ricarica migliora la resa, probabilmente il sistema ne ha perso una parte, per esempio a causa di una fuga. Ricaricare senza individuare il motivo è spesso un rimedio temporaneo. Recupero e gestione del refrigerante richiedono attrezzature adatte e **personale abilitato** secondo le norme applicabili.",
  },
  {
    question: "Cos'è il filtro abitacolo e in che modo influisce sul climatizzatore?",
    answer: "Il **filtro abitacolo**, chiamato anche *filtro antipolline*, filtra l'aria destinata all'interno dell'auto. Quando è molto sporco può ridurre fortemente il flusso delle bocchette e peggiorare la sensazione di raffreddamento. Controllarlo è un primo passo utile. Alcuni programmi indicano circa **19.000-24.000 km (12.000-15.000 miglia)** o un anno, ma polvere, ambiente e indicazioni del costruttore possono richiedere intervalli diversi.",
  },
  {
    question: "Perché il climatizzatore ha odore di muffa?",
    answer: "L'umidità sull'evaporatore può favorire batteri e muffe. Lasciare la ventola accesa con il condizionatore disinserito per qualche minuto prima di fermarsi aiuta talvolta ad asciugare il sistema. Può servire anche cambiare il filtro abitacolo o pulire professionalmente l'evaporatore. Se l'odore non scompare, chiedi una verifica.",
  },
  {
    question: "Posso ricaricare il refrigerante da solo?",
    answer: "Esistono kit di ricarica in alcuni paesi, ma non individuano necessariamente la perdita e non garantiscono la quantità o il tipo corretto di refrigerante. Alcuni sistemi richiedono procedure specifiche e i refrigeranti possono presentare rischi tecnici e ambientali. Una buona officina recupera il gas, controlla il circuito, cerca eventuali perdite e ricarica secondo specifica. Affida queste operazioni a **professionisti abilitati**.",
  },
  {
    question: "Come tengo traccia delle revisioni dell'aria condizionata?",
    answer: "Registra data, chilometraggio, sintomi precedenti e lavori effettuati: filtro abitacolo, pulizia, verifica delle perdite, ricarica, sostituzione di parti. Puoi salvarli in CarCare Diary come qualsiasi altro intervento e consultarli insieme alla restante cronologia dell'auto.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Controllo aria condizionata auto",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando fare la manutenzione dell'aria condizionata dell'auto?",
    lede: "Il climatizzatore merita un controllo quando **raffredda meno**, compaiono **cattivi odori**, dalle bocchette esce poca aria o si sentono rumori insoliti. Alcuni automobilisti effettuano una verifica preventiva prima dell'estate. Prima di pensare a una ricarica del refrigerante o a un guasto costoso, conviene controllare il **filtro abitacolo** (*filtro antipolline*): quando è intasato può ridurre sensibilmente il flusso d'aria, e la sostituzione è spesso relativamente semplice.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Fai controllare il climatizzatore se produce poco freddo, emana odore di muffa, ha un flusso debole o genera rumori anomali. **Controlla per prima cosa il filtro antipolline:** un filtro molto sporco è una causa frequente e meno costosa della scarsa ventilazione. Se il problema persiste, serve una diagnosi del circuito frigorifero e dei componenti elettrici.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Verifica prima il filtro abitacolo" },
    { type: "paragraph", text: "Il **filtro abitacolo** (*filtro antipolline*) pulisce l'aria che entra nell'auto e influenza sia il riscaldamento sia il raffreddamento. Un filtro ostruito può limitare la portata anche con la ventola alla massima velocità. Sostituirlo prima di ipotizzare un guasto al compressore o una carenza di refrigerante evita talvolta interventi inutili. Chi guida su strade polverose potrebbe doverlo cambiare più spesso rispetto agli intervalli ordinari, spesso intorno a **19.000-24.000 km (12.000-15.000 miglia)** o un anno." },
    { type: "heading", text: "Segnali che l'aria condizionata richiede attenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Esce aria tiepida:** se la ventola funziona ma non arriva il freddo, le cause possibili includono perdita di refrigerante, problemi al compressore o ad altri componenti. Verifica anche il filtro abitacolo.",
        "**Odore di umido o muffa:** l'umidità sull'evaporatore può favorire microrganismi e cattivi odori. Far funzionare la ventola per qualche minuto con il condizionatore spento a fine viaggio può aiutare ad asciugare. Se persiste, fai controllare il sistema.",
        "**Poco flusso con la ventola al massimo:** un filtro abitacolo intasato è una causa comune; non concludere subito che sia rotto il motorino della ventilazione.",
        "**Scatti, sferragliamenti o fischi all'accensione:** possibili problemi al compressore, alla frizione elettromagnetica o presenza di corpi estranei. Occorre una diagnosi.",
        "**Acqua all'interno dell'abitacolo:** alcune gocce di condensa **sotto** l'auto sono normali; acqua **dentro** può indicare uno scarico dell'evaporatore ostruito.",
        "**Il compressore non si attiva:** possibili cause sono refrigerante insufficiente, problemi elettrici o guasto al compressore. Va verificato in officina.",
      ],
    },
    { type: "heading", text: "Cosa può succedere ignorando il problema" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una perdita di refrigerante non riparata può aggravare il malfunzionamento e contribuire al danneggiamento del compressore.",
        "Sostituire il compressore può essere uno degli interventi più costosi sul climatizzatore.",
        "Muffa e contaminanti sull'evaporatore possono peggiorare la qualità dell'aria nell'abitacolo.",
        "Uno scarico della condensa ostruito può causare infiltrazioni e danni da umidità negli interni.",
      ],
    },
    { type: "heading", text: "Come registrare la manutenzione del climatizzatore" },
    { type: "paragraph", text: "In CarCare Diary puoi aggiungere gli interventi al normale storico di manutenzione dell'auto e ritrovarli per data, chilometraggio e descrizione. Conserva i dati di ogni controllo, sostituzione del filtro o riparazione:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data e chilometraggio dell'intervento.",
        "Operazioni svolte: sostituzione del filtro abitacolo, ricerca delle perdite, ricarica del refrigerante, riparazione di componenti.",
        "Sintomi rilevati prima e risultato dopo l'intervento.",
        "Eventuali note sul controllo successivo consigliato dall'officina.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App per la manutenzione dell'auto", href: "/it/app-manutenzione-auto" },
        { label: "Quando cambiare il filtro abitacolo", href: "/it/blog/quando-cambiare-filtro-abitacolo" },
        { label: "Quando cambiare il filtro dell'aria motore", href: "/it/blog/quando-cambiare-filtro-aria-motore" },
        { label: "Manutenzione dell'auto in base ai chilometri", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-controllare-aria-condizionata-auto",
  cta: {
    kind: "interval",
    headline: "Registra i controlli del climatizzatore",
    endHeadline: "Non dimenticare la manutenzione dell'aria condizionata",
    image: "log",
    subtitle: "Conserva interventi, filtro abitacolo e verifiche delle perdite.",
    endSubtitle: "Registra ogni controllo e consulta lo storico in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Aria condizionata auto: quando fare il controllo | CarCare Diary",
    description: "Scopri quando controllare il climatizzatore auto, perché raffredda poco, come riconoscere filtri ostruiti e perdite e registrare le riparazioni.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-service-car-ac" },
      { hreflang: "fr", path: "/fr/blog/quand-entretenir-climatisation-voiture" },
      { hreflang: "de", path: "/de/blog/auto-klimaanlage-warten-wann" },
      { hreflang: "es", path: "/es/blog/cuando-revisar-aire-acondicionado-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-service-car-ac" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToServiceCarAcIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
