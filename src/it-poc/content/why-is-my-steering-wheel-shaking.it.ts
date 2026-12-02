import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/perche-volante-auto-vibra";

const faqs = [
  {
    question: "È pericoloso se il volante vibra?",
    answer: "Dipende dall'intensità e dalla causa. Una vibrazione lieve dovuta a una ruota non equilibrata può non essere un'emergenza, ma va corretta. Se si presenta in frenata, dopo un urto o per un cuscinetto deteriorato, è più rilevante per la sicurezza. Un cuscinetto gravemente danneggiato può guastarsi in modo pericoloso.",
  },
  {
    question: "La pressione bassa degli pneumatici può far vibrare il volante?",
    answer: "Di solito non produce la vibrazione ritmica tipica di uno squilibrio, ma una pressione troppo bassa peggiora stabilità e aderenza, aumenta l'usura e cambia la sensazione sullo sterzo. Controllare la pressione è comunque un primo passo sensato.",
  },
  {
    question: "L'equilibratura delle ruote può eliminare le vibrazioni?",
    answer: "Se la vibrazione compare soprattutto a velocità elevata e non in frenata, lo squilibrio è una causa frequente. L'officina applica piccoli contrappesi per compensare la distribuzione di massa. Se il sintomo persiste, vanno controllati pneumatici, cuscinetti e sospensioni.",
  },
  {
    question: "Qual è la differenza tra equilibratura e convergenza?",
    answer: "L'**equilibratura** compensa la distribuzione del peso della ruota per ridurre le oscillazioni durante la rotazione. La **convergenza**, nell'ambito della regolazione dell'assetto, modifica gli angoli delle ruote e influisce sulla traiettoria e sull'usura. Sono operazioni diverse e talvolta servono entrambe.",
  },
  {
    question: "I dischi freno consumati possono far vibrare il volante?",
    answer: "Sì. Variazioni di spessore o depositi irregolari possono generare pulsazioni durante la frenata, avvertite nel pedale e talvolta nel volante. Un meccanico deve misurare e controllare i dischi prima di decidere come intervenire.",
  },
  {
    question: "Come registro controlli delle ruote e lavori ai freni?",
    answer: "Salva in CarCare Diary inversioni, equilibrature, convergenze e cambi di pastiglie o dischi con date, chilometri e note. Puoi verificare quali interventi precedono una vibrazione comparsa successivamente. L'app non diagnostica i problemi: registra solo gli interventi.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Perché vibra il volante",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché il volante della mia auto vibra?",
    lede: "Un volante che vibra segnala un problema che merita attenzione. L'indizio più importante è **quando succede: alle velocità autostradali, quando freni, dopo una buca o continuamente**. Alcune cause si risolvono con l'equilibratura delle ruote; altre riguardano freni, cuscinetti o sterzo e possono essere pericolose.",
  },
  shortAnswer: {
    label: "In breve",
    body: "**In marcia veloce:** ruote non equilibrate, gomma danneggiata o cuscinetto usurato. **Durante la frenata:** dischi con variazioni di spessore o depositi, oppure una pinza che non si rilascia bene. **Dopo aver colpito una buca o un marciapiede:** convergenza alterata, cerchio piegato o danno interno allo pneumatico.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Questa guida descrive possibili cause, **non una diagnosi**. Se le vibrazioni coinvolgono i **freni** o la **direzione**, compaiono all'improvviso o iniziano **dopo un urto**, **fermati in sicurezza e richiedi un controllo** prima di proseguire. CarCare Diary registra gli interventi, non diagnostica i guasti.",
    },
    { type: "heading", text: "Quando interrompere la guida" },
    { type: "paragraph", text: "Non continuare a utilizzare normalmente l'auto e richiedi un'ispezione tempestiva se:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il volante comincia a scuotersi in modo intenso o improvviso, soprattutto dopo un urto.",
        "I freni funzionano peggio, la vettura devia molto o la direzione è instabile.",
        "Il rumore è accompagnato da un forte ronzio o sfregamento metallico.",
        "Vedi un cerchio deformato, un rigonfiamento o danni strutturali allo pneumatico.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cause comuni secondo la situazione" },
    { type: "subheading", text: "Il volante vibra in autostrada (circa 70-120 km/h)" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Ruote non equilibrate:** anche una piccola differenza nella distribuzione della massa può far oscillare la ruota con la velocità, trasmettendo vibrazioni al volante. Un'officina può effettuare l'equilibratura.",
        "**Pneumatico deformato o danneggiato:** un appiattimento temporaneo, un rigonfiamento o un difetto strutturale interno possono causare oscillazioni regolari. Una gomma danneggiata va ispezionata e sostituita se necessario.",
        "**Cuscinetto ruota usurato o con gioco:** può creare vibrazioni insieme a ronzio o rumore di sfregamento che aumentano con la velocità. È un componente di sicurezza e un guasto grave può mettere a rischio il controllo della ruota.",
      ],
    },
    { type: "subheading", text: "Il volante vibra quando freni" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Dischi con spessore non uniforme o depositi sulla superficie:** le pastiglie esercitano attrito in modo irregolare, creando pulsazioni nel pedale e a volte nel volante, soprattutto nelle frenate più decise.",
        "**Pinza freno che resta bloccata:** può applicare forza non uniforme e far tirare l'auto da un lato, con vibrazioni e possibile surriscaldamento.",
      ],
    },
    { type: "subheading", text: "Le vibrazioni iniziano dopo una buca o un urto contro un marciapiede" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Assetto ruote alterato:** un impatto può cambiare gli angoli delle ruote e causare deriva, vibrazioni o consumo anomalo.",
        "**Cerchio piegato o pneumatico danneggiato:** un colpo può deformare un cerchio o danneggiare internamente la gomma anche senza segni evidenti fuori.",
        "**Semiasse o giunto omocinetico danneggiati:** alcune avarie si manifestano con strattoni in accelerazione o durante le curve.",
      ],
    },
    { type: "subheading", text: "Vibra insieme a un'usura irregolare degli pneumatici" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Usura a chiazze o a denti di sega:** la superficie di rotolamento non è uniforme e può produrre vibrazioni.",
        "**Ammortizzatori usurati:** una ruota che rimbalza troppo può consumarsi in modo irregolare e trasmettere oscillazioni al sistema di sterzo.",
      ],
    },
    { type: "heading", text: "Cosa controllare per prima cosa" },
    { type: "paragraph", text: "Misura la pressione a freddo e ispeziona visivamente pneumatici e cerchi senza toccare parti calde. Annota velocità e circostanze, ma **non tentare manovre pericolose per riprodurre il sintomo**. Un'officina può controllare equilibratura, stato delle gomme, convergenza, freni e sospensioni." },
    { type: "heading", text: "Che cosa può rivelare lo storico di manutenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data dell'ultima equilibratura.",
        "Inversioni di pneumatici e controlli di convergenza.",
        "Sostituzioni di dischi e pastiglie.",
        "Urti, riparazioni di cerchi o precedenti danni agli pneumatici.",
        "Lavori a cuscinetti, ammortizzatori e altri componenti delle sospensioni.",
      ],
    },
    { type: "heading", text: "Come registrare lavori su gomme e freni" },
    { type: "paragraph", text: "In CarCare Diary puoi annotare inversioni, equilibrature, convergenze, sostituzioni gomme e riparazioni dei freni con data, chilometri e note. Lo storico aiuta a capire se la vibrazione è iniziata dopo un intervento e a riferire al meccanico cosa era stato sostituito. L'app non diagnostica le vibrazioni: serve solo a tenere lo storico delle riparazioni." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Perché vibra tutta l'auto", href: "/it/blog/perche-auto-vibra-cause" },
        { label: "Quando fare la convergenza", href: "/it/blog/quando-fare-convergenza-auto" },
        { label: "Quando cambiare i dischi freno", href: "/it/blog/quando-cambiare-dischi-freno" },
        { label: "Usura irregolare pneumatici", href: "/it/blog/usura-irregolare-pneumatici-cause" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "perche-volante-auto-vibra",
  cta: {
    kind: "symptom",
    headline: "Conserva lo storico di pneumatici, freni e convergenza",
    endHeadline: "Controlla quando hai effettuato gli ultimi lavori",
    image: "log",
    subtitle: "Conserva equilibrature, convergenze e interventi sui freni.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Perché vibra il volante dell'auto | CarCare Diary",
    description: "Il volante vibra in autostrada, in frenata o dopo una buca? Scopri le possibili cause tra gomme, equilibratura, freni e sospensioni.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-steering-wheel-shaking" },
      { hreflang: "fr", path: "/fr/blog/volant-voiture-tremble-causes" },
      { hreflang: "de", path: "/de/blog/lenkrad-vibriert-ursachen" },
      { hreflang: "es", path: "/es/blog/volante-vibra-causas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-steering-wheel-shaking" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsMySteeringWheelShakingIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
