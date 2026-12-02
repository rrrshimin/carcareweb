import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/batteria-auto-si-scarica-continuamente";

const faqs = [
  {
    question: "Come capisco se è guasta la batteria o l'alternatore?",
    answer:
      "Se l'auto parte dopo una ricarica o con i cavi ma torna a scaricarsi in breve tempo mentre la usi, l'alternatore potrebbe non ricaricare. Se dopo diversi viaggi mantiene la carica, potrebbe essere stato un episodio isolato. Questi indizi non bastano per una diagnosi: un'officina può provare entrambi i componenti con strumenti adatti.",
  },
  {
    question: "Che cos'è un assorbimento parassita della batteria?",
    answer:
      "È la corrente prelevata dalla batteria quando l'auto è spenta e dovrebbe essere in riposo. Un piccolo assorbimento è normale. In diversi veicoli valori inferiori a circa **50 mA** sono usati come riferimento indicativo, ma i limiti e i tempi necessari alle centraline per entrare in standby variano molto. Un assorbimento eccessivo può indicare un modulo, relè o accessorio che resta attivo; la ricerca del guasto richiede misure appropriate.",
  },
  {
    question: "I tragitti brevi possono scaricare la batteria?",
    answer:
      "Sì. Ogni avviamento assorbe molta energia e l'alternatore ha bisogno di tempo per ripristinarla. Se guidi quasi solo per pochi minuti, la carica può diminuire gradualmente per settimane. Per i veicoli usati raramente o su percorsi molto brevi può essere utile un mantenitore di carica compatibile, seguendo le istruzioni previste.",
  },
  {
    question: "Quanti anni dura normalmente una batteria auto?",
    answer:
      "Spesso **3-5 anni**, ma la durata cambia in base a temperatura, qualità, accessori, frequenza d'uso e scariche profonde. Non è una garanzia: conoscere la data effettiva di installazione è più utile di una stima basata solo sul chilometraggio.",
  },
  {
    question: "Se si rompe l'alternatore, si accende sempre la spia della batteria?",
    answer:
      "No. Un alternatore che produce ancora corrente, ma non abbastanza, potrebbe non far accendere subito la spia. La batteria può quindi scaricarsi progressivamente senza segnali evidenti. Se le scariche si ripetono, fai controllare il sistema anche in assenza di avvisi.",
  },
  {
    question: "Come conservo lo storico della batteria e del sistema di ricarica?",
    answer:
      "Registra ogni sostituzione con data, chilometri, marca e caratteristiche, aggiungendo avviamenti con i cavi, test elettrici e riparazioni dell'alternatore. CarCare Diary ti permette di conservare questi dettagli nella cronologia del veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Batteria auto che si scarica",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché la batteria dell'auto continua a scaricarsi?",
    lede: "Se la batteria si scarica una sola volta, potrebbe semplicemente essere vecchia o aver perso energia perché hai lasciato acceso un accessorio. Se però **si scarica di nuovo dopo una ricarica o un avviamento con i cavi**, la causa può essere altrove: un guasto al sistema di ricarica, un assorbimento elettrico a motore spento o tragitti troppo brevi per recuperare l'energia usata all'avviamento. Controllare queste possibilità evita di sostituire più volte una batteria che potrebbe non essere il vero problema.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Le cause frequenti sono **batteria invecchiata, morsetti ossidati, alternatore difettoso, assorbimento parassita, molti tragitti brevi e temperature estreme**. Se la batteria si scarica nuovamente dopo una ricarica completa, occorre verificare sia la ricarica con motore acceso sia gli assorbimenti quando l'auto è ferma.",
  },
  blocks: [
    {
      type: "callout",
      tone: "warning",
      title: "Importante",
      body: "Sono ipotesi, non una diagnosi. Per verificare batteria, alternatore e assorbimenti servono spesso una prova sotto carico e misurazioni elettriche con strumenti adeguati. I sistemi elettrici moderni e le batterie di trazione ad alta tensione richiedono personale qualificato.",
    },
    { type: "heading", text: "Cause frequenti di scarica ripetuta" },
    { type: "subheading", text: "Batteria vecchia o deteriorata" },
    {
      type: "paragraph",
      text: "Molte batterie di avviamento durano all'incirca **3-5 anni**, ma clima e utilizzo possono modificare la durata. Non è una garanzia. Con il tempo perdono capacità e possono mostrare una tensione apparentemente normale a riposo, senza essere in grado di fornire la corrente necessaria all'avviamento. Una **prova di carico**, oltre alla sola lettura della tensione, aiuta a valutarne lo stato.",
    },
    { type: "subheading", text: "Morsetti allentati, sporchi o ossidati" },
    {
      type: "paragraph",
      text: "Un cattivo collegamento limita il passaggio di corrente al motorino d'avviamento e può impedire una ricarica corretta da parte dell'alternatore. Anche una batteria sana può sembrare guasta se i morsetti hanno molta corrosione o i cavi sono allentati. Fai verificare connessioni e terminali se non sai intervenire in sicurezza.",
    },
    { type: "subheading", text: "Alternatore che non ricarica correttamente" },
    {
      type: "paragraph",
      text: "Con il motore in funzione l'alternatore alimenta gli impianti e reintegra l'energia della batteria. Se la carica è insufficiente, la batteria può scaricarsi progressivamente. Spia batteria accesa, fari che si abbassano di intensità al minimo o dispositivi elettrici instabili sono possibili indizi. Se il problema si ripete dopo aver guidato, verifica il circuito di ricarica.",
    },
    { type: "subheading", text: "Assorbimento elettrico parassita" },
    {
      type: "paragraph",
      text: "Anche ad auto spenta, alcuni dispositivi come orologio e allarme possono consumare poca corrente. Un relè bloccato, una centralina che non entra in standby o un accessorio installato male, però, possono scaricare anche una batteria efficiente durante la notte. Per individuare il circuito responsabile servono misurazioni e un controllo sistematico.",
    },
    { type: "subheading", text: "Tragitti troppo brevi" },
    {
      type: "paragraph",
      text: "L'avviamento richiede molta energia. Se usi l'auto quasi sempre per percorsi inferiori a **10-15 minuti**, l'alternatore potrebbe non avere il tempo di ricaricarla completamente, soprattutto col freddo o con molti accessori in funzione. Con il tempo la carica diminuisce. Percorsi più lunghi occasionali o un mantenitore idoneo possono aiutare secondo le indicazioni del costruttore.",
    },
    { type: "subheading", text: "Temperature estreme" },
    {
      type: "paragraph",
      text: "Il freddo riduce la capacità disponibile e può impedire l'avviamento di una batteria già indebolita. Il caldo, invece, ne accelera l'invecchiamento. Per questo problemi latenti diventano spesso evidenti nei primi giorni freddi.",
    },
    { type: "subheading", text: "Luci o accessori lasciati accesi" },
    {
      type: "paragraph",
      text: "Le luci del bagagliaio, del vano portaoggetti o dell'abitacolo possono consumare la carica in una notte. Alcune auto le disattivano automaticamente, altre no. Controlla anche dashcam e accessori aftermarket che potrebbero restare alimentati a quadro spento.",
    },
    { type: "heading", text: "Cosa controllare per prima cosa" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Età della batteria:** oltre i 3-4 anni conviene valutarne lo stato con una prova appropriata.",
        "**Morsetti:** verifica visivamente eventuali tracce di ossido, danni o collegamenti allentati.",
        "**Luci e accessori:** controlla che non rimangano accesi quando parcheggi.",
        "**Quando compare il problema:** solo dopo alcuni giorni di sosta o anche dopo aver guidato?",
        "**Dopo una carica completa:** se si scarica nuovamente, serve una verifica professionale del sistema di ricarica e degli assorbimenti.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Come lo storico dell'auto può aiutare" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data dell'ultima sostituzione della batteria, marca e specifiche.",
        "Episodi precedenti di avviamento con i cavi, con frequenza e circostanze.",
        "Test e riparazioni dell'alternatore e del sistema di ricarica.",
        "Lavori elettrici recenti e accessori montati dopo l'acquisto dell'auto.",
      ],
    },
    { type: "heading", text: "Come registrare i guasti a batteria e alternatore" },
    {
      type: "paragraph",
      text: "In CarCare Diary puoi salvare la sostituzione della batteria con data, chilometraggio e modello montato, insieme alle prove di carica, agli interventi sull'alternatore e agli episodi di batteria scarica. Sapere con precisione quanti anni ha la batteria è utile quando il problema si ripresenta.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare la batteria dell'auto", href: "/it/blog/quando-cambiare-batteria-auto" },
        { label: "Perché l'auto non parte", href: "/it/blog/perche-la-macchina-non-parte" },
        { label: "Manutenzione per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "App per la manutenzione dell'auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "batteria-auto-si-scarica-continuamente",
  cta: {
    kind: "symptom",
    headline: "Registra le sostituzioni della batteria e le riparazioni elettriche",
    endHeadline: "Uno storico chiaro dei problemi di batteria ricorrenti",
    image: "log",
    subtitle: "Date, chilometri, prove di carica e interventi sempre consultabili.",
    endSubtitle: "Consulta lo storico elettrico di ogni veicolo in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Batteria auto che si scarica: cause e controlli | CarCare Diary",
    description:
      "Scopri perché la batteria dell'auto si scarica ripetutamente: alternatore, assorbimenti anomali, tragitti brevi e come registrare le riparazioni.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-battery-keep-dying" },
      { hreflang: "fr", path: "/fr/blog/batterie-voiture-se-decharge-souvent" },
      { hreflang: "de", path: "/de/blog/autobatterie-immer-wieder-leer" },
      { hreflang: "es", path: "/es/blog/bateria-coche-se-descarga-constantemente" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-battery-keep-dying" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyDoesMyCarBatteryKeepDyingIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
