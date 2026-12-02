import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/perche-auto-vibra-cause";

const faqs = [
  {
    question: "Perché l'auto vibra ad alta velocità ma non a bassa velocità?",
    answer: "Una vibrazione concentrata in una fascia di velocità spesso dipende da una ruota non equilibrata. Sono possibili anche pneumatici irregolari, cuscinetti usurati e problemi della trasmissione. Un'officina può ispezionare le gomme e verificare l'equilibratura.",
  },
  {
    question: "Perché l'auto trema quando freno?",
    answer: "Pulsazioni durante la frenata possono derivare da differenze di spessore o depositi sui dischi. Le pastiglie non esercitano attrito in modo uniforme e le oscillazioni si sentono nel pedale o nel volante. L'impianto frenante deve essere controllato.",
  },
  {
    question: "Perché l'auto vibra anche da ferma con il motore acceso?",
    answer: "Può dipendere da mancate accensioni dovute a candele, bobine o iniettori, da infiltrazioni d'aria, da un corpo farfallato sporco o da supporti del motore usurati. Se il minimo è molto irregolare o c'è una spia, serve diagnosi.",
  },
  {
    question: "Perché l'auto vibra durante l'accelerazione?",
    answer: "Semiassi, giunti omocinetici o altri organi della trasmissione possono vibrare soprattutto sotto carico. È importante escludere anche mancate accensioni o pneumatici danneggiati. Descrivere la condizione precisa aiuta il meccanico.",
  },
  {
    question: "Uno pneumatico può far vibrare tutta l'auto?",
    answer: "Sì. Una gomma non equilibrata, deformata, danneggiata internamente o consumata male può generare vibrazioni. Se c'è un rigonfiamento o un danno strutturale, la sola equilibratura non basta e potrebbe essere necessaria la sostituzione.",
  },
  {
    question: "Come registro le riparazioni legate alle vibrazioni?",
    answer: "In CarCare Diary salva tipo di intervento, data, chilometri e descrizione del sintomo. Specifica se sono state equilibrate le ruote, sostituiti dischi, riparati supporti o verificata la trasmissione e se la vibrazione è scomparsa.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Vibrazioni dell'auto",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché la mia auto vibra o trema?",
    lede: "L'indizio più utile è **quando compare la vibrazione**. Ad alta velocità può dipendere da ruote e pneumatici; in frenata dai dischi o dalle pinze; al minimo dal motore e dai supporti; in accelerazione da semiassi, giunti o irregolarità della combustione. Si va da uno squilibrio relativamente semplice a un difetto che compromette la sicurezza.",
  },
  shortAnswer: {
    label: "In breve",
    body: "**Ad alta velocità:** equilibratura, pneumatici, cuscinetti. **In frenata:** dischi e pinze. **Al minimo:** mancate accensioni, supporti motore, aspirazione. **In accelerazione:** semiassi, giunti omocinetici, accensione, trasmissione. Il momento in cui compare il sintomo orienta il controllo ma non identifica da solo il guasto.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se la vibrazione è improvvisa o intensa, altera **sterzo o freni** oppure segue un urto, **fermati in sicurezza e fai controllare l'auto**. Questa guida descrive cause possibili, non una diagnosi.",
    },
    { type: "heading", text: "Fermati e chiedi assistenza se" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La macchina inizia a scuotersi violentemente o perde stabilità.",
        "Le vibrazioni sono forti in frenata e si associano a deviazione o efficacia frenante ridotta.",
        "Il problema inizia dopo una buca o un urto che può aver danneggiato una ruota.",
        "Si sentono forti rumori metallici o compaiono spie critiche e comportamento anomalo.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Possibili cause a seconda di quando vibra" },
    { type: "subheading", text: "Vibra ad alta velocità" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Ruote non equilibrate:** una distribuzione non uniforme della massa può creare oscillazioni più intense aumentando la velocità, spesso percepite in una fascia precisa. L'equilibratura permette di verificarlo.",
        "**Pneumatico deformato o danneggiato internamente:** deformazioni, danni e differenze di rigidità possono generare vibrazioni anche quando il battistrada appare normale.",
        "**Cuscinetto ruota usurato:** può produrre un ronzio e vibrazioni che cambiano con velocità e carico laterale. Richiede un'ispezione.",
        "**Albero di trasmissione o giunti usurati:** su alcuni veicoli un albero deformato o un giunto danneggiato vibra in intervalli di velocità particolari.",
      ],
    },
    { type: "subheading", text: "Vibra quando freni" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Differenze di spessore o depositi sui dischi:** il contatto non uniforme con le pastiglie produce pulsazioni del pedale e talvolta del volante. Si parla spesso di «dischi storti», ma la causa può essere una variazione di spessore o attrito.",
        "**Pinza che non rilascia bene:** può provocare frenata non uniforme, calore e vibrazione, a volte anche odore di bruciato da una ruota.",
      ],
    },
    { type: "subheading", text: "Vibra al minimo" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Mancate accensioni:** candele, bobine o iniettori difettosi possono far lavorare male un cilindro, causando minimo instabile e scuotimenti.",
        "**Supporti del motore deteriorati:** normalmente isolano la carrozzeria dalle oscillazioni; con l'usura possono trasmetterle maggiormente.",
        "**Perdita di depressione o problema di aspirazione:** aria non misurata può alterare la miscela e rendere irregolare il minimo.",
      ],
    },
    { type: "subheading", text: "Vibra quando acceleri" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Giunto omocinetico o semiasse in cattive condizioni:** alcune vibrazioni aumentano sotto carico e cambiano durante le curve.",
        "**Problemi di combustione:** candele, bobine o alimentazione possono causare strattoni e vibrazioni.",
        "**Ruote, supporti o trasmissione:** anche gomme danneggiate, supporti motore o un albero di trasmissione usurato possono contribuire.",
      ],
    },
    { type: "heading", text: "Come può aiutare lo storico di manutenzione" },
    { type: "paragraph", text: "Controlla se il problema è iniziato dopo il montaggio di gomme, un'equilibratura, la sostituzione dei dischi, una riparazione delle sospensioni o un intervento a motore e trasmissione. Le date e i chilometri aiutano a collegare l'insorgenza a un lavoro specifico." },
    { type: "heading", text: "Come documentare vibrazioni e riparazioni" },
    { type: "paragraph", text: "Annota **a quale velocità, in frenata, accelerazione, al minimo, con il motore freddo o caldo** si presenta la vibrazione. Registra la riparazione svolta e se il problema è scomparso. CarCare Diary permette di conservare queste osservazioni nelle voci di manutenzione." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Perché vibra il volante", href: "/it/blog/perche-volante-auto-vibra" },
        { label: "Quando cambiare i dischi freno", href: "/it/blog/quando-cambiare-dischi-freno" },
        { label: "Usura irregolare degli pneumatici", href: "/it/blog/usura-irregolare-pneumatici-cause" },
        { label: "Quando cambiare gli ammortizzatori", href: "/it/blog/quando-cambiare-ammortizzatori-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "perche-auto-vibra-cause",
  cta: {
    kind: "symptom",
    headline: "Annota sintomi e riparazioni della tua auto",
    endHeadline: "Conserva lo storico di ruote, freni e motore",
    image: "log",
    subtitle: "Conserva vibrazioni, interventi e chilometraggio.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Perché l'auto vibra quando guidi o freni | CarCare Diary",
    description: "Scopri le possibili cause delle vibrazioni dell'auto ad alta velocità, in frenata, al minimo e durante l'accelerazione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-shaking" },
      { hreflang: "fr", path: "/fr/blog/voiture-vibre-tremble-causes" },
      { hreflang: "de", path: "/de/blog/auto-vibriert-ursachen" },
      { hreflang: "es", path: "/es/blog/coche-vibra-causas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-shaking" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsMyCarShakingIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
