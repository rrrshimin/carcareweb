import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-pneumatici-auto";

const faqs = [
  {
    question: "Come capisco se gli pneumatici devono essere sostituiti?",
    answer: "Misura la profondità del battistrada, controlla gli indicatori di usura e osserva fianchi e superficie. Un **rigonfiamento**, tagli seri, crepe profonde o usura irregolare richiedono un controllo. Non basarti solo sui chilometri: anche uno pneumatico poco usato può invecchiare o danneggiarsi.",
  },
  {
    question: "Quanti chilometri durano gli pneumatici?",
    answer: "La durata varia molto. Alcuni pneumatici sono indicati per circa **64.000-113.000 km** (40.000-70.000 miglia) in condizioni normali, ma stile di guida, pressione, assetto, carichi, strade e frequenza delle rotazioni possono cambiarla notevolmente. Non è un intervallo automatico di sostituzione.",
  },
  {
    question: "Qual è la profondità minima sicura del battistrada?",
    answer: "**1,6 mm** è un minimo legale diffuso per pneumatici estivi da turismo, ma **non è una soglia legale o di sicurezza universale** e non vale per tutte le giurisdizioni, stagioni e tipologie di pneumatico. Le prestazioni sul bagnato possono peggiorare prima. Diversi esperti consigliano, come indicazione non legale, di valutare la sostituzione intorno a **3 mm** per conservare più margine di aderenza con la pioggia. Verifica sempre la legge locale e il tipo di gomma.",
  },
  {
    question: "C'è un limite di età per gli pneumatici?",
    answer: "Alcuni costruttori raccomandano il cambio intorno ai **10 anni dalla data di produzione**, indipendentemente dall'usura visibile, e controlli più frequenti da circa cinque anni. **Non è un unico limite legale**: è una raccomandazione di tipo produttore. Calore, luce solare e immagazzinamento influiscono sulla degradazione. Fa fede la raccomandazione del produttore dello pneumatico e la valutazione delle condizioni effettive.",
  },
  {
    question: "Devo cambiare tutti e quattro gli pneumatici insieme?",
    answer: "Non sempre. Dipende da tipo di trazione, differenze di usura, caratteristiche degli pneumatici e indicazioni del costruttore. Su molte auto è possibile sostituirli in coppia, scegliendo misure e caratteristiche corrette. Alcuni sistemi a trazione integrale sono particolarmente sensibili alle differenze di circonferenza: verifica le specifiche prima di sostituire solo due gomme.",
  },
  {
    question: "Come posso registrare i cambi pneumatici?",
    answer: "Salva data, chilometri, marca, modello, misura e posizione degli pneumatici montati. In CarCare Diary puoi annotare anche rotazioni, equilibrature, convergenze e controlli di pressione per ricostruire lo storico dei treni di pneumatici.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare gli pneumatici",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Come capire quando cambiare gli pneumatici?",
    lede: "Gli pneumatici sono l'unico punto di contatto dell'auto con l'asfalto. Quando il battistrada è consumato, il materiale invecchiato o la struttura danneggiata, aderenza e stabilità possono peggiorare in modo importante. Il momento giusto per cambiarli dipende da **profondità del battistrada, danni, età e usura irregolare**, non solo dai chilometri percorsi.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Sostituisci uno pneumatico quando raggiunge gli **indicatori di usura**, presenta un **rigonfiamento**, tagli gravi, danni strutturali o condizioni di invecchiamento non sicure. **1,6 mm** è un limite minimo generale per il battistrada di molte gomme estive da autovettura in numerosi paesi, ma **non è una regola legale o di sicurezza universale**: le norme variano per paese, stagione e tipologia. Per mantenere più margine sul bagnato, diversi esperti raccomandano, come indicazione non legale, di valutare il cambio già intorno a **3 mm**.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Un **rigonfiamento** sul fianco può indicare il cedimento della struttura interna e un rischio di scoppio. **Non continuare a guidare su quello pneumatico**: richiedi assistenza o una sostituzione sicura. I limiti legali e le regole per pneumatici invernali o stagionali variano: controlla la normativa locale.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Quattro motivi principali per sostituire gli pneumatici" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Battistrada arrivato agli indicatori di usura",
          items: [
            "Nei solchi sono presenti piccoli rilievi che segnalano una profondità limite. Quando la superficie del battistrada raggiunge gli indicatori, lo pneumatico deve essere cambiato. **1,6 mm** è un minimo legale diffuso per molte gomme estive da autovettura, **non una soglia universale**. Non aspettare necessariamente il minimo se guidi spesso con pioggia: la capacità di allontanare l'acqua cala prima, e intorno a **3 mm** è una raccomandazione non legale per conservare più aderenza sul bagnato.",
          ],
          variant: "bullet",
        },
        {
          title: "Rigonfiamenti, tagli o crepe",
          items: [
            "Un **rigonfiamento** sul fianco può indicare una lesione interna e richiede una sostituzione urgente. Crepe profonde possono segnalare invecchiamento causato da sole, ozono o temperatura. Alcune forature nella zona centrale del battistrada sono riparabili dopo un controllo professionale, mentre danni al fianco generalmente non lo sono.",
          ],
          variant: "bullet",
        },
        {
          title: "Età dello pneumatico",
          items: [
            "Numerosi costruttori e organismi di sicurezza raccomandano di sostituire gli pneumatici **intorno ai 10 anni dalla fabbricazione**, anche quando il battistrada sembra ancora buono, e di intensificare le ispezioni con l'età, spesso a partire da circa cinque anni. La data di fabbricazione è identificabile dal codice **DOT**. **Dieci anni non è un unico limite legale**: è una raccomandazione di tipo produttore. La casa produttrice e le condizioni reali prevalgono.",
          ],
          variant: "bullet",
        },
        {
          title: "Consumo irregolare",
          items: [
            "Se un bordo, il centro o aree alternate si consumano più delle altre, la causa può essere pressione errata, convergenza, sospensioni o equilibratura. È utile risolvere il problema prima di montare pneumatici nuovi, per evitare di consumarli prematuramente.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Sei segnali di sostituzione anticipata" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Indicatori di usura a livello del battistrada",
          items: [
            "Controlla la profondità e programma la sostituzione immediata.",
          ],
          variant: "bullet",
        },
        {
          title: "Bozzo o rigonfiamento laterale",
          items: [
            "Possibile danno strutturale interno e rischio di scoppio: **non guidare** con quello pneumatico.",
          ],
          variant: "bullet",
        },
        {
          title: "Crepe diffuse o profonde",
          items: [
            "Richiedono verifica e possono imporre il cambio anche se restano molti millimetri di battistrada.",
          ],
          variant: "bullet",
        },
        {
          title: "Vibrazioni persistenti ad alta velocità",
          items: [
            "Possono derivare da squilibrio, deformazione, danni interni o consumo irregolare.",
          ],
          variant: "bullet",
        },
        {
          title: "Aderenza ridotta con pioggia",
          items: [
            "Pneumatici usurati evacuano meno acqua e possono aumentare il rischio di aquaplaning.",
          ],
          variant: "bullet",
        },
        {
          title: "Forature o danni da urto",
          items: [
            "Un professionista deve decidere se la riparazione sia ammessa; i fianchi di norma non sono riparabili.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa rischi rimandando il cambio" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Minore tenuta sul bagnato, spazio di arresto maggiore e più rischio di aquaplaning.",
        "Possibile cedimento o scoppio di uno pneumatico danneggiato, in particolare ad alta velocità o con molto calore.",
        "Stabilità peggiore in curva e nelle manovre improvvise.",
        "Possibili sanzioni, problemi alla revisione o conseguenze assicurative se non rispetti le norme applicabili.",
      ],
    },
    { type: "heading", text: "Come registrare il cambio degli pneumatici" },
    { type: "paragraph", text: "Con CarCare Diary puoi documentare la sostituzione, le rotazioni, i controlli di pressione e gli interventi di convergenza. Conserva queste informazioni:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data di montaggio.",
        "Chilometraggio del veicolo.",
        "Marca, modello e misura degli pneumatici.",
        "Data DOT, se vuoi seguire anche l'età.",
        "Date di rotazione e controlli periodici di pressione.",
        "Equilibratura, convergenza e altri interventi abbinati.",
      ],
    },
    {
      type: "paragraph",
      text: "Uno storico di montaggi e rotazioni facilita la pianificazione dei controlli successivi e rende chiaro cosa è stato fatto sul veicolo.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando controllare la pressione degli pneumatici", href: "/it/blog/quando-controllare-pressione-pneumatici" },
        { label: "Quando fare la convergenza", href: "/it/blog/quando-fare-convergenza-auto" },
        { label: "Quando cambiare gli ammortizzatori", href: "/it/blog/quando-cambiare-ammortizzatori-auto" },
        { label: "Checklist manutenzione auto", href: "/it/blog/checklist-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-pneumatici-auto",
  cta: {
    kind: "replacement",
    headline: "Tieni traccia dei cambi pneumatici",
    endHeadline: "Pneumatici e manutenzione sotto controllo",
    image: "log",
    subtitle: "Salva montaggi, rotazioni, misure e controlli.",
    endSubtitle: "Registra ogni montaggio con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare gli pneumatici: usura e sicurezza | CarCare Diary",
    description: "Scopri quando sostituire le gomme per battistrada, età, danni o usura irregolare e come registrare i cambi nell'auto.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-tires" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-pneus-voiture" },
      { hreflang: "de", path: "/de/blog/wann-autoreifen-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-neumaticos-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-tires" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceTiresIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
