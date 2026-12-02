import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/auto-consuma-piu-carburante-cause";

const faqs = [
  {
    question: "Quanto incide la pressione degli pneumatici sul consumo?",
    answer: "Una pressione molto inferiore a quella consigliata aumenta la resistenza al rotolamento, ma l'effetto preciso dipende da veicolo e condizioni. Alcune stime citano un aumento indicativo di circa **0,5-3% per una riduzione di circa 70 kPa (10 psi)** rispetto alla pressione raccomandata, ma il dato varia molto tra veicoli e condizioni e non è una regola universale. Misura sempre a freddo.",
  },
  {
    question: "Un filtro aria sporco può far aumentare i consumi?",
    answer: "Sì, se molto ostruito. Sui vecchi motori a carburatore l'effetto può essere più diretto; nei motori moderni con iniezione elettronica la gestione può compensare parte della restrizione. È comunque utile verificare il filtro se non è stato cambiato da tempo.",
  },
  {
    question: "Le candele consumate fanno usare più carburante?",
    answer: "Possono contribuire. Una scintilla inefficace causa mancate accensioni e combustione incompleta. Se la sostituzione è in ritardo rispetto alle indicazioni del costruttore, controllarle è ragionevole quando indaghi un peggioramento dei consumi.",
  },
  {
    question: "È normale consumare di più in inverno?",
    answer: "Sì. Il motore si scalda più lentamente, la pressione degli pneumatici può calare e molti tragitti sono brevi. Anche le formulazioni stagionali dei carburanti possono incidere. Perciò i consumi spesso cambiano con le stagioni.",
  },
  {
    question: "Devo preoccuparmi se il consumo aumenta improvvisamente?",
    answer: "Sì, soprattutto se si accendono spie o compaiono strattoni, minimo irregolare o perdita di potenza. Potrebbe esserci un problema a sensori, iniezione o emissioni. Una lettura dei codici OBD può aiutare l'officina a localizzare il guasto.",
  },
  {
    question: "Come posso seguire l'andamento dei consumi nel tempo?",
    answer: "Tieni un registro separato dei litri riforniti e dei chilometri, calcola il consumo su più pieni e confronta condizioni simili. Usa CarCare Diary per lo storico dei lavori di manutenzione, così puoi vedere quali interventi precedono un cambiamento nell'uso dell'auto.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Aumento del consumo di carburante",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché l'auto consuma più carburante di prima?",
    lede: "Un aumento dei consumi non indica necessariamente un guasto. **Pressione degli pneumatici, stato della manutenzione, temperatura esterna, climatizzatore, carico e stile di guida** incidono tutti sull'efficienza. Un peggioramento improvviso associato a spia motore, strattoni o perdita di potenza richiede invece un controllo mirato.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Tra i problemi di manutenzione possibili troviamo **pneumatici sgonfi, filtro aria molto sporco, candele usurate, olio non adatto, filtro carburante ostruito, freni che restano in contatto e convergenza errata**. Anche freddo, brevi tragitti, climatizzazione e guida aggressiva aumentano il consumo. Se il peggioramento è repentino e la spia motore si accende, una diagnosi dei codici guasto in officina è opportuna.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Problemi di manutenzione che possono aumentare il consumo" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Pressione insufficiente delle gomme:** aumenta la resistenza al rotolamento e richiede più energia per mantenere la velocità. È tra le verifiche più semplici.",
        "**Filtro aria motore molto ostruito:** limita il flusso d'aria. L'effetto sui consumi è più diretto nei vecchi motori a carburatore; nei moderni sistemi a iniezione elettronica spesso è meno marcato, salvo forte ostruzione.",
        "**Candele usurate:** possono causare mancate accensioni, combustione irregolare, minimo instabile e perdita di potenza.",
        "**Olio motore errato o degradato:** una viscosità diversa da quella richiesta o manutenzione trascurata può aumentare gli attriti. Segui la specifica del costruttore.",
        "**Filtro carburante intasato:** può ridurre la portata e provocare esitazioni o mancanza di potenza. La relazione con il consumo varia secondo l'impianto di alimentazione.",
        "**Convergenza scorretta o freni che strisciano:** gli pneumatici non allineati oppongono maggiore resistenza; una pinza bloccata può mantenere una ruota parzialmente frenata.",
      ],
    },
    { type: "heading", text: "Altri fattori che influenzano i consumi" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Freddo:** il motore impiega più tempo a raggiungere una temperatura efficiente. Tragitti brevi in inverno possono consumare molto di più per chilometro.",
        "**Aria condizionata:** il compressore assorbe energia, soprattutto percepibile nel traffico urbano e a bassa velocità.",
        "**Portapacchi e carico:** anche un portapacchi vuoto aumenta la resistenza aerodinamica; il peso aggiuntivo incide specialmente nei percorsi con frequenti fermate.",
        "**Stile di guida:** accelerazioni brusche, alte velocità, frenate frequenti e tragitti brevi peggiorano l'efficienza.",
        "**Carburante:** una composizione diversa o un prodotto non conforme alle specifiche può incidere sulle prestazioni in alcuni motori.",
        "**Gestione motore ed emissioni:** sensore lambda, misuratore massa aria o altri componenti difettosi possono alterare la miscela. Una spia accesa giustifica una lettura diagnostica tramite OBD da parte dell'officina.",
      ],
    },
    { type: "heading", text: "Cosa controllare per prima cosa" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Confronta i consumi di più pieni su percorsi paragonabili; un solo dato può essere fuorviante.",
        "Misura la pressione delle gomme a freddo secondo l'etichetta del veicolo.",
        "Controlla quando sono stati sostituiti olio, filtri e candele.",
        "Considera cambiamenti di stagione, percorso, durata dei tragitti, carico e uso del climatizzatore.",
        "Se il consumo è aumentato all'improvviso o ci sono irregolarità del motore, richiedi diagnosi e ispezione.",
      ],
    },
    { type: "heading", text: "Cosa rivela lo storico di manutenzione" },
    { type: "paragraph", text: "Date e chilometri dei cambi di filtri, olio, candele e pneumatici, nonché convergenze e lavori ai freni, possono mostrare se l'aumento dei consumi è iniziato prima o dopo un intervento. Una cronologia aiuta a evitare la ripetizione di lavori già eseguiti." },
    { type: "heading", text: "Come misurare i consumi e tenere traccia della manutenzione" },
    { type: "paragraph", text: "Per stimare il consumo effettivo, registra litri riforniti e chilometri percorsi su diversi pieni e calcola i **litri ogni 100 km (l/100 km)**. Conserva invece gli interventi con date e chilometri in CarCare Diary, per confrontarli con i cambiamenti osservati. **Non considerare CarCare Diary un lettore OBD o un calcolatore automatico dei consumi.**" },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Pressione degli pneumatici", href: "/it/blog/quando-controllare-pressione-pneumatici" },
        { label: "Filtro aria motore", href: "/it/blog/quando-cambiare-filtro-aria-motore" },
        { label: "Quando cambiare le candele", href: "/it/blog/quando-cambiare-candele-auto" },
        { label: "Convergenza", href: "/it/blog/quando-fare-convergenza-auto" },
        { label: "Come registrare la manutenzione", href: "/it/blog/come-registrare-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "auto-consuma-piu-carburante-cause",
  cta: {
    kind: "symptom",
    headline: "Tieni aggiornati gli interventi sulla tua auto",
    endHeadline: "Collega le tue osservazioni allo storico di manutenzione",
    image: "log",
    subtitle: "Conserva tagliandi e osservazioni sul consumo.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Auto consuma più carburante: possibili cause | CarCare Diary",
    description: "Il consumo di benzina o diesel è aumentato? Controlla pneumatici, filtri, candele, freni, stile di guida e possibili guasti.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-fuel-economy-getting-worse" },
      { hreflang: "fr", path: "/fr/blog/pourquoi-voiture-consomme-plus-carburant" },
      { hreflang: "de", path: "/de/blog/auto-verbraucht-mehr-sprit-ursachen" },
      { hreflang: "es", path: "/es/blog/por-que-coche-consume-mas-combustible" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-fuel-economy-getting-worse" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsMyFuelEconomyGettingWorseIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
