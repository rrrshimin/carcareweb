import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/fumo-bianco-scarico-auto";

const faqs = [
  {
    question: "Il fumo bianco dallo scarico indica sempre un guasto?",
    answer: "No. Vapore leggero che compare dopo l'avviamento a freddo e poi scompare è spesso normale. Se invece è denso e persistente a motore caldo, ha odore dolciastro o è accompagnato da perdita di refrigerante e surriscaldamento, serve una verifica.",
  },
  {
    question: "Che cosa provoca fumo bianco denso e continuo?",
    answer: "Una causa possibile è l'ingresso di liquido refrigerante nella camera di combustione. Può essere dovuto a una guarnizione della testata difettosa, alla testata crepata o più raramente a danni al monoblocco. Il solo aspetto del fumo non permette di confermare la diagnosi.",
  },
  {
    question: "Cos'è la guarnizione della testata e perché si guasta?",
    answer: "Sigilla l'unione tra testata e monoblocco e separa gas di combustione, refrigerante e olio. Il surriscaldamento, l'invecchiamento o difetti possono danneggiarla. Se cede, il refrigerante può entrare nei cilindri, i fluidi contaminarsi o i gas di combustione entrare nel circuito.",
  },
  {
    question: "Perché il fumo bianco a volte ha un odore dolciastro?",
    answer: "Quando il refrigerante viene bruciato, alcuni componenti dell'antigelo possono produrre un odore dolciastro. Se fumo bianco e odore compaiono insieme, una perdita interna è una possibilità da investigare, non una prova certa.",
  },
  {
    question: "Posso continuare a guidare se esce fumo bianco dallo scarico?",
    answer: "Se si tratta soltanto di vapore leggero a freddo che sparisce, generalmente sì. Se il fumo è spesso e persiste, il motore si surriscalda o il refrigerante cala, **fermati e chiedi assistenza**: continuare potrebbe danneggiare gravemente il motore.",
  },
  {
    question: "Come registro le riparazioni del circuito di raffreddamento?",
    answer: "Conserva cambi e rabbocchi, specifica del prodotto, episodi di temperatura alta e riparazioni con data e chilometri. Lo storico di CarCare Diary aiuta a ricostruire gli eventi utili a identificare una possibile perdita interna.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Fumo bianco dallo scarico",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché esce fumo bianco dallo scarico della mia auto?",
    lede: "Una nuvoletta di vapore bianco in una mattina fredda spesso è soltanto **condensa che evapora quando lo scarico si scalda**. Diverso è un fumo bianco denso che continua anche a motore caldo, ha un odore dolciastro o compare insieme a refrigerante che cala e temperatura elevata: potrebbe segnalare un guasto serio.",
  },
  shortAnswer: {
    label: "In breve",
    body: "**Vapore bianco leggero subito dopo l'avviamento a freddo:** di solito è normale. **Fumo bianco denso e persistente a motore caldo:** specialmente se l'odore è dolciastro o il liquido refrigerante diminuisce, può indicare ingresso del refrigerante nella camera di combustione e richiede una verifica urgente.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Attenzione",
      body: "Questa guida descrive possibili cause, **non una diagnosi**. Se il fumo è spesso e persistente, il motore si surriscalda o il refrigerante cala molto, **fermati in sicurezza e richiedi assistenza**. Non continuare la marcia prima di capire la causa. **Non aprire mai il tappo del sistema di raffreddamento quando è caldo.** CarCare Diary registra gli interventi, non diagnostica i guasti.",
    },
    { type: "heading", text: "Vapore normale o fumo preoccupante?" },
    { type: "subheading", text: "Di solito è condensa dell'avviamento a freddo" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Vapore bianco leggero e poco denso quando fa freddo.",
        "Scompare progressivamente con il riscaldamento dello scarico.",
        "Non ha un odore dolciastro marcato.",
        "Il livello del refrigerante resta stabile.",
        "Non compaiono segnali di surriscaldamento.",
      ],
    },
    { type: "subheading", text: "Segnali che il fumo bianco richiede una verifica" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Rimane spesso e abbondante quando il motore è caldo.",
        "Ha un odore dolciastro, simile a sciroppo.",
        "Il livello del refrigerante cala senza perdite esterne evidenti.",
        "Si accende un avviso della temperatura o il motore si surriscalda.",
        "Sono presenti residui anormalmente lattiginosi o schiumosi nell'olio, sebbene da soli non provino un guasto specifico.",
      ],
    },
    { type: "heading", text: "Quando smettere di guidare" },
    { type: "paragraph", text: "Non continuare a utilizzare normalmente l'auto e richiedi un'ispezione tempestiva se noti:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La spia temperatura è accesa o l'indicatore raggiunge la zona rossa.",
        "Il fumo bianco è denso e persiste anche a motore caldo.",
        "Il refrigerante cala in modo significativo.",
        "Ci sono segni di contaminazione dell'olio o funzionamento anomalo del motore.",
      ],
    },
    { type: "paragraph", text: "Guidare con una perdita interna, una guarnizione della testata guasta o surriscaldamento può provocare danni permanenti e costosi." },
    { type: "primaryCta" },
    { type: "heading", text: "Possibili cause del fumo bianco persistente" },
    { type: "subheading", text: "Guarnizione della testata danneggiata" },
    { type: "paragraph", text: "La guarnizione della testata sigilla il collegamento tra monoblocco e testata. Se non tiene, il refrigerante può entrare in un cilindro e generare fumo bianco spesso, a volte dolciastro. Il surriscaldamento è una causa frequente del danno; serve una diagnosi professionale." },
    { type: "subheading", text: "Testata crepata" },
    { type: "paragraph", text: "Una fessura può consentire l'ingresso di refrigerante nella camera di combustione. I sintomi possono somigliare a quelli di una guarnizione della testata guasta: solo una verifica permette di distinguerli." },
    { type: "subheading", text: "Perdita interna di refrigerante" },
    { type: "paragraph", text: "Se la vaschetta si svuota, non trovi macchie esterne e il fumo continua, è possibile una perdita interna da individuare." },
    { type: "subheading", text: "Motori diesel all'avviamento a freddo" },
    { type: "paragraph", text: "Alcuni diesel, soprattutto più vecchi, possono produrre temporaneamente fumo biancastro o grigiastro; candelette difettose possono accentuare il fenomeno. Se continua dopo il riscaldamento, va controllato." },
    { type: "heading", text: "Cosa controllare per prima cosa" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Osserva il livello del refrigerante nella vaschetta **solo con il motore completamente freddo**.",
        "Verifica se l'olio ha un aspetto insolito, molto lattiginoso o schiumoso.",
        "Cerca eventuali residui chiari sotto il tappo dell'olio: la condensa in quel punto **non è una prova diagnostica** di un guasto alla guarnizione della testata.",
        "Nota se il vapore scompare una volta riscaldato il veicolo oppure continua.",
        "Annota odore dolciastro, avvisi di temperatura e consumo anomalo di refrigerante.",
      ],
    },
    { type: "paragraph", text: "**Non aprire mai il tappo del sistema di raffreddamento quando è caldo.** Se noti segnali di pericolo, non eseguire ulteriori prove guidando." },
    { type: "heading", text: "Cosa può rivelare lo storico di manutenzione" },
    { type: "paragraph", text: "Prima di andare in officina, verifica:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Episodi precedenti in cui il motore si è surriscaldato.",
        "Quando è stato cambiato il refrigerante e quale specifica è stata utilizzata.",
        "Rabbocchi frequenti senza una perdita esterna identificata.",
        "Riparazioni precedenti di termostato, pompa dell'acqua, radiatore o manicotti.",
      ],
    },
    { type: "heading", text: "Come registrare lo storico del raffreddamento" },
    { type: "paragraph", text: "In CarCare Diary puoi annotare cambi e rabbocchi del refrigerante, episodi di surriscaldamento e riparazioni con data, chilometri e note. Se si sospetta un problema alla guarnizione della testata, sapere se il motore si era già scaldato troppo è particolarmente utile. L'app non diagnostica i guasti: serve solo a tenere lo storico delle riparazioni." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Perdita di refrigerante", href: "/it/blog/perdita-liquido-refrigerante-auto" },
        { label: "Perché il motore si surriscalda", href: "/it/blog/perche-motore-auto-si-surriscalda" },
        { label: "Quando cambiare il refrigerante", href: "/it/blog/quando-cambiare-liquido-refrigerante" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "fumo-bianco-scarico-auto",
  cta: {
    kind: "symptom",
    headline: "Tieni lo storico della manutenzione del raffreddamento",
    endHeadline: "Annota cambi di refrigerante e riparazioni",
    image: "log",
    subtitle: "Conserva sintomi, perdite e interventi sul raffreddamento.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Fumo bianco dallo scarico: cause e segnali | CarCare Diary",
    description: "La tua auto emette fumo bianco? Scopri quando è normale condensa e quando potrebbe indicare una perdita interna di refrigerante o un guasto alla testata.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-there-white-smoke-from-exhaust" },
      { hreflang: "fr", path: "/fr/blog/fumee-blanche-echappement-voiture" },
      { hreflang: "de", path: "/de/blog/weisser-rauch-auspuff-ursachen" },
      { hreflang: "es", path: "/es/blog/humo-blanco-escape-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-there-white-smoke-from-exhaust" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsThereWhiteSmokeFromExhaustIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
