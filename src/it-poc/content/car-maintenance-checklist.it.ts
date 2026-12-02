import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/checklist-manutenzione-auto";

const faqs = [
  {
    question: "Che cosa deve comprendere una checklist di manutenzione auto?",
    answer: "Olio e filtro, pressione e battistrada degli pneumatici, freni, refrigerante e altri liquidi, batteria, filtri aria, fari e tergicristalli. Le scadenze dipendono dal veicolo e dall'utilizzo: il libretto è il riferimento principale.",
  },
  {
    question: "Ogni quanto controllare le varie parti dell'auto?",
    answer: "Pressione gomme e lavavetri meritano un controllo mensile. Olio, rotazione gomme e freni possono seguire cicli di 3-6 mesi o basati sui chilometri. Candele, refrigerante e distribuzione hanno intervalli maggiori e molto variabili; segui sempre il costruttore.",
  },
  {
    question: "È utile conservare le registrazioni della manutenzione?",
    answer: "Sì. Uno storico chiarisce che cosa è stato fatto e quando, aiuta a rispettare le scadenze ed è utile in caso di vendita. Anche poche informazioni, come lavoro, data e chilometri, sono meglio del solo ricordo.",
  },
  {
    question: "Posso usare una checklist di manutenzione digitale?",
    answer: "Sì. App come CarCare Diary consentono di registrare interventi con data, chilometri, ricambi e note. Nel tempo ottieni uno storico digitale da consultare o condividere nei limiti dei dati esposti.",
  },
  {
    question: "Uno storico dei controlli aiuta a vendere l'auto?",
    answer: "Sì. Documentare interventi regolari può rassicurare un potenziale acquirente sulla cura del veicolo, riducendo le incertezze su ciò che è stato fatto.",
  },
  {
    question: "CarCare Diary è gratis?",
    answer: "Puoi scaricare CarCare Diary gratuitamente e gestire un veicolo nel piano Free, con registro manutenzione, chilometraggio e storico condivisibile secondo i campi disponibili. Base permette fino a tre veicoli; altre funzionalità e capacità dipendono dal piano. Le funzioni a pagamento non sono comprese nel Free.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Checklist manutenzione auto",
  hero: {
    category: "Manutenzione",
    readTime: "6 min di lettura",
    title: "Checklist manutenzione auto",
    lede: "Una checklist di manutenzione dell'auto comprende olio motore, pneumatici, freni, liquidi, batteria, filtri, luci e tergicristalli, ciascuno con la propria scadenza. Qui trovi tutti i controlli suddivisi per categoria, con indicazioni orientative sulla frequenza e sui dati da registrare dopo ogni intervento.",
  },
  blocks: [
    { type: "heading", text: "Checklist per categoria" },
    { type: "paragraph", text: "Questa è una lista di controllo completa, organizzata per impianto. Ogni auto è diversa: considera gli intervalli un punto di partenza e usa il libretto di manutenzione per le scadenze esatte." },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Olio motore e filtro",
          badge: "Ogni 8.000-16.000 km oppure 3-6 mesi",
          items: [
            "Controllare livello e condizioni dell'olio (una volta al mese).",
            "Sostituire olio motore e filtro secondo la scadenza prevista.",
            "Verificare eventuali perdite d'olio sotto l'auto.",
            "Controllare le condizioni del tappo di riempimento e della tenuta dell'astina.",
          ],
        },
        {
          title: "Pneumatici",
          badge: "Controlli mensili; rotazione circa ogni 8.000-12.000 km, se prevista",
          items: [
            "Verificare la pressione, compresa quella della ruota di scorta.",
            "Misurare il battistrada. Il limite di 1,6 mm è usato in molti paesi, ma le regole locali e le condizioni di guida possono richiedere maggiore profondità.",
            "Eseguire la rotazione per uniformare l'usura, secondo il tipo di pneumatici e veicolo.",
            "Controllare tagli, rigonfiamenti e usura irregolare dei fianchi.",
            "Verificare l'equilibratura se compaiono vibrazioni.",
          ],
        },
        {
          title: "Freni",
          badge: "Controllo visivo ogni 6 mesi; ispezione approfondita ogni anno",
          items: [
            "Controllare lo spessore delle pastiglie: sotto circa 3 mm può essere vicina la sostituzione, secondo il costruttore.",
            "Verificare rigature o usura dei dischi.",
            "Controllare livello e condizioni del liquido freni.",
            "Prestare attenzione a cigolii, sfregamenti e pulsazioni durante la frenata.",
            "Sostituire il liquido freni secondo la prescrizione del costruttore (spesso ogni 2 anni).",
          ],
        },
        {
          title: "Liquidi",
          badge: "Livelli una volta al mese; sostituzioni secondo il piano",
          items: [
            "Refrigerante: verificare livello e stato (ricambio spesso ogni 2-4 anni, ma varia molto).",
            "Olio del cambio: verificare livello e colore dove consentito e previsto.",
            "Liquido del servosterzo idraulico: controllare il livello, se presente.",
            "Liquido lavavetri: rabboccare quando necessario.",
            "Oli del differenziale e della scatola di rinvio nei veicoli 4WD/AWD, secondo programma.",
          ],
        },
        {
          title: "Batteria e impianto elettrico",
          badge: "Test dello stato della batteria ogni anno",
          items: [
            "Controllare l'ossidazione dei morsetti.",
            "Verificare lo stato della batteria con un test adeguato.",
            "Controllare fari, luci posteriori, indicatori di direzione e altre luci.",
            "Verificare i fusibili se un componente elettrico smette di funzionare.",
          ],
        },
        {
          title: "Filtri",
          badge: "Filtro aria motore circa ogni 24.000-48.000 km; filtro abitacolo circa ogni 19.000-24.000 km",
          items: [
            "Sostituire il filtro aria motore quando è sporco o ostruito o quando previsto.",
            "Sostituire il filtro abitacolo secondo la scadenza.",
            "Controllare il filtro carburante, se sostituibile e previsto dal programma.",
          ],
        },
        {
          title: "Tergicristalli e visibilità",
          badge: "Controlli ogni 6 mesi; sostituzione annuale o quando lasciano aloni",
          items: [
            "Verificare lo stato delle spazzole e sostituirle se puliscono male.",
            "Pulire regolarmente le spazzole con un panno umido.",
            "Controllare il parabrezza per scheggiature o crepe.",
            "Verificare il tergilunotto, se presente.",
          ],
        },
        {
          title: "Componenti con intervalli lunghi",
          badge: "Circa ogni 48.000-160.000 km, a seconda del veicolo",
          items: [
            "Sostituire le candele secondo il libretto.",
            "Controllare e sostituire la cinghia di distribuzione alle scadenze prescritte: è un intervento critico.",
            "Eseguire il lavaggio del circuito refrigerante quando previsto.",
            "Sostituire l'olio della trasmissione secondo programma.",
            "Ispezionare la cinghia servizi.",
            "Controllare sospensioni e sterzo.",
          ],
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Importante",
      body: "Gli intervalli riportati sono indicazioni generali. Per un programma affidabile consulta sempre il libretto di uso e manutenzione, soprattutto per interventi critici come la cinghia di distribuzione, i cui tempi cambiano molto tra modelli.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Ogni quanto rivedere la checklist" },
    { type: "paragraph", text: "Per non complicare la routine, raggruppa i controlli: rapidi ogni mese, manutenzione ogni 3-6 mesi, ispezioni più complete una volta l'anno e interventi a lungo termine ogni 2-4 anni. Collegare i controlli mensili a un'abitudine già esistente, come fare rifornimento, aiuta a ricordarli." },
    { type: "subheading", text: "Ogni mese" },
    { type: "paragraph", text: "*Controlli visivi veloci, spesso sotto i 5 minuti.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Pressione degli pneumatici.",
        "Controllo visivo del livello dell'olio.",
        "Liquido lavavetri.",
        "Funzionamento delle luci.",
      ],
    },
    { type: "subheading", text: "Ogni 3-6 mesi" },
    { type: "paragraph", text: "*Spesso in corrispondenza della manutenzione dell'olio.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Cambio olio e filtro, quando previsto.",
        "Rotazione degli pneumatici, se applicabile.",
        "Livello del liquido freni.",
        "Stato delle spazzole tergicristallo.",
      ],
    },
    { type: "subheading", text: "Ogni anno" },
    { type: "paragraph", text: "*Da fare anche prima dell'inverno o di un viaggio lungo.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Ispezione completa dei freni.",
        "Test della batteria.",
        "Controllo filtri aria motore e abitacolo.",
        "Verifica di livello e condizioni del refrigerante.",
      ],
    },
    { type: "subheading", text: "Ogni 2-4 anni" },
    { type: "paragraph", text: "*Interventi che è facile dimenticare senza uno storico.*" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Sostituzione o lavaggio del refrigerante, se previsto.",
        "Sostituzione del liquido freni secondo il libretto.",
        "Sostituzione delle candele tradizionali secondo la scadenza.",
        "Controllo della cinghia servizi.",
      ],
    },
    { type: "paragraph", text: "Programma i controlli annuali prima dei viaggi lunghi, dell'inverno o della revisione periodica: una ricorrenza concreta è più facile da ricordare di un numero arbitrario di chilometri." },
    { type: "heading", text: "Cosa registrare dopo ogni intervento" },
    { type: "paragraph", text: "Bastano cinque campi per creare uno storico utile: tipo di lavoro, data, chilometri, specifiche dei ricambi e note." },
    {
      type: "list",
      variant: "check",
      items: [
        "**Tipo di intervento:** che cosa è stato fatto, per esempio cambio olio, rotazione gomme o pastiglie.",
        "**Data:** quando è stato completato il lavoro.",
        "**Chilometri:** lettura del contachilometri.",
        "**Specifiche e ricambi:** gradazione dell'olio, codice filtro, marca pneumatici o tipo di liquido.",
        "**Note:** osservazioni del meccanico, problemi riscontrati e controlli futuri.",
      ],
    },
    { type: "paragraph", text: "Dopo alcuni anni, queste voci formano una cronologia datata degli interventi, utile a te, a un'officina e a un possibile acquirente." },
    {
      type: "links",
      intro: "Per approfondire:",
      links: [
        { label: "Registro manutenzione", href: "/it/registro-manutenzione-auto" },
        { label: "Storico manutenzione auto", href: "/it/storico-manutenzione-auto" },
      ],
    },
    { type: "heading", text: "Come CarCare Diary ti aiuta a seguire la checklist" },
    { type: "paragraph", text: "Con CarCare Diary ogni intervento può essere registrato con data, chilometri, categoria, specifiche e note. Lo storico del veicolo si costruisce progressivamente ed è consultabile per categoria. Puoi condividere le informazioni previste dalla pagina pubblica, senza presumere che tutti i campi privati o finanziari siano visibili." },
    {
      type: "links",
      intro: "Consulta anche:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Storico manutenzione auto", href: "/it/storico-manutenzione-auto" },
        { label: "Come tenere traccia della manutenzione auto", href: "/it/blog/come-registrare-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "checklist-manutenzione-auto",
  cta: {
    kind: "checklist",
    headline: "Trasforma questa checklist in uno storico manutenzione",
    endHeadline: "Checklist e manutenzioni in un'unica app",
    image: "log",
    subtitle: "Registra ogni controllo con data, chilometri e note e imposta promemoria per le prossime scadenze.",
    endSubtitle: "Salva interventi, chilometri e storico della tua auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Checklist manutenzione auto: tutti i controlli | CarCare Diary",
    description: "Una checklist completa per la manutenzione dell'auto: olio, pneumatici, freni, liquidi, batteria, filtri e controlli periodici, con scadenze indicative.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/car-maintenance-checklist" },
      { hreflang: "fr", path: "/fr/blog/checklist-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/auto-wartungscheckliste" },
      { hreflang: "es", path: "/es/blog/lista-mantenimiento-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/car-maintenance-checklist" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const carMaintenanceChecklistIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
