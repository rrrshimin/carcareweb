import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/perdita-liquido-refrigerante-auto";

const faqs = [
  {
    question: "Di che colore è il liquido refrigerante e come riconosco una perdita?",
    answer: "Può essere verde, rosa, arancione, blu, giallo o viola: il colore non identifica con certezza la formula. Molti refrigeranti hanno un odore dolciastro. Una chiazza colorata sotto il vano motore è un indizio; le gocce di acqua limpida prodotte dal climatizzatore possono essere invece normali.",
  },
  {
    question: "Posso guidare se l'auto perde refrigerante?",
    answer: "Una trasudazione minima senza diminuzione del livello può permettere di raggiungere un controllo ravvicinato, ma una perdita attiva va riparata. Se sale la temperatura o si accende la spia, **fermati in sicurezza e non proseguire**: il rischio di danneggiare il motore è elevato.",
  },
  {
    question: "Posso rabboccare il liquido refrigerante da solo?",
    answer: "Soltanto **a motore freddo**, seguendo il manuale e usando il prodotto con la specifica corretta. Non aprire mai il tappo di un sistema caldo e pressurizzato, che potrebbe spruzzare liquido bollente o vapore. Miscele incompatibili possono causare problemi.",
  },
  {
    question: "Da cosa deriva l'odore dolciastro del refrigerante?",
    answer: "Molti antigelo, soprattutto quelli con glicole etilenico, possono produrre un odore dolciastro se fuoriescono o entrano a contatto con superfici calde. Se il liquido passa in camera di combustione, può comparire fumo bianco. L'odore da solo non basta a diagnosticare il guasto.",
  },
  {
    question: "Come capisco se il livello del refrigerante è troppo basso?",
    answer: "Controlla la vaschetta traslucida con le indicazioni MIN e MAX, **soltanto a motore freddo**. Se il livello cala frequentemente, è probabile una perdita da identificare. Non aprire il tappo a caldo per verificare.",
  },
  {
    question: "Come registro cambi di refrigerante e perdite?",
    answer: "Per ogni cambio annota data, chilometri e specifica del prodotto. Aggiungi quando è stato necessario rabboccare, quali riparazioni sono state fatte e se si sono verificati episodi di surriscaldamento. CarCare Diary consente di conservare queste informazioni nello storico del veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Perdita di liquido refrigerante",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché l'auto perde liquido refrigerante?",
    lede: "Una macchia sotto il veicolo, il livello che scende spesso oppure un odore dolciastro possono indicare una perdita nel circuito di raffreddamento. Alcune cause sono relativamente semplici da risolvere; altre possono provocare **surriscaldamento e gravi danni al motore**. Non trascurare una vaschetta quasi vuota o una spia della temperatura accesa.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Le perdite più comuni riguardano **radiatore, manicotti, pompa dell'acqua, alloggiamento del termostato, vaschetta di espansione, tappo o radiatore del riscaldamento**. Una guarnizione della testata danneggiata può anche causare una perdita interna senza pozzanghere visibili. Il refrigerante può essere verde, rosa, arancione, blu o di altri colori secondo la formulazione; molti tipi hanno un odore dolciastro.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Questa guida descrive possibili cause, **non una diagnosi**. Se la temperatura sale, si accende un allarme o vedi vapore, **fermati appena puoi farlo in sicurezza e richiedi assistenza**. **Non aprire mai il tappo di un circuito di raffreddamento caldo:** il liquido in pressione può provocare ustioni gravi. Continuare a guidare con poco refrigerante può danneggiare il motore in poco tempo. CarCare Diary registra gli interventi, non diagnostica i guasti.",
    },
    { type: "heading", text: "Quando è necessario smettere di guidare" },
    { type: "paragraph", text: "Non continuare a utilizzare normalmente l'auto e richiedi assistenza se noti:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il livello nella vaschetta scende ripetutamente e devi rabboccare spesso.",
        "La lancetta va nella zona rossa o si accende la spia della temperatura.",
        "Vedi vapore uscire dal vano motore.",
        "Avverti un odore dolciastro persistente vicino al motore o nell'abitacolo.",
        "Compaiono macchie di liquido colorato sotto l'auto.",
        "Lo scarico produce fumo bianco spesso anche a motore caldo.",
      ],
    },
    { type: "paragraph", text: "**Se il motore si surriscalda, interrompi la marcia in un punto sicuro.** Continuare a guidare con poco refrigerante può causare danni gravi in poco tempo. Non aprire il circuito finché è caldo." },
    { type: "primaryCta" },
    { type: "heading", text: "Da dove può uscire il refrigerante" },
    { type: "subheading", text: "Radiatore" },
    { type: "paragraph", text: "Crepe, corrosione, vasche laterali di plastica danneggiate e raccordi possono causare gocciolamenti davanti all'auto. A volte restano solo residui secchi." },
    { type: "subheading", text: "Manicotti e fascette" },
    { type: "paragraph", text: "Con l'età la gomma può indurirsi, creparsi o perdere tenuta nelle giunzioni. Cerca umidità e incrostazioni **solo a motore freddo**." },
    { type: "subheading", text: "Pompa dell'acqua" },
    { type: "paragraph", text: "Un paraolio o una guarnizione usurati possono perdere. Se la pompa non fa circolare correttamente il liquido, la temperatura del motore può salire." },
    { type: "subheading", text: "Corpo del termostato" },
    { type: "paragraph", text: "La guarnizione o l'alloggiamento, spesso di plastica, possono deformarsi o incrinarsi. La perdita appare vicino al punto di collegamento al motore." },
    { type: "subheading", text: "Vaschetta di espansione e tappo" },
    { type: "paragraph", text: "Una crepa o un tappo che non mantiene la pressione può lasciare uscire il refrigerante soprattutto quando si scalda. **Non aprire mai il tappo a caldo** per ispezionare il circuito." },
    { type: "subheading", text: "Radiatore del riscaldamento abitacolo" },
    { type: "paragraph", text: "Una perdita interna può causare odore dolciastro, vetri che si appannano e tappetini umidi." },
    { type: "subheading", text: "Guarnizione della testata" },
    { type: "paragraph", text: "Il liquido può entrare nei cilindri o contaminare altri fluidi. Possibili indizi sono fumo bianco persistente, bolle nella vaschetta e livello che cala senza perdite visibili. Serve una diagnosi professionale." },
    { type: "heading", text: "Cosa controllare per prima cosa" },
    { type: "paragraph", text: "Prima di avvicinarti al circuito, il motore deve essere **completamente freddo**. Non aprire mai un tappo caldo." },
    {
      type: "list",
      variant: "steps",
      items: [
        "Aspetta che il motore sia **completamente freddo** prima di avvicinarti al circuito.",
        "Osserva il livello attraverso la vaschetta traslucida, confrontandolo con MIN e MAX nelle condizioni previste dal manuale.",
        "Cerca macchie recenti sotto l'auto e tracce secche vicino a manicotti, raccordi, radiatore e pompa dell'acqua.",
        "Distingui il refrigerante dall'acqua di condensa del climatizzatore, che di solito è limpida e senza odore.",
        "Se il livello cala regolarmente, la temperatura sale o compare fumo bianco, richiedi un controllo prima di riprendere a guidare.",
      ],
    },
    { type: "heading", text: "Che cosa può mostrare lo storico di manutenzione" },
    { type: "paragraph", text: "Prima di andare in officina, verifica:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data e chilometraggio dell'ultima sostituzione del refrigerante.",
        "Specifica del prodotto usato e se sono stati mescolati liquidi differenti.",
        "Riparazioni di manicotti, radiatore, pompa dell'acqua o termostato.",
        "Precedenti episodi di surriscaldamento, soprattutto se si sospetta un guasto alla guarnizione della testata.",
      ],
    },
    { type: "heading", text: "Come registrare perdite e riparazioni" },
    { type: "paragraph", text: "In CarCare Diary puoi annotare sostituzioni del liquido con data, chilometraggio, specifica e note. Registra anche rabbocchi anomali, perdite, riparazioni e episodi di surriscaldamento: una cronologia aiuta l'officina a capire come si è evoluto il problema. L'app non diagnostica i guasti: serve solo a tenere lo storico degli interventi." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare il refrigerante", href: "/it/blog/quando-cambiare-liquido-refrigerante" },
        { label: "Perché il motore si surriscalda", href: "/it/blog/perche-motore-auto-si-surriscalda" },
        { label: "Checklist manutenzione auto", href: "/it/blog/checklist-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "perdita-liquido-refrigerante-auto",
  cta: {
    kind: "symptom",
    headline: "Registra i cambi di refrigerante e le riparazioni",
    endHeadline: "Conserva lo storico del sistema di raffreddamento",
    image: "log",
    subtitle: "Conserva perdite, livelli e interventi sul raffreddamento.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Perdita liquido refrigerante auto: cause | CarCare Diary",
    description: "L'auto perde liquido refrigerante? Scopri le cause più comuni, i segnali di surriscaldamento e i controlli da effettuare in sicurezza.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-leaking-coolant" },
      { hreflang: "fr", path: "/fr/blog/fuite-liquide-refroidissement-voiture" },
      { hreflang: "de", path: "/de/blog/kuehlmittelverlust-auto-ursachen" },
      { hreflang: "es", path: "/es/blog/perdida-liquido-refrigerante-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-leaking-coolant" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsMyCarLeakingCoolantIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
