import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/come-registrare-manutenzione-auto";

const faqs = [
  {
    question: "Qual è il modo migliore per registrare la manutenzione dell'auto?",
    answer: "Quello che riesci a usare con regolarità. Per molte persone un'app è pratica perché il registro è sempre sul telefono; vanno bene anche un quaderno o un foglio elettronico. L'importante è segnare subito tipo di intervento, data, chilometri e dettagli tecnici disponibili.",
  },
  {
    question: "È importante annotare il chilometraggio a ogni tagliando?",
    answer: "Sì. Serve a capire quanti chilometri sono trascorsi dall'ultimo lavoro e quando un intervento basato sulla percorrenza potrebbe tornare necessario. Registra insieme la data e la lettura del contachilometri.",
  },
  {
    question: "Posso conservare lo storico della manutenzione in formato digitale?",
    answer: "Sì. Con CarCare Diary puoi creare registrazioni con data, chilometraggio, ricambi e note, consultarle dal telefono e condividere i dati che la vista pubblica rende disponibili.",
  },
  {
    question: "Quali informazioni minime deve contenere una voce di manutenzione?",
    answer: "Tipo di intervento, data e chilometraggio. Quando possibile, aggiungi marca e codice dei ricambi, specifiche dei liquidi, misure degli pneumatici e osservazioni dell'officina.",
  },
  {
    question: "Come posso registrare la manutenzione di più auto?",
    answer: "Mantieni uno storico separato per ciascun veicolo. CarCare Diary permette un veicolo con il piano Free e fino a tre con Base; Pro offre la gestione di più veicoli secondo le condizioni del piano vigente. Ogni auto ha i propri interventi e il proprio contachilometri.",
  },
  {
    question: "CarCare Diary è gratis?",
    answer: "Sì. Il piano Free consente di gestire un'auto e registrarne manutenzione e chilometraggio. Sono disponibili piani a pagamento per più veicoli e funzionalità aggiuntive, tra cui analisi avanzate delle spese.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Registrare la manutenzione auto",
  hero: {
    category: "Guide",
    readTime: "5 min di lettura",
    title: "Come tenere traccia della manutenzione dell'auto?",
    lede: "Per tenere un registro affidabile della manutenzione, **annota ogni intervento con il tipo di lavoro, la data e il chilometraggio appena viene eseguito**, conserva le informazioni nello stesso posto e controlla le scadenze prima di andare in officina. Poche abitudini ripetute nel tempo costruiscono uno storico utile per tutta la vita dell'auto.",
  },
  blocks: [
    { type: "heading", text: "Perché conviene registrare la manutenzione" },
    { type: "paragraph", text: "Uno storico ordinato risponde a domande concrete: quando è stato sostituito il liquido dei freni? A quanti chilometri è stato fatto l'ultimo tagliando? Le candele sono state già cambiate? È particolarmente utile quando un meccanico chiede informazioni, quando devi programmare la manutenzione o quando un potenziale acquirente vuole conoscere i lavori effettuati." },
    { type: "paragraph", text: "I registri aiutano anche a individuare interventi ricorrenti e a capire il costo complessivo delle riparazioni. Cercare di ricostruire anni di lavori a memoria o da ricevute sparse è molto più difficile." },
    { type: "primaryCta" },
    { type: "heading", text: "Che cosa annotare a ogni intervento" },
    { type: "paragraph", text: "Comincia dai primi tre dati e aggiungi gli altri quando disponibili:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tipo di lavoro:** scrivi un intervento specifico, ad esempio «Cambio olio sintetico 0W-30 e filtro Bosch», anziché soltanto «tagliando». In futuro sarà più facile verificare cosa è stato fatto.",
        "**Data:** indica il giorno preciso, non unicamente il mese o l'anno. Serve a ordinare lo storico e a controllare gli intervalli temporali.",
        "**Chilometraggio:** registra la lettura del contachilometri al momento dell'intervento, indispensabile per le scadenze basate sui chilometri.",
        "**Ricambi e liquidi:** conserva viscosità dell'olio, specifiche dei fluidi, codici dei filtri, marca e misura degli pneumatici o altre informazioni tecniche.",
        "**Note:** aggiungi osservazioni del meccanico, anomalie riscontrate e lavori consigliati per la visita successiva.",
        "**Costo, facoltativo:** annotare le spese è utile per il bilancio di manutenzione. Le funzioni di analisi avanzata delle spese nell'app dipendono dal piano sottoscritto.",
      ],
    },
    { type: "paragraph", text: "Anche una registrazione breve con tipo, data e chilometraggio è molto meglio di nessuna registrazione." },
    { type: "heading", text: "Cinque abitudini per costruire uno storico affidabile" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Aggiorna regolarmente il chilometraggio.** Non farlo soltanto quando porti la macchina in officina: una lettura recente rende più utili gli avvisi e i confronti tra interventi.",
        "**Registra il lavoro appena finito.** Hai ancora a disposizione la fattura e ricordi i particolari. Aspettare mesi aumenta il rischio di date, chilometri e ricambi inesatti.",
        "**Conserva tutto in un unico posto.** Può essere un'app, un quaderno o un foglio di calcolo. La cosa importante è non disperdere le informazioni tra email, fotografie e documenti diversi.",
        "**Controlla periodicamente cosa si avvicina alla scadenza.** Ogni pochi mesi confronta gli ultimi interventi con le indicazioni del costruttore: olio, pneumatici, filtri e liquidi possono avere intervalli differenti.",
        "**Tieni il registro accessibile.** Deve essere semplice consultarlo in officina, durante pratiche sul veicolo o al momento della vendita. Lo smartphone è comodo, ma anche una cartella cartacea ben organizzata funziona.",
      ],
    },
    { type: "heading", text: "Errori comuni nella gestione della manutenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Non riportare i chilometri:** senza il contachilometri, una data da sola non dice quanto è stato usato il veicolo dopo un intervento.",
        "**Conservare soltanto le ricevute:** sono importanti, ma possono perdersi, non comprendere i lavori fai-da-te e non formare da sole una cronologia consultabile.",
        "**Dimenticare le specifiche:** segnare soltanto «olio cambiato» obbliga a ricercare nuovamente viscosità e filtro al prossimo servizio.",
        "**Aggiungere più interventi tutti insieme mesi dopo:** è più facile commettere errori o dimenticare del tutto un lavoro.",
        "**Perdere lo storico quando si vende l'auto:** una documentazione ordinata può aiutare l'acquirente a capire come il veicolo è stato curato. Sul nuovo veicolo conviene iniziare subito un registro separato.",
      ],
    },
    { type: "heading", text: "Come può aiutarti CarCare Diary" },
    { type: "paragraph", text: "CarCare Diary è un'app per iPhone e Android che permette di organizzare gli interventi senza dover ricostruire tutto da documenti sparsi. Il valore dipende comunque dalla costanza con cui inserisci i dati." },
    {
      type: "list",
      variant: "check",
      items: [
        "**Registra gli interventi:** tipo di lavoro, data, chilometraggio, specifiche e note per costruire uno storico organizzato.",
        "**Aggiorna il contachilometri:** mantiene più utili le informazioni sulle scadenze legate all'utilizzo dell'auto.",
        "**Consulta i lavori precedenti:** ritrova interventi e date quando sei in officina o devi programmare il prossimo controllo.",
        "**Condividi uno storico leggibile:** un link pubblico in sola lettura mostra i campi previsti dalla vista condivisa, non necessariamente ogni informazione privata o finanziaria presente nell'app.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Checklist manutenzione auto", href: "/it/blog/checklist-manutenzione-auto" },
        { label: "Registro digitale della manutenzione", href: "/it/registro-manutenzione-auto" },
        { label: "Storico di manutenzione auto", href: "/it/storico-manutenzione-auto" },
        { label: "App per la manutenzione auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "come-registrare-manutenzione-auto",
  cta: {
    kind: "records",
    headline: "Tutti gli interventi di manutenzione in un unico posto",
    endHeadline: "Inizia oggi lo storico della tua auto",
    image: "log",
    subtitle: "Registra tagliandi, chilometri e note per uno storico più utile.",
    endSubtitle: "Consulta lo storico di ogni veicolo in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Come registrare la manutenzione auto | CarCare Diary",
    description: "Scopri come annotare tagliandi, chilometraggio, ricambi e interventi per avere uno storico di manutenzione dell'auto chiaro e sempre consultabile.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-track-car-maintenance" },
      { hreflang: "fr", path: "/fr/blog/comment-suivre-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/autowartung-dokumentieren" },
      { hreflang: "es", path: "/es/blog/como-registrar-mantenimiento-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-track-car-maintenance" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const howToTrackCarMaintenanceIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
