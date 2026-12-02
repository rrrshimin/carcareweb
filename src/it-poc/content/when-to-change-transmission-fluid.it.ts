import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-olio-cambio";

const faqs = [
  {
    question: "Ogni quanto va cambiato l'olio del cambio?",
    answer: "Dipende dalla trasmissione e dal modello. Per molti cambi manuali si incontrano intervalli di **48.000-97.000 km (30.000-60.000 miglia)**. Nei cambi automatici alcuni costruttori adottano intervalli simili, altri molto più lunghi oppure indicano un fluido «a vita». I cambi CVT e a doppia frizione hanno esigenze specifiche. Segui il manuale: un valore generico non è sufficiente.",
  },
  {
    question: "Che cosa significa olio del cambio «a vita»?",
    answer: "Alcuni costruttori descrivono determinati fluidi come «lifetime», cioè senza un cambio programmato. Diversi specialisti indipendenti contestano questa definizione, ritenendo che possa riferirsi alla vita utile prevista dal costruttore o al periodo di garanzia, non necessariamente alla vita reale dell'auto. Le condizioni gravose possono accelerare il deterioramento. La scelta di effettuare un servizio fuori programma va discussa con un professionista competente. **Non è una garanzia universalmente valida.**",
  },
  {
    question: "Quali sono i segnali di un olio del cambio da controllare?",
    answer: "Ritardi nell'innesto di D o R, cambiate brusche, slittamenti momentanei, fischi o ronzii, odore di bruciato e fluido molto scuro possono indicare un problema. Gli stessi sintomi possono avere cause meccaniche o elettroniche diverse; richiedono quindi una diagnosi, non una sostituzione automatica dell'olio.",
  },
  {
    question: "Posso controllare da solo l'olio del cambio?",
    answer: "Su alcune auto automatiche meno recenti è presente un'astina per controllare livello e colore. Molte trasmissioni moderne sono invece sigillate e richiedono un'officina con attrezzatura adeguata. Nei cambi manuali il livello si verifica generalmente tramite un tappo di riempimento sulla scatola. Consulta la procedura specifica del tuo veicolo.",
  },
  {
    question: "Lo stile di guida influisce sulla durata dell'olio del cambio?",
    answer: "Sì. Traino, carichi pesanti, salite frequenti, traffico urbano a singhiozzo, guida sportiva e caldo intenso aumentano la sollecitazione termica. Il calore accelera il deterioramento del fluido, perciò l'uso gravoso può prevedere intervalli inferiori rispetto all'uso normale.",
  },
  {
    question: "Come posso registrare i cambi dell'olio della trasmissione?",
    answer: "Per ogni intervento salva data, chilometri, tipo e specifica del fluido e note dell'officina. La specifica è importante perché ogni cambio può richiedere una formulazione particolare e quella sbagliata può danneggiarlo. CarCare Diary ti permette di registrare l'intervento e impostare un promemoria basato su tempo o chilometraggio.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare l'olio del cambio",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare l'olio del cambio?",
    lede: "La frequenza della sostituzione varia molto tra cambio **manuale, automatico, CVT e doppia frizione (DCT/DSG)**. Conta anche come usi l'auto: traino, traffico intenso, percorsi montani e temperature elevate possono richiedere manutenzione più frequente. Alcuni costruttori indicano intervalli lunghi, altri intervalli più brevi. Il punto di partenza resta il **manuale del veicolo**; se il cambio mostra anomalie, serve un controllo di un meccanico qualificato.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Per molti cambi manuali si incontrano indicazioni nell'ordine di **48.000-97.000 km** (circa **30.000-60.000 miglia**). Nei cambi automatici le scadenze variano molto e possono essere sensibilmente più lunghe o definite «a vita». CVT e doppia frizione hanno specifiche proprie. **Non esiste un unico intervallo applicabile a tutte le trasmissioni.**",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Attenzione",
      body: "Se il cambio **slitta**, perde momentaneamente la **trazione**, si **innesta** con difficoltà o emette rumori anomali, evita di affidarti a un semplice cambio d'olio come soluzione. Fai valutare tempestivamente il problema, soprattutto se compromette il controllo del veicolo.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Intervalli di manutenzione in base al tipo di cambio" },
    { type: "paragraph", text: "Il tipo di trasmissione determina quale fluido serve e con quale frequenza va controllato. **Non esiste un unico intervallo valido per ogni auto.**" },
    { type: "subheading", text: "Cambio manuale" },
    {
      type: "paragraph",
      text: "**Spesso circa 48.000-97.000 km (30.000-60.000 miglia).** Utilizza un olio per ingranaggi specifico, diverso dal fluido ATF previsto per molti cambi automatici. Le scadenze dipendono dal costruttore e dalla formulazione. Pista e traino possono richiedere intervalli più brevi.",
    },
    { type: "subheading", text: "Cambio automatico tradizionale (ATF)" },
    {
      type: "paragraph",
      text: "**Intervallo molto variabile: controlla il manuale.** Alcuni costruttori indicano circa 48.000-97.000 km anche nell'uso normale, altri scadenze più lunghe o un fluido definito «a vita». L'etichetta «a vita» **non è una garanzia assoluta**: l'uso gravoso può abbreviare la durata reale del fluido. Traffico urbano con frequenti fermate e ripartenze e traino possono rientrare nell'uso gravoso, con intervalli differenti.",
    },
    { type: "subheading", text: "Cambio CVT (variazione continua)" },
    {
      type: "paragraph",
      text: "**In alcuni programmi circa 48.000-97.000 km**, ma il valore cambia in base al modello. Il fluido CVT ha una formulazione dedicata: **non è automaticamente intercambiabile con un ATF comune**. Usare un fluido sbagliato può danneggiare la trasmissione.",
    },
    { type: "subheading", text: "Cambio a doppia frizione (DCT/DSG)" },
    {
      type: "paragraph",
      text: "**Segui il programma del costruttore.** Alcuni cambi hanno frizioni in bagno d'olio e richiedono interventi periodici; altri hanno frizioni a secco e procedure differenti. Anche il fluido e i componenti da sostituire variano secondo la trasmissione.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Importante",
      body: "L'ATF, il fluido CVT e quello per cambi DCT/DSG **non sono intercambiabili**. Utilizza solo la specifica prescritta dal costruttore per la tua trasmissione.",
    },
    { type: "heading", text: "Segnali che l'olio del cambio o la trasmissione richiedono attenzione" },
    { type: "paragraph", text: "I sintomi possono dipendere da olio deteriorato o insufficiente, ma anche da un difetto meccanico o idraulico. Non aspettare la scadenza del tagliando se compaiono:" },
    { type: "subheading", text: "Ritardo nell'innesto di marcia avanti o retromarcia" },
    {
      type: "paragraph",
      text: "Se, dopo aver selezionato D o R, il cambio impiega uno o più secondi prima di trasmettere movimento, può esserci un problema di pressione, di livello del fluido o di funzionamento interno.",
    },
    { type: "subheading", text: "Cambiate brusche, a strappi o irregolari" },
    {
      type: "paragraph",
      text: "Un fluido adeguato contribuisce a mantenere pressione idraulica e lubrificazione corrette. Se si deteriora, le cambiate possono diventare più brusche, soprattutto sotto carico.",
    },
    { type: "subheading", text: "Slittamento o perdita momentanea della trasmissione di potenza" },
    {
      type: "paragraph",
      text: "Se sembra che la marcia si disinnesti durante la guida o il cambio cerchi continuamente il rapporto corretto, fai controllare il veicolo senza rimandare.",
    },
    { type: "subheading", text: "Fischi, ronzii o rumori metallici" },
    {
      type: "paragraph",
      text: "Rumori insoliti provenienti dalla trasmissione, in particolare sotto carico o in cambiata, possono dipendere dal fluido oppure dall'usura di componenti interni.",
    },
    { type: "subheading", text: "Odore di bruciato" },
    {
      type: "paragraph",
      text: "Un odore di bruciato proveniente dalla zona del cambio può segnalare olio surriscaldato o fortemente degradato e richiede un controllo della temperatura e del sistema.",
    },
    { type: "subheading", text: "Fluido molto scuro o con odore di bruciato" },
    {
      type: "paragraph",
      text: "Molti ATF nuovi sono rossi o rosati, ma **il colore originale dipende dalla formulazione**. Un fluido opaco, molto scuro o che odora di bruciato può indicare deterioramento. Verifica sempre le specifiche del tuo cambio.",
    },
    { type: "heading", text: "Cosa succede se ritardi troppo la sostituzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il fluido degradato perde parte delle capacità lubrificanti e di trasferimento del calore, favorendo l'usura interna.",
        "Pacchetti frizione e altri elementi possono deteriorarsi più rapidamente senza lubrificazione adeguata.",
        "Depositi e lacche possono accumularsi su corpo valvole e componenti del cambio.",
        "Il surriscaldamento può diventare più probabile nell'uso gravoso.",
        "Nei casi peggiori si può arrivare a un guasto meccanico che richiede revisione o sostituzione della trasmissione, tra gli interventi più costosi su un'auto.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Attenzione",
      body: "Sostituire il fluido **non ripara da solo** un guasto meccanico già presente. Se ci sono slittamenti evidenti, cambiate molto dure o perdita di trazione, serve una diagnosi professionale.",
    },
    { type: "heading", text: "Come registrare il cambio dell'olio della trasmissione" },
    { type: "paragraph", text: "Annota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data dell'intervento.",
        "Chilometraggio al momento del tagliando.",
        "Tipo e specifica esatta del fluido utilizzato: deve corrispondere alle prescrizioni del costruttore.",
        "Tipo di trasmissione interessata, quando utile.",
        "Osservazioni sullo stato dell'olio e note dell'officina.",
      ],
    },
    {
      type: "paragraph",
      text: "Con CarCare Diary puoi conservare queste informazioni in un registro di manutenzione e impostare un promemoria a data o chilometraggio. Specificare il fluido usato aiuta a evitare errori nel tagliando successivo.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare il liquido dei freni", href: "/it/blog/quando-cambiare-liquido-freni" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "App per lo storico manutenzione", href: "/it/app-storico-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-olio-cambio",
  cta: {
    kind: "interval",
    headline: "Registra i cambi dell'olio del cambio",
    endHeadline: "Tutta la manutenzione della trasmissione, in un unico posto",
    image: "log",
    subtitle: "Conserva date, chilometri e specifiche del fluido.",
    endSubtitle: "Registra gli interventi, tieni aggiornati i chilometri e conserva lo storico dell'auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare l'olio del cambio: guida | CarCare Diary",
    description:
      "Scopri quando sostituire l'olio del cambio manuale, automatico, CVT o DSG, quali sintomi controllare e come registrare il tagliando.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-transmission-fluid" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-huile-boite-vitesses" },
      { hreflang: "de", path: "/de/blog/wann-getriebeoel-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-aceite-transmision" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-transmission-fluid" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToChangeTransmissionFluidIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};