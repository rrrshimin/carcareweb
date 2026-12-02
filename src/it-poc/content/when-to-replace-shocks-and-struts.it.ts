import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-ammortizzatori-auto";

const faqs = [
  {
    question: "Quanto durano ammortizzatori e montanti?",
    answer: "Non hanno una durata identica per tutte le auto. Molti professionisti suggeriscono di verificarne le condizioni intorno a **80.000-100.000 km** (circa 50.000-60.000 miglia), ma possono durare più o meno a seconda di strade, carichi, stile di guida e qualità dei componenti. Si sostituiscono quando la verifica mostra un'usura effettiva o un difetto, non al raggiungimento automatico di una cifra.",
  },
  {
    question: "Qual è la differenza tra ammortizzatore e montante?",
    answer: "L'ammortizzatore controlla il movimento della sospensione ed è generalmente separato dalla molla. Il montante integra l'elemento ammortizzante in un insieme strutturale che può sostenere parte della sospensione e contribuire alla geometria dello sterzo. Non sono sempre intercambiabili e il tipo montato dipende dal veicolo.",
  },
  {
    question: "Bisogna sostituirli in coppia?",
    answer: "Generalmente sì, almeno per i due componenti dello stesso asse. Se un lato ha capacità di smorzamento molto diversa dall'altro, il veicolo può reagire in modo irregolare durante frenate e curve. L'officina deve comunque valutare l'intero sistema per verificare altre cause dei sintomi.",
  },
  {
    question: "Ammortizzatori usurati possono aumentare lo spazio di frenata?",
    answer: "Sì. Se la ruota rimbalza e resta a contatto con l'asfalto in modo meno costante, la frenata può diventare meno efficace, specialmente su strade sconnesse. Anche il funzionamento dei sistemi elettronici di controllo può risentire delle condizioni di aderenza. Lo spazio d'arresto dipende però da molti fattori, tra cui pneumatici, freni e fondo stradale.",
  },
  {
    question: "Posso controllare personalmente gli ammortizzatori?",
    answer: "Puoi osservare perdite, danni evidenti, usura anomala degli pneumatici e oscillazioni insolite. Il classico «test del rimbalzo» può suggerire un problema, ma non è una diagnosi affidabile su tutte le auto moderne. Per valutare sicurezza, supporti e componenti della sospensione serve un'ispezione professionale.",
  },
  {
    question: "Serve fare la convergenza dopo averli cambiati?",
    answer: "Dopo la sostituzione dei montanti anteriori è spesso consigliata, perché la geometria delle ruote può cambiare. Se sono stati sostituiti ammortizzatori posteriori separati, non sempre è necessario. Verifica la procedura prevista per il tuo modello e l'esito della misurazione in officina.",
  },
  {
    question: "Come registro il lavoro sulla sospensione?",
    answer: "Salva data, chilometraggio, asse interessato, componenti sostituiti e sintomi iniziali. Puoi aggiungere in CarCare Diary note su pneumatici, convergenza e altri lavori eseguiti nello stesso intervento, così da avere uno storico completo delle riparazioni effettuate.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare gli ammortizzatori",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare gli ammortizzatori dell'auto?",
    lede: "Gli ammortizzatori e i montanti delle sospensioni contribuiscono a tenere le ruote a contatto con la strada, controllando i movimenti della carrozzeria. Quando perdono efficacia, l'auto può rimbalzare dopo le buche, coricarsi troppo in curva, affondare davanti in frenata e consumare gli pneumatici in modo irregolare. **Non esiste una percorrenza di sostituzione universale**: la decisione dipende soprattutto dalle condizioni del componente e dai sintomi.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Valuta un controllo intorno a **80.000-100.000 km** (circa 50.000-60.000 miglia), oppure prima se compaiono rimbalzi, perdite d'olio, oscillazioni, rumori o consumo anomalo degli pneumatici. Non è una scadenza automatica per sostituirli: segui il manuale e la diagnosi dell'officina. Quando è necessaria la sostituzione, normalmente si interviene **su entrambi i lati dello stesso asse** per mantenere un comportamento equilibrato.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se l'auto è gravemente instabile, ha una risposta imprevedibile dello sterzo, presenta forti rumori di sospensione dopo un urto o una ruota sembra danneggiata, **fermati in sicurezza** e richiedi assistenza prima di continuare.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "A cosa servono ammortizzatori e montanti" },
    { type: "paragraph", text: "Le molle della sospensione assorbono gli urti comprimendosi e tornando alla loro forma. Gli ammortizzatori frenano questo movimento e ne dissipano l'energia, evitando che la ruota continui a saltare. Se l'ammortizzazione è insufficiente, il veicolo diventa meno stabile, specialmente in curva, in frenata e sulle superfici sconnesse." },
    { type: "paragraph", text: "Un **ammortizzatore** è un elemento separato che lavora insieme alla molla. Un **montante** (*strut*, come un MacPherson) integra l'ammortizzatore in un insieme strutturale della sospensione e può influire sulla geometria dello sterzo. Dopo la sostituzione dei montanti è generalmente opportuno controllare la convergenza; per ammortizzatori posteriori separati non è sempre necessario." },
    { type: "heading", text: "Segnali di ammortizzatori usurati" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Rimbalzo eccessivo:** dopo una buca la carrozzeria continua a oscillare invece di stabilizzarsi rapidamente.",
        "**Rollio accentuato in curva:** l'auto si inclina molto e torna lentamente in posizione.",
        "**Beccheggio in frenata:** il muso affonda in modo evidente e il comportamento può diventare meno prevedibile.",
        "**Usura degli pneumatici a chiazze o a coppe:** un contatto irregolare con l'asfalto può produrre un disegno ondulato; esistono anche altre possibili cause.",
        "**Vibrazioni al volante:** possono accompagnare la perdita di contatto della ruota, ma dipendere anche da equilibratura o componenti dello sterzo.",
        "**Tracce d'olio sul corpo dell'ammortizzatore:** possono indicare una perdita del fluido e quindi una riduzione della capacità di smorzamento.",
        "**Colpi e scricchiolii:** possono provenire da montanti, supporti, boccole o altre parti della sospensione, da diagnosticare.",
        "**Instabilità ad alta velocità o nei cambi di direzione:** particolarmente evidente su asfalto irregolare.",
      ],
    },
    { type: "heading", text: "Quando fermarsi e chiedere aiuto" },
    { type: "paragraph", text: "Non proseguire la marcia se:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La stabilità è seriamente compromessa, con oscillazioni marcate o sterzo imprevedibile.",
        "Dopo un urto aumentano rapidamente colpi forti o rumori di sospensione.",
        "Una ruota appare danneggiata oppure sospetti un danno strutturale alla sospensione.",
      ],
    },
    { type: "paragraph", text: "Accosta in sicurezza e fai esaminare l'auto prima di ripartire. Registrare un sintomo non sostituisce una verifica tecnica." },
    { type: "heading", text: "Indicazioni pratiche per il controllo e la sostituzione" },
    {
      type: "table",
      headers: ["Situazione", "Azione consigliata"],
      rows: [
        ["Auto oltre 100.000 km senza controlli recenti", "Fai ispezionare ammortizzatori e montanti al prossimo tagliando."],
        ["Pneumatici consumati a chiazze", "Verifica sospensione, pressione, equilibratura e allineamento."],
        ["Perdita d'olio visibile", "Richiedi un'ispezione e la valutazione del componente difettoso."],
        ["Molte oscillazioni dopo una buca", "Fai eseguire una verifica professionale; il solo «test del rimbalzo» non basta a diagnosticare."],
        ["Sostituzione dei montanti", "Controlla l'allineamento delle ruote dopo il lavoro."],
        ["Guasto evidente su un solo lato", "In genere si cambiano i due componenti dello stesso asse."],
      ],
    },
    { type: "heading", text: "Quali informazioni dello storico sono utili" },
    {
      type: "list",
      variant: "check",
      items: [
        "Chilometraggio e date di controlli e sostituzioni precedenti.",
        "Note sull'usura irregolare degli pneumatici e sulle loro rotazioni.",
        "Interventi su bracci oscillanti, silentblock, supporti, snodi e cuscinetti.",
        "Eventuali urti contro buche profonde, marciapiedi o ostacoli.",
      ],
    },
    { type: "heading", text: "Come registrare un intervento alla sospensione" },
    { type: "paragraph", text: "In **CarCare Diary** puoi conservare data, chilometri, asse interessato, diagnosi e ricambi installati. Annota anche se sono stati cambiati supporti, parapolvere o tamponi di fine corsa e se è stata eseguita una convergenza. Uno storico preciso aiuta a interpretare i sintomi futuri e a non ripetere controlli già effettuati." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando fare la convergenza dell'auto", href: "/it/blog/quando-fare-convergenza-auto" },
        { label: "Quando cambiare gli pneumatici", href: "/it/blog/quando-cambiare-pneumatici-auto" },
        { label: "Checklist manutenzione auto", href: "/it/blog/checklist-manutenzione-auto" },
        { label: "Registro manutenzione auto", href: "/it/registro-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-ammortizzatori-auto",
  cta: {
    kind: "replacement",
    headline: "Tieni traccia dei lavori alle sospensioni",
    endHeadline: "Tutti gli interventi alla sospensione nello storico dell'auto",
    image: "log",
    subtitle: "Registra controlli, ricambi e chilometraggio.",
    endSubtitle: "Registra ogni controllo e intervento alla sospensione con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare gli ammortizzatori auto | CarCare Diary",
    description: "Scopri quando controllare e cambiare gli ammortizzatori, i sintomi di usura e perché influiscono su frenata e stabilità.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-shocks-and-struts" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-amortisseurs-voiture" },
      { hreflang: "de", path: "/de/blog/wann-stossdaempfer-federbeine-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-amortiguadores-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-shocks-and-struts" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceShocksAndStrutsIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
