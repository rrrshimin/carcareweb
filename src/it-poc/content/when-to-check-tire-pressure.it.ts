import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-controllare-pressione-pneumatici";

const faqs = [
  {
    question: "Ogni quanto va controllata la pressione degli pneumatici?",
    answer: "Una raccomandazione comune è almeno una volta al mese e prima dei viaggi lunghi. Le gomme possono perdere pressione anche in assenza di forature; inoltre la temperatura esterna la modifica. Controlli mensili aiutano a intercettare i problemi prima che influiscano sulla tenuta di strada e sull'usura.",
  },
  {
    question: "Che cosa significa pressione a freddo e perché è importante?",
    answer: "È la pressione rilevata quando gli pneumatici non sono stati scaldati dalla guida, in genere dopo almeno 3 ore di sosta. Guidando, l'aria si scalda e la pressione aumenta. Poiché le indicazioni del costruttore si riferiscono a gomme fredde, misurarla subito dopo un tragitto può produrre una lettura più alta del valore effettivo a freddo.",
  },
  {
    question: "Qual è la pressione corretta in psi o bar per la mia auto?",
    answer: "Trovi il valore sulla targhetta nel vano della portiera del conducente o nel manuale. Usa quello, non la pressione massima stampata sul fianco della gomma. Su alcune auto sono previsti valori distinti per asse anteriore e posteriore, oppure per diversi carichi.",
  },
  {
    question: "Come influisce la temperatura sulla pressione delle gomme?",
    answer: "Come indicazione fisica approssimativa, la pressione cambia di circa 1 psi (0,07 bar) ogni 5,5 °C di variazione della temperatura esterna. Una gomma correttamente gonfiata d'estate può risultare sottogonfia quando arriva il freddo. È utile fare un controllo al cambio di stagione.",
  },
  {
    question: "Quali sono i rischi di circolare con gomme poco gonfie?",
    answer: "Uno pneumatico sgonfio flette più del previsto, produce calore e può degradarsi internamente più in fretta. Inoltre peggiora la precisione di guida, può allungare la frenata, aumenta i consumi e favorisce l'usura dei bordi del battistrada. Nei casi più gravi può cedere durante la marcia.",
  },
  {
    question: "Che cosa succede se la pressione è troppo alta?",
    answer: "Uno pneumatico troppo gonfio presenta una zona di contatto più piccola e rigida. Può ridurre l'aderenza, assorbire peggio gli urti e consumarsi soprattutto al centro del battistrada. Non superare abitualmente la pressione operativa consigliata dal costruttore.",
  },
  {
    question: "Come posso tenere traccia delle verifiche della pressione?",
    answer: "Registra data, ruote interessate e modifiche alla pressione. In CarCare Diary puoi annotare controlli, rotazioni e sostituzioni degli pneumatici in una cronologia di manutenzione per ogni veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando controllare la pressione degli pneumatici",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando controllare la pressione degli pneumatici?",
    lede: "La pressione delle gomme è uno dei controlli periodici più semplici e più trascurati. Incide su sicurezza, consumi, tenuta di strada e usura del battistrada. È buona norma verificarla **almeno una volta al mese e prima di ogni viaggio lungo**, attenendosi al valore prescritto per l'auto sull'etichetta nel vano della portiera del conducente o sul libretto d'uso e manutenzione. Non usare come riferimento la pressione massima stampata sul fianco dello pneumatico.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Controlla la pressione **almeno ogni mese** e prima di un viaggio lungo. Usa il valore consigliato **dal costruttore del veicolo**, non quello massimo indicato sul fianco della gomma. Effettua la misura con pneumatici freddi e tieni presente che anteriori e posteriori possono richiedere pressioni diverse.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Quando verificare la pressione delle gomme" },
    { type: "paragraph", text: "In alcune situazioni conviene prestare particolare attenzione al controllo:" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Una volta al mese",
          items: [
            "Le gomme perdono naturalmente una piccola quantità di pressione, anche senza forature o danni evidenti. Bastano pochi minuti per rilevare un calo graduale prima che influisca su maneggevolezza e consumo del battistrada.",
          ],
          variant: "bullet",
        },
        {
          title: "Prima di un viaggio lungo",
          items: [
            "Controllala prima di partire per un percorso prolungato, soprattutto se l'auto è rimasta ferma. Una pressione corretta limita la resistenza al rotolamento e l'accumulo di calore nella marcia autostradale.",
          ],
          variant: "bullet",
        },
        {
          title: "Quando cambiano sensibilmente le temperature",
          items: [
            "Con il freddo la pressione diminuisce; con il caldo aumenta. All'inizio dell'inverno e dell'estate controlla tutte e quattro le gomme e adegua la pressione se necessario, seguendo i valori a freddo del veicolo.",
          ],
          variant: "bullet",
        },
        {
          title: "Quando si accende la spia TPMS",
          items: [
            "Il sistema di monitoraggio della pressione (TPMS) segnala che uno o più pneumatici sono scesi significativamente sotto il valore previsto. Non ignorare l'avviso: fermati in un luogo sicuro, controlla le gomme e verifica la causa del calo. La spia si attiva dopo una determinata soglia e non sostituisce i controlli periodici.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Pressione a freddo: perché la misurazione è più affidabile" },
    { type: "paragraph", text: "I valori indicati dal costruttore si riferiscono alla **pressione a freddo**. In genere significa che l'auto è ferma da almeno **3 ore** o che ha percorso meno di **1,6 km** (1 miglio) a bassa velocità. Durante la guida l'aria all'interno degli pneumatici si riscalda e la lettura aumenta temporaneamente." },
    { type: "paragraph", text: "Per una misura attendibile, controlla le gomme prima di metterti in viaggio, ad esempio al mattino. Non sgonfiare uno pneumatico caldo per farlo corrispondere al valore raccomandato a freddo: ricontrollalo quando si sarà raffreddato." },
    { type: "heading", text: "Segnali di pressione troppo bassa" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Spia TPMS accesa",
          items: [
            "La spia può segnalare un calo importante in uno pneumatico o in più gomme. Su alcuni veicoli non indica quale ruota sia interessata: controllale tutte, secondo il manuale.",
          ],
          variant: "bullet",
        },
        {
          title: "Sterzo o comportamento dell'auto diversi dal solito",
          items: [
            "Una sensazione di sterzo pesante o poco preciso può dipendere da uno o più pneumatici sgonfi. Se la pressione tra le ruote anteriori è molto diversa, il veicolo potrebbe anche tendere da un lato.",
          ],
          variant: "bullet",
        },
        {
          title: "Gomma visibilmente afflosciata",
          items: [
            "Una pressione molto bassa può appiattire la zona di contatto con il suolo. Tuttavia, anche una perdita di **10-15 psi** (circa **0,7-1 bar**) rispetto al valore previsto può non essere evidente a occhio. Il controllo visivo non basta.",
          ],
          variant: "bullet",
        },
        {
          title: "Consumo di carburante aumentato",
          items: [
            "Le gomme poco gonfie aumentano la resistenza al rotolamento e, di conseguenza, possono far crescere i consumi. Se il consumo peggiora senza una spiegazione chiara, verifica anche la pressione.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa succede se trascuri la pressione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Usura irregolare o accelerata del battistrada, con riduzione della durata degli pneumatici.",
        "Risposta dello sterzo e prestazioni di frenata peggiori.",
        "Maggior consumo di carburante per l'aumento della resistenza al rotolamento.",
        "Più rischio di danni causati da buche e ostacoli, perché la gomma flette eccessivamente.",
        "In caso di sottogonfiaggio grave, rischio di surriscaldamento e cedimento dello pneumatico ad alta velocità.",
      ],
    },
    { type: "paragraph", text: "Anche gonfiare **troppo** non è una soluzione: un'impronta a terra ridotta può diminuire l'aderenza e favorire l'usura centrale del battistrada." },
    { type: "heading", text: "Come registrare i controlli della pressione" },
    { type: "paragraph", text: "Per ogni controllo puoi annotare:" },
    {
      type: "list",
      variant: "check",
      items: [
        "La **data** della verifica.",
        "Quali pneumatici sono stati gonfiati o regolati e quali interventi sono stati fatti.",
        "Eventuali cali anomali ripetuti, che potrebbero indicare una piccola foratura o una perdita dalla valvola.",
      ],
    },
    { type: "paragraph", text: "CarCare Diary consente di aggiungere registrazioni relative agli pneumatici con date e note, comprese verifiche della pressione, rotazioni e sostituzioni, per ricostruire gli interventi eseguiti su ogni auto. Non è un sistema TPMS e non legge automaticamente la pressione dei sensori." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Quando invertire gli pneumatici", href: "/it/blog/ogni-quanti-chilometri-invertire-pneumatici" },
        { label: "Quando sostituire la batteria dell'auto", href: "/it/blog/quando-cambiare-batteria-auto" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-controllare-pressione-pneumatici",
  cta: {
    kind: "interval",
    headline: "Registra i controlli degli pneumatici",
    endHeadline: "Tutte le informazioni sugli pneumatici in un unico posto",
    image: "log",
    subtitle: "Tieni in ordine date, note e manutenzioni delle gomme.",
    endSubtitle: "Registra gli interventi, tieni aggiornati i chilometri e conserva lo storico dell'auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando controllare la pressione degli pneumatici | CarCare Diary",
    description: "Ogni quanto controllare la pressione delle gomme, perché cambia con la temperatura, cosa significa TPMS e come registrare le verifiche.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-check-tire-pressure" },
      { hreflang: "fr", path: "/fr/blog/quand-verifier-pression-pneus" },
      { hreflang: "de", path: "/de/blog/wann-reifendruck-pruefen" },
      { hreflang: "es", path: "/es/blog/cuando-revisar-presion-neumaticos" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-check-tire-pressure" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToCheckTirePressureIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};