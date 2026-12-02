import type { SmbFleetPageCopy } from "../shared/smbFleetPageTypes";

export const carRentalFleetMaintenanceAppCopyIt: SmbFleetPageCopy = {
  pageFaqs: [
    {
      question: "Posso usare CarCare Diary per una piccola flotta di auto a noleggio?",
      answer:
        "Sì. Ogni mezzo ha una scheda, un registro interventi, una cronologia dei chilometri e promemoria dedicati. Puoi registrare diversi lavori e condividere la parte pubblica dello storico quando serve, in base ai limiti del piano.",
    },
    {
      question: "CarCare Diary gestisce prenotazioni o contratti di noleggio?",
      answer:
        "No. L'app serve a conservare manutenzione, chilometraggio e promemoria, non prenotazioni, contratti, pagamenti o gestione delle consegne. Per queste funzioni occorre un sistema separato.",
    },
    {
      question: "Posso programmare la manutenzione per chilometraggio?",
      answer:
        "Sì. Inserisci il valore del contachilometri e imposti intervalli per chilometri, data o entrambi, per esempio ogni 10.000 km. Ogni intervento salva la lettura del momento.",
    },
    {
      question: "Posso tenere separato lo storico delle diverse auto?",
      answer:
        "Sì. Ogni veicolo ha un registro, un chilometraggio e scadenze proprie. Puoi aprire lo storico di qualsiasi mezzo senza mescolare i dati.",
    },
    {
      question: "Posso condividere i registri di un'auto a noleggio?",
      answer:
        "Sì. Un link pubblico permette di visualizzare gli interventi e i campi condivisibili del mezzo senza creare un account. È utile per officine, partner o trattative di vendita.",
    },
    {
      question: "Quanti veicoli posso gestire?",
      answer:
        "Il piano gratuito comprende un veicolo; Base fino a tre e Pro ne supporta di più secondo le condizioni attuali.",
    },
  ],
  seo: {
    title: "App manutenzione flotte autonoleggio | CarCare Diary",
    description:
      "Registra tagliandi, chilometri, promemoria e storico della manutenzione delle auto a noleggio. App semplice per piccole flotte.",
    path: "/it/manutenzione-flotte-autonoleggio",
    jsonLdSoftwareDescription:
      "App per la manutenzione delle auto a noleggio con registro interventi, chilometraggio e promemoria separati per ciascun veicolo.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "App per la manutenzione delle flotte a noleggio",
    titleAccent: "Registri e scadenze per ogni auto",
    body:
      "CarCare Diary è un'app mobile gratuita per iniziare a gestire la manutenzione delle auto a noleggio. Tieni sotto controllo tagliandi, chilometri, promemoria e storico per ciascun mezzo senza fogli di calcolo o sistemi complicati. I piani multi-veicolo sono disponibili a pagamento.",
    subline: "Gratis per iniziare · Piani per più veicoli",
    imageAlt: "CarCare Diary per la manutenzione di auto a noleggio con registri degli interventi",
  },
  problem: {
    heading: "Auto guidate da persone diverse: lo storico diventa subito complicato",
    body:
      "Quando la stessa auto viene utilizzata da più conducenti, le ricevute si perdono, qualche intervento viene dimenticato e non è facile rispondere alla domanda «quando è stata fatta l'ultima manutenzione?». CarCare Diary conserva un registro ordinato per veicolo, consultabile dal telefono quando serve.",
  },
  features: {
    heading: "Controllo della manutenzione per le flotte a noleggio",
    intro:
      "Niente prenotazioni, assegnazione corse o GPS: solo registri manutenzione e promemoria per ogni mezzo.",
    items: [
      {
        title: "Manutenzione separata per auto",
        description:
          "Ogni veicolo a noleggio ha una scheda e un registro dedicato. Cambi d'olio, freni, pneumatici e filtri sono collegati al mezzo corretto.",
      },
      {
        title: "Chilometri e date degli interventi",
        description:
          "Registra la lettura del contachilometri a ogni lavoro, così sai quanti chilometri sono passati dall'ultima manutenzione.",
      },
      {
        title: "Scadenze a colpo d'occhio",
        description:
          "I promemoria si basano sullo storico reale e sui chilometri aggiornati. Scopri quando un mezzo richiede un intervento prima che vada in ritardo.",
      },
      {
        title: "Note, ricambi e liquidi",
        description:
          "Salva nome dell'officina, ricambi, fluidi utilizzati e altre osservazioni per ogni intervento.",
      },
      {
        title: "Cronologia per ciascun veicolo",
        description:
          "Tutti i lavori registrati rimangono ordinati per data e categoria. Consulta lo storico di una singola auto senza cercare tra documenti sparsi.",
      },
      {
        title: "Condivisione degli interventi",
        description:
          "Genera un link pubblico allo storico condivisibile per mostrare il lavoro documentato a partner, officine o potenziali compratori.",
      },
    ],
  },
  useCases: {
    heading: "Per chi è pensata l'app nelle flotte a noleggio",
    items: [
      {
        title: "Piccoli autonoleggi",
        detail:
          "Registra olio, pneumatici e manutenzione periodica delle auto, senza gestire fogli di calcolo per ogni mezzo.",
      },
      {
        title: "Noleggio tra privati",
        detail:
          "Conserva lo storico dei veicoli messi a disposizione su piattaforme peer-to-peer e condividi i registri rilevanti quando serve.",
      },
      {
        title: "Attività locali di autonoleggio",
        detail:
          "Mantieni i dati dei mezzi aziendali ordinati e individua gli interventi in arrivo prima che diventino urgenti.",
      },
      {
        title: "Veicoli aziendali condivisi",
        detail:
          "Registra lavori e scadenze dei mezzi usati da colleghi o reparti differenti, con uno storico per veicolo.",
      },
    ],
  },
  lightweight: {
    heading: "Dai registri sparsi a uno storico chiaro per ogni auto",
    intro:
      "Una flotta a noleggio ha bisogno di informazioni accessibili quando serve un intervento, non di un file che nessuno trova.",
    withoutLabel: "Senza CarCare Diary",
    withLabel: "Con CarCare Diary",
    without: [
      "Manutenzione dispersa tra ricevute e moduli",
      "Ricordi incompleti dei lavori effettuati",
      "Difficile vedere le scadenze dei vari veicoli",
      "Complicato mostrare la documentazione a chi compra o assicura",
    ],
    with: [
      "Ogni intervento con data e chilometri nel registro del mezzo",
      "Storico consultabile in qualsiasi momento",
      "Interventi in scadenza e scaduti visibili",
      "Link allo storico condivisibile del veicolo",
    ],
    calloutPrefix: "Puoi anche consultare:",
    calloutLinks: [
      { to: "/it/gestione-manutenzione-flotte", label: "Gestione manutenzione flotte" },
      { to: "/it/app-manutenzione-flotte", label: "App manutenzione flotte" },
    ],
  },
  faqHeading: "Domande frequenti",
  cta: {
    heading: "Tieni in ordine i registri della tua flotta a noleggio",
    body:
      "Inizia gratuitamente: annota tagliandi, aggiorna i chilometri e controlla le scadenze direttamente dal telefono.",
    alsoSeePrefix: "Vedi anche:",
    links: [
      { to: "/it/gestione-flotta-piccole-imprese", label: "Flotte di piccole imprese" },
      { to: "/it/app-manutenzione-auto", label: "App manutenzione auto" },
    ],
  },
};
