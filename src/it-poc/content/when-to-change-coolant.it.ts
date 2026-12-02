import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-liquido-refrigerante";

const faqs = [
  {
    question: "Ogni quanto va cambiato il liquido refrigerante?",
    answer: "Dipende da auto e prodotto. Nei veicoli più vecchi con refrigerante tradizionale erano comuni scadenze di 2 anni o circa 48.000 km (30.000 miglia). Alcuni refrigeranti OAT moderni arrivano a 5 anni o oltre 160.000 km (100.000 miglia). Altri costruttori prevedono controlli invece di sostituzioni a intervalli fissi: segui il libretto.",
  },
  {
    question: "A cosa serve esattamente il liquido refrigerante?",
    answer: "Trasporta il calore dal motore al radiatore, previene il congelamento dell'impianto e contiene additivi anticorrosione. Gli additivi si consumano nel tempo, anche quando il liquido appare pulito.",
  },
  {
    question: "Quali sono i segnali che il refrigerante va controllato o cambiato?",
    answer: "Temperatura motore più alta del normale, livello che scende sotto il minimo, liquido color ruggine o con residui, odore dolciastro nel vano motore e riscaldamento dell'abitacolo meno efficace. Tutti richiedono attenzione e una verifica della causa.",
  },
  {
    question: "Posso rabboccare il liquido refrigerante da solo?",
    answer: "Puoi rabboccare il vaso di espansione previsto dal costruttore, ma **solo a motore completamente freddo**. Non aprire tappi del circuito in pressione a caldo. Usa esclusivamente un prodotto compatibile con la specifica indicata nel libretto.",
  },
  {
    question: "Il tipo di liquido refrigerante fa differenza?",
    answer: "Sì. Le formulazioni convenzionali, OAT e HOAT contengono additivi differenti e non sono tutte compatibili. Un prodotto sbagliato può ridurre la protezione o danneggiare i componenti. Verifica specifica e compatibilità prima di aggiungerlo.",
  },
  {
    question: "Come posso tenere traccia dei cambi di refrigerante?",
    answer: "Registra data, chilometri e tipo di prodotto usato. Poiché le scadenze possono dipendere dal tempo e dal chilometraggio, è utile conservare entrambi. CarCare Diary permette di annotare gli interventi e impostare promemoria per quelli successivi.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare il liquido refrigerante",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare il liquido refrigerante?",
    lede: "Il liquido refrigerante (antigelo) protegge il motore dal surriscaldamento, dal gelo e dalla corrosione interna. Gli intervalli cambiano molto in base al veicolo e al tipo di prodotto: nelle auto più vecchie erano spesso brevi, mentre molti liquidi moderni a lunga durata possono rimanere in servizio più a lungo. Il libretto di uso e manutenzione è il riferimento affidabile per la tua auto.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Non esiste una scadenza unica. Per veicoli più vecchi con refrigerante tradizionale si parla spesso di circa **2 anni o 48.000 km** (30.000 miglia). Molte auto moderne con prodotti a lunga durata prevedono **5 anni o oltre 160.000 km** (100.000+ miglia). Tipo di liquido ed età del veicolo sono determinanti: controlla sempre il programma del costruttore.",
    footnote: "Questi valori sono solo indicativi e non sostituiscono le istruzioni della tua auto.",
  },
  blocks: [
    { type: "callout", tone: "danger", title: "Sicurezza", body: "**Non aprire mai il tappo del radiatore o del vaso di espansione quando il motore è caldo.** L'impianto è pressurizzato e il liquido può superare i 100 °C. Aspetta che il motore si sia raffreddato completamente prima di controllare o rabboccare." },
    { type: "primaryCta" },
    { type: "heading", text: "A cosa serve il liquido refrigerante e perché va sostituito" },
    { type: "paragraph", text: "Il liquido circola tra motore e radiatore e trasferisce il calore per evitare il surriscaldamento. Contiene anche componenti antigelo, utili in inverno, e inibitori di corrosione che limitano ruggine, incrostazioni e fenomeni elettrochimici nei componenti metallici." },
    { type: "paragraph", text: "Con il tempo e i chilometri, gli inibitori si esauriscono. Anche se il liquido appare limpido e colorato, può non proteggere più adeguatamente l'impianto: ecco perché la sostituzione programmata rimane importante anche in assenza di sintomi." },
    { type: "heading", text: "Intervalli indicativi di sostituzione" },
    { type: "subheading", text: "Refrigerante convenzionale (additivi inorganici)" },
    { type: "paragraph", text: "**Intervallo indicativo:** ogni 2 anni oppure circa 48.000 km (30.000 miglia)." },
    { type: "paragraph", text: "Presente su molte auto più vecchie. Gli additivi si consumano più rapidamente. Spesso è verde o giallo, ma il colore da solo non identifica il tipo." },
    { type: "subheading", text: "Refrigerante OAT (Organic Acid Technology)" },
    { type: "paragraph", text: "**Intervallo indicativo:** ogni 5 anni oppure circa 160.000 km (100.000 miglia)." },
    { type: "paragraph", text: "Diffuso su numerosi veicoli moderni per la maggiore durata degli inibitori. Può essere arancione, rosso o rosa. Non mescolarlo con altri prodotti incompatibili." },
    { type: "subheading", text: "Refrigerante HOAT (Hybrid OAT)" },
    { type: "paragraph", text: "**Intervallo indicativo:** spesso circa 5 anni, ma dipende dalla formulazione." },
    { type: "paragraph", text: "Combina diverse tecnologie di protezione. Durata e compatibilità dipendono dal prodotto specifico e dalle indicazioni del costruttore." },
    { type: "callout", tone: "warning", title: "Importante", body: "**Non scegliere il refrigerante in base al colore.** Marchi diversi usano tinte differenti anche per formulazioni simili e mescolare prodotti non compatibili può creare problemi. Utilizza la specifica riportata nel libretto." },
    { type: "heading", text: "Segnali che richiedono un controllo anticipato" },
    { type: "subheading", text: "Temperatura del motore più alta del normale" },
    { type: "paragraph", text: "Se l'indicatore sale rispetto ai valori abituali, l'impianto potrebbe raffreddare meno efficacemente. Controlla il livello solo a motore freddo e fai verificare eventuali perdite o problemi al termostato." },
    { type: "subheading", text: "Livello del refrigerante che scende sotto il minimo" },
    { type: "paragraph", text: "In un impianto chiuso il liquido non dovrebbe diminuire in modo significativo. Un calo può indicare perdite esterne (tubi, radiatore, serbatoio) oppure interne, ad esempio una guarnizione della testata danneggiata. Il solo rabbocco non elimina la causa." },
    { type: "subheading", text: "Liquido marrone, color ruggine o con residui" },
    { type: "paragraph", text: "Può indicare corrosione e depositi nell'impianto, con perdita di efficacia degli additivi protettivi. Potrebbe essere necessario un lavaggio del circuito." },
    { type: "subheading", text: "Odore dolciastro nel vano motore" },
    { type: "paragraph", text: "L'antigelo ha spesso un odore riconoscibile. Se lo senti sotto il cofano o nell'abitacolo, potrebbe esserci una perdita da controllare: ignorarla aumenta il rischio di surriscaldamento." },
    { type: "subheading", text: "Riscaldamento dell'abitacolo meno efficace" },
    { type: "paragraph", text: "Il riscaldamento sfrutta il calore del refrigerante. Un calo evidente può dipendere da livello basso, aria nel circuito o termostato difettoso." },
    { type: "subheading", text: "Fumo bianco o vapore dallo scarico" },
    { type: "paragraph", text: "Un po' di condensa con scarico freddo è normale. Fumo bianco persistente può invece indicare refrigerante nella camera di combustione, per esempio per un problema alla guarnizione della testata, e richiede una verifica tempestiva." },
    { type: "heading", text: "Cosa può succedere se non sostituisci il refrigerante" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Corrosione di radiatore, pompa dell'acqua, radiatore del riscaldamento e testata.",
        "Incrostazioni e depositi che riducono progressivamente l'efficienza del raffreddamento.",
        "Surriscaldamento con possibile danno alla guarnizione della testata o al motore.",
        "Deterioramento delle tenute della pompa dell'acqua a causa di liquido esaurito e acido.",
        "Ostruzione del radiatore del riscaldamento per accumulo di residui.",
      ],
    },
    { type: "heading", text: "Come registrare la sostituzione del refrigerante" },
    { type: "paragraph", text: "Per ogni sostituzione o lavaggio dell'impianto conserva:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data dell'intervento.",
        "Chilometraggio al momento della manutenzione.",
        "Tipo di refrigerante (OAT, HOAT o convenzionale) e specifica.",
        "Note sullo stato del liquido rimosso e su eventuali anomalie.",
      ],
    },
    { type: "paragraph", text: "Con liquidi a lunga durata è importante soprattutto la data; con intervalli più brevi conviene seguire anche i chilometri. In CarCare Diary puoi registrare data, chilometraggio, tipo e note dell'intervento, oltre a impostare il prossimo promemoria." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare il liquido freni", href: "/it/blog/quando-cambiare-liquido-freni" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-liquido-refrigerante",
  cta: {
    kind: "interval",
    headline: "Tieni traccia dei cambi di refrigerante",
    endHeadline: "Lo storico del refrigerante sempre a portata di mano",
    image: "log",
    subtitle: "Registra data, chilometri e dettagli di ogni intervento e imposta promemoria per le prossime scadenze.",
    endSubtitle: "Registra la manutenzione e conserva sul telefono lo storico della tua auto.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare il liquido refrigerante: tempi e segnali | CarCare Diary",
    description: "Scopri quando sostituire il liquido refrigerante, le differenze tra OAT, HOAT e antigelo tradizionale e i segnali che richiedono un controllo.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-coolant" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-liquide-refroidissement" },
      { hreflang: "de", path: "/de/blog/wann-kuehlmittel-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-liquido-refrigerante" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-coolant" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToChangeCoolantIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
