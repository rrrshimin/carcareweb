import type { SmbFleetPageCopy } from "../shared/smbFleetPageTypes";

export const smallBusinessFleetManagementAppCopyIt: SmbFleetPageCopy = {
  pageFaqs: [
    {
      question: "Qual è un'app adatta alla manutenzione di una piccola flotta aziendale?",
      answer:
        "Se vuoi soprattutto registri degli interventi, chilometraggi, promemoria e storico condivisibile, senza GPS o dispatch, un'app semplice come CarCare Diary può essere adatta a una piccola impresa.",
    },
    {
      question: "Serve il GPS per gestire la manutenzione dei veicoli?",
      answer:
        "No. GPS e telematica sono utili per operazioni in tempo reale, ma non necessari per registrare i tagliandi. CarCare Diary si basa su lavori registrati e chilometri che inserisci manualmente.",
    },
    {
      question: "Posso gestire più mezzi aziendali?",
      answer:
        "Sì. Ogni veicolo ha registro, chilometraggio e promemoria separati. Base copre fino a tre veicoli e Pro ne consente di più secondo il piano in vigore.",
    },
    {
      question: "Posso usare CarCare Diary al posto di un foglio di calcolo?",
      answer:
        "Sì. È pensata per organizzare la manutenzione di chi ora usa fogli o appunti. I registri sono strutturati e consultabili dal telefono, e gli interventi condivisibili possono essere mostrati tramite un link.",
    },
    {
      question: "Posso registrare furgoni e veicoli da lavoro?",
      answer:
        "Sì. Puoi aggiungere auto, furgoni, camion e altri mezzi a motore, inserendo marca, modello, anno e targa secondo il flusso dell'app.",
    },
    {
      question: "Come funzionano i promemoria di una piccola flotta?",
      answer:
        "Ogni mezzo ha un proprio calendario. Quando registri un intervento, l'app conserva data e chilometri e calcola la scadenza seguente in base all'intervallo, per esempio 10.000 km o sei mesi.",
    },
  ],
  seo: {
    title: "Gestione manutenzione flotte per piccole imprese | CarCare Diary",
    description:
      "Organizza manutenzione, chilometri e promemoria di auto e furgoni aziendali. Una semplice app per registrare gli interventi di piccoli parchi veicoli.",
    path: "/it/gestione-flotta-piccole-imprese",
    jsonLdSoftwareDescription:
      "App per piccole imprese che devono gestire i registri manutenzione, i chilometri, i promemoria e lo storico dei veicoli aziendali.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Gestione della manutenzione flotte per piccole imprese",
    titleAccent: "Senza software complicati",
    body:
      "CarCare Diary è un'app mobile gratuita per iniziare a seguire la manutenzione di auto, furgoni e altri mezzi aziendali. Registra interventi, chilometri, scadenze e storico senza dover adottare una piattaforma enterprise. La gestione di più mezzi dipende dal piano.",
    subline: "Gratis per iniziare · Piani multi-veicolo · Nessun GPS necessario",
    imageAlt: "CarCare Diary per piccole flotte aziendali con registro manutenzione dei mezzi",
  },
  problem: {
    heading: "Le piccole flotte spesso si affidano a memoria, ricevute e fogli di calcolo",
    body:
      "Quando la manutenzione viene annotata tra messaggi, email e fogli separati, basta un turno di lavoro intenso per dimenticare un tagliando. Un registro organizzato per mezzo aiuta a sapere cosa è stato fatto, a quanti chilometri e quale intervento si avvicina.",
  },
  features: {
    heading: "Il controllo della manutenzione pensato per una piccola impresa",
    intro:
      "Nessun GPS, dispatch o gestione del personale: registri, chilometri e promemoria per i veicoli aziendali.",
    items: [
      {
        title: "Registro manutenzione per ogni veicolo",
        description:
          "Annota olio, freni, pneumatici, filtri, riparazioni e controlli con data, chilometraggio e note. Ogni mezzo conserva lo storico separato.",
      },
      {
        title: "Monitoraggio chilometraggio",
        description:
          "Registra il contachilometri a ogni intervento e aggiorna il valore attuale. Sai quanti chilometri sono passati dall'ultimo lavoro.",
      },
      {
        title: "Promemoria per data e chilometri",
        description:
          "Imposta scadenze in base alla distanza percorsa, al tempo o a entrambi e consulta gli interventi in arrivo.",
      },
      {
        title: "Panoramica delle scadenze",
        description:
          "Vedi quali mezzi e categorie richiedono attenzione, senza dover ricostruire tutto a memoria.",
      },
      {
        title: "Note e storico manutenzione",
        description:
          "Registra officina, ricambi, liquidi e osservazioni. Lo storico è disponibile quando devi verificare cosa è stato fatto.",
      },
      {
        title: "Registri condivisibili",
        description:
          "Crea un link pubblico agli interventi condivisibili per officine, partner o potenziali acquirenti. Chi riceve il link non deve installare l'app.",
      },
    ],
  },
  useCases: {
    heading: "Chi usa CarCare Diary per le piccole flotte",
    items: [
      {
        title: "Artigiani e imprese di servizio",
        detail:
          "Idraulici, elettricisti, tecnici degli impianti e altri professionisti con furgoni che vogliono organizzare i tagliandi.",
      },
      {
        title: "Consegne e attività locali",
        detail:
          "Piccole imprese di consegna, corrieri e aziende con uno o pochi mezzi da mantenere efficienti.",
      },
      {
        title: "Auto aziendali e immobiliari",
        detail:
          "Veicoli commerciali, auto dei dipendenti o mezzi usati negli appuntamenti con i clienti che richiedono registri ordinati.",
      },
      {
        title: "Squadre con mezzi condivisi",
        detail:
          "Uffici, associazioni o imprese in cui più persone utilizzano gli stessi veicoli e serve uno storico chiaro degli interventi.",
      },
    ],
  },
  lightweight: {
    heading: "Perché un'app mobile può bastare a molte piccole flotte",
    intro:
      "Le piattaforme enterprise sono costruite per grandi operazioni e responsabili flotte dedicati. Per un'impresa con pochi mezzi, spesso bastano registri, scadenze e storico facilmente consultabili dal telefono.",
    withoutLabel: "Senza CarCare Diary",
    withLabel: "Con CarCare Diary",
    calloutPrefix: "Cerchi una panoramica più ampia?",
    calloutLinks: [
      { to: "/it/gestione-manutenzione-flotte", label: "Gestione manutenzione flotte" },
      { to: "/it/app-manutenzione-flotte", label: "App manutenzione flotte" },
    ],
    without: [
      "Registri dispersi tra WhatsApp, email e ricevute",
      "Ci si affida alla memoria",
      "Le scadenze dei diversi mezzi sono poco chiare",
      "Documenti disordinati quando un mezzo viene venduto o controllato",
    ],
    with: [
      "Manutenzione registrata per mezzo con data e chilometri",
      "Promemoria basati sullo storico degli interventi",
      "Vista delle manutenzioni in arrivo e scadute",
      "Storico condivisibile quando serve",
    ],
  },
  faqHeading: "Domande frequenti",
  cta: {
    heading: "Tieni sotto controllo la manutenzione dei mezzi aziendali",
    body:
      "Inizia gratuitamente. Registri ordinati per ogni veicolo, promemoria e storico sempre a portata di telefono.",
    alsoSeePrefix: "Vedi anche:",
    links: [
      { to: "/it/manutenzione-flotte-autonoleggio", label: "Flotte autonoleggio" },
      { to: "/it/promemoria-manutenzione-auto", label: "Promemoria manutenzione" },
      { to: "/it/app-manutenzione-auto", label: "App manutenzione auto" },
    ],
  },
};
