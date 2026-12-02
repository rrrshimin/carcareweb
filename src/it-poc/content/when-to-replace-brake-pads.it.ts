import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-pastiglie-freni";

const faqs = [
  {
    question: "Quanto durano le pastiglie dei freni?",
    answer: "La durata varia molto. Una fascia spesso citata è 40.000-80.000 km (25.000-50.000 miglia), ma guida aggressiva, traffico, veicoli pesanti e strade di montagna possono ridurla sensibilmente. È più affidabile controllarne periodicamente lo spessore che affidarsi a una distanza standard.",
  },
  {
    question: "Come capisco che le pastiglie sono consumate?",
    answer: "I principali segnali sono fischi acuti in frenata, rumori metallici di sfregamento, vibrazioni del pedale, spazio d'arresto maggiore e spie sul cruscotto. Ognuno merita un controllo tempestivo.",
  },
  {
    question: "Le pastiglie anteriori si consumano prima delle posteriori?",
    answer: "Di solito sì. Durante la decelerazione il trasferimento del carico fa lavorare maggiormente i freni anteriori, che tendono quindi a richiedere sostituzioni più frequenti.",
  },
  {
    question: "Posso controllare da solo lo stato delle pastiglie?",
    answer: "Su molte auto è possibile osservare lo spessore attraverso i raggi del cerchio, senza smontare la ruota. Per una misura accurata serve però un controllo professionale. Spesso la sostituzione è indicata quando il materiale residuo scende intorno a 2-3 mm, secondo le specifiche del costruttore.",
  },
  {
    question: "Devo sostituire le pastiglie su entrambi i lati?",
    answer: "Sì. Le pastiglie si sostituiscono a coppie sullo stesso asse, entrambe anteriori o entrambe posteriori. Cambiarne una sola può creare differenze nella forza frenante e far deviare il veicolo.",
  },
  {
    question: "Come tengo traccia dell'ultima sostituzione delle pastiglie?",
    answer: "Annota data, chilometraggio, asse, marca e note sul lavoro svolto. In CarCare Diary puoi conservare questi dati e impostare promemoria basati sulla data o sui chilometri per la prossima verifica.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare le pastiglie dei freni",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare le pastiglie dei freni?",
    lede: "La durata delle pastiglie varia più di quasi ogni altro intervallo di manutenzione: può essere inferiore a 30.000 km su un'auto pesante usata in città o superare i 70.000 km con guida leggera in autostrada. Contano stile di guida, materiale, peso e condizioni della strada. Il controllo dello spessore è più affidabile dei soli chilometri; conoscere i segnali di usura evita che il problema diventi un rischio per la sicurezza.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Molte indicazioni generali citano una durata di circa **40.000-80.000 km** (25.000-50.000 miglia), ma la variabilità è notevole. Le pastiglie anteriori tendono a consumarsi prima di quelle posteriori. Fai ispezionare i freni a ogni rotazione degli pneumatici o almeno una volta l'anno: non basarti soltanto sul contachilometri.",
    footnote: "I dati sono orientativi. Segui le prescrizioni del costruttore e i controlli effettivi dell'impianto.",
  },
  blocks: [
    { type: "callout", tone: "danger", title: "Sicurezza", body: "Se senti **sfregamento metallico**, noti un **aumento dello spazio di frenata** o una risposta anomala del pedale, evita di continuare a guidare e fai verificare subito l'impianto frenante." },
    { type: "primaryCta" },
    { type: "heading", text: "Quanto durano normalmente le pastiglie?" },
    { type: "paragraph", text: "La durata dipende da variabili importanti. Le stesse pastiglie, montate sulla stessa auto, possono usurarsi a velocità diverse secondo il percorso e l'utilizzo." },
    { type: "subheading", text: "Autostrada e frenate leggere" },
    { type: "paragraph", text: "**Stima:** verso la parte alta dell'intervallo." },
    { type: "paragraph", text: "Le frenate graduali sollecitano meno le pastiglie; chi frena raramente in modo brusco può ottenere una durata maggiore." },
    { type: "subheading", text: "Città con fermate frequenti" },
    { type: "paragraph", text: "**Stima:** verso la parte bassa dell'intervallo." },
    { type: "paragraph", text: "Partenze e arresti continui significano frenate più frequenti e maggiore usura in ambienti urbani." },
    { type: "subheading", text: "Percorsi montani o collinari" },
    { type: "paragraph", text: "**Stima:** anche molto meno della media." },
    { type: "paragraph", text: "Il freno motore aiuta, ma nelle discese ripide l'impianto può essere sollecitato a lungo. Conviene controllarlo più spesso." },
    { type: "subheading", text: "Traino e carichi pesanti" },
    { type: "paragraph", text: "**Stima:** inferiore alla media." },
    { type: "paragraph", text: "Una massa maggiore richiede più energia per rallentare. Il traino frequente accelera l'usura di pastiglie e dischi." },
    { type: "paragraph", text: "Per questa variabilità molti costruttori raccomandano un'ispezione durante la rotazione degli pneumatici o a intervalli regolari, anziché una cifra fissa di chilometri." },
    { type: "heading", text: "Segnali di pastiglie da sostituire" },
    { type: "subheading", text: "Fischio o cigolio in frenata" },
    { type: "paragraph", text: "Molte pastiglie hanno una linguetta metallica che produce un suono acuto quando il materiale d'attrito si assottiglia. È un avviso progettato per farti intervenire: non ignorarlo." },
    { type: "subheading", text: "Rumore di sfregamento metallico" },
    { type: "paragraph", text: "Può significare che il materiale d'attrito è terminato e il supporto metallico tocca il disco. Il danno al disco può peggiorare rapidamente: serve un intervento immediato." },
    { type: "subheading", text: "Vibrazione o pulsazione del pedale" },
    { type: "paragraph", text: "Può dipendere da usura irregolare o deformazione del disco per il calore. Anche se la pastiglia conserva spessore, è necessario controllare l'impianto." },
    { type: "subheading", text: "Spazio di frenata più lungo" },
    { type: "paragraph", text: "Se l'auto impiega sensibilmente più tempo per fermarsi, è un problema di sicurezza che richiede un controllo urgente." },
    { type: "subheading", text: "Spia dei freni accesa" },
    { type: "paragraph", text: "Alcune auto dispongono di sensori di usura. Consulta il libretto per conoscere il significato preciso della spia sul tuo modello." },
    { type: "heading", text: "Cosa succede se ignori l'usura delle pastiglie" },
    { type: "paragraph", text: "I freni sono un sistema essenziale per la sicurezza. Rimandare un intervento dopo i primi segnali può portare a:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Danni ai dischi:** il contatto metallo su metallo incide la superficie e rende necessaria anche la sostituzione dei dischi.",
        "**Danni alle pinze:** il contatto prolungato può danneggiare la pinza e aumentare la spesa.",
        "**Frenata meno efficace:** lo spazio d'arresto può allungarsi nelle emergenze.",
        "**Fading:** pastiglie degradate possono perdere efficacia quando sono calde.",
        "**Frenata asimmetrica:** l'usura diversa tra i lati può far tirare l'auto da una parte.",
      ],
    },
    { type: "paragraph", text: "Sostituire le pastiglie in tempo costa molto meno che riparare anche dischi e pinze." },
    { type: "heading", text: "Freni anteriori e posteriori" },
    { type: "paragraph", text: "Nella maggior parte delle auto, durante la frenata il carico si trasferisce verso l'avantreno. Di conseguenza:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Le pastiglie anteriori spesso si consumano circa il 30-50% più rapidamente di quelle posteriori.",
        "Gli interventi all'avantreno possono quindi essere più frequenti.",
        "Su alcuni veicoli le pastiglie posteriori durano molto più a lungo.",
        "**Sostituisci sempre le pastiglie in coppia sullo stesso asse**, a destra e a sinistra.",
      ],
    },
    { type: "heading", text: "Come registrare il cambio delle pastiglie" },
    { type: "paragraph", text: "Per ogni intervento conserva dati utili al prossimo controllo e a chi lavorerà sull'auto:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data e chilometraggio della sostituzione.",
        "Asse interessato: anteriore, posteriore oppure entrambi.",
        "Marca o tipo delle pastiglie, se disponibile.",
        "Note sullo stato dei dischi al momento del lavoro.",
      ],
    },
    { type: "paragraph", text: "Con CarCare Diary puoi registrare gli interventi nella categoria freni con data, chilometri e note e aggiungere un promemoria per la prossima ispezione." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "App per lo storico manutenzione", href: "/it/app-storico-manutenzione-auto" },
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando invertire gli pneumatici", href: "/it/blog/ogni-quanti-chilometri-invertire-pneumatici" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-pastiglie-freni",
  cta: {
    kind: "replacement",
    headline: "Registra ogni cambio delle pastiglie",
    endHeadline: "Tieni insieme tutti gli interventi sui freni",
    image: "log",
    subtitle: "Salva ricambi, data, chilometri e note di ogni intervento per avere sempre lo storico sul telefono.",
    endSubtitle: "Registra i lavori, aggiorna i chilometri e conserva lo storico della tua auto.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare le pastiglie dei freni: segnali e km | CarCare Diary",
    description: "Scopri quanto durano le pastiglie dei freni, come riconoscere fischi e usura e perché è importante controllarle senza basarsi solo sui chilometri.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-brake-pads" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-plaquettes-frein" },
      { hreflang: "de", path: "/de/blog/wann-bremsbelaege-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-pastillas-freno" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-brake-pads" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceBrakePadsIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
