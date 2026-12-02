import type { FleetMaintenanceAppCopy } from "./types";

export const fleetMaintenanceAppCopyIt: FleetMaintenanceAppCopy = {
  pageFaqs: [
    {
      question: "Che cos'è un'app per la manutenzione flotte?",
      answer:
        "Serve a conservare interventi, chilometraggio e promemoria di più veicoli in un solo posto. CarCare Diary è pensata per le piccole flotte che hanno soprattutto bisogno di uno storico ordinato.",
    },
    {
      question: "Come vengono gestiti i registri manutenzione della flotta?",
      answer:
        "Ogni veicolo ha un diario separato. Registri cambi d'olio, freni, filtri, pneumatici e altri interventi, con data, km, ricambi e note.",
    },
    {
      question: "Posso impostare promemoria per ogni mezzo?",
      answer:
        "Sì. L'app calcola le scadenze dagli interventi registrati, dal chilometraggio attuale e dagli intervalli impostati per il veicolo.",
    },
    {
      question: "Come funziona il chilometraggio per una flotta?",
      answer:
        "Aggiorni manualmente il contachilometri per mezzo. La lettura aiuta i calcoli delle scadenze e viene conservata insieme agli interventi.",
    },
    {
      question: "Posso vedere i costi di manutenzione dei mezzi?",
      answer:
        "Puoi registrare le spese per intervento; i riepiloghi e le analisi dei costi dipendono dalle funzioni del piano. Ti aiutano a capire quali categorie e veicoli richiedono più spesa.",
    },
    {
      question: "Posso condividere lo storico di un veicolo?",
      answer:
        "Sì, attraverso un link pubblico alle informazioni condivisibili, consultabile senza account. È utile per meccanici, compratori o altri destinatari.",
    },
    {
      question: "CarCare Diary è gratuita per la manutenzione flotte?",
      answer:
        "Il piano gratuito comprende un veicolo. Base ne supporta fino a tre; Pro permette di gestirne di più alle condizioni vigenti. Registri, chilometraggio e storico condivisibile sono disponibili nel piano gratuito per il singolo veicolo.",
    },
  ],
  seo: {
    title: "App manutenzione flotte: tagliandi e promemoria | CarCare Diary",
    description:
      "Registra manutenzione, chilometraggio e scadenze di ogni veicolo della tua flotta. Una semplice app mobile per piccole aziende.",
    path: "/it/app-manutenzione-flotte",
    jsonLdSoftwareDescription:
      "App per registrare interventi e chilometraggio dei veicoli aziendali, con promemoria e storico manutenzione condivisibile.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "App per la manutenzione flotte",
    titleAccent: "Interventi, chilometri e promemoria in ordine",
    body:
      "CarCare Diary è un'app mobile gratuita per iniziare a organizzare la manutenzione dei mezzi aziendali. Registra ogni intervento, aggiorna i chilometri per veicolo e consulta le scadenze, tutto da un'app semplice. I piani a pagamento permettono di gestire più mezzi.",
    subline: "Gratis per iniziare · Piani multi-veicolo disponibili",
    imageAlt: "CarCare Diary per manutenzione flotte con registri degli interventi e promemoria",
  },
  features: {
    eyebrow: "Funzioni di manutenzione",
    heading: "La manutenzione di ogni veicolo, sempre sotto controllo",
    intro:
      "Registri, chilometraggio e scadenze per veicolo, a partire dagli interventi che annoti.",
    items: [
      {
        title: "Registro separato per veicolo",
        description:
          "Ogni mezzo ha un proprio diario manutenzione. Annota olio, freni, pneumatici, fluidi, filtri e altri lavori con data, chilometri, ricambi e note.",
      },
      {
        title: "Chilometraggio per ciascun mezzo",
        description:
          "Aggiorna il contachilometri di ogni veicolo. I chilometri sono collegati alle voci e permettono di calcolare intervalli più accurati.",
      },
      {
        title: "Promemoria per tipo di manutenzione",
        description:
          "Imposta intervalli per cambi d'olio, controlli ai freni, pneumatici e altri lavori periodici. CarCare Diary mostra cosa si avvicina alla scadenza.",
      },
      {
        title: "Storico completo degli interventi registrati",
        description:
          "Consulta cosa è stato fatto, quando e a quale chilometraggio, con voci organizzate per categoria e per mezzo.",
      },
      {
        title: "Monitoraggio dei costi",
        description:
          "Registra i costi dei servizi e consulta le spese dei veicoli. Le analisi dei costi e le viste aggregate dipendono dal piano.",
      },
      {
        title: "Registri condivisibili",
        description:
          "Genera un link pubblico agli interventi condivisibili del veicolo. Utile per un'officina o una vendita, senza account per chi apre la pagina.",
      },
    ],
    secondaryImageAlt:
      "Categorie di manutenzione e stato delle scadenze in CarCare Diary",
  },
  steps: {
    eyebrow: "Come funziona",
    heading: "Come gestire la manutenzione di più mezzi",
    intro:
      "Aggiungi il veicolo, aggiorna il chilometraggio e registra gli interventi, in pochi passaggi.",
    items: [
      {
        number: "01",
        title: "Aggiungi i veicoli",
        body:
          "Inserisci marca, modello, anno e targa, entro i limiti del piano. Ognuno avrà un registro e promemoria propri.",
      },
      {
        number: "02",
        title: "Inserisci il chilometraggio attuale",
        body:
          "Registra il contachilometri di ciascun mezzo come riferimento per le scadenze basate sui km.",
      },
      {
        number: "03",
        title: "Annota gli interventi",
        body:
          "Dopo ogni lavoro, aggiungi tipo di manutenzione, data, chilometri, ricambi e note.",
      },
      {
        number: "04",
        title: "Controlla le scadenze",
        body: "Consulta quali interventi sono in regola, in scadenza o già scaduti, per non dimenticare la manutenzione.",
      },
      {
        number: "05",
        title: "Aggiorna i chilometri regolarmente",
        body:
          "Mantieni aggiornato il contachilometri per migliorare il calcolo degli intervalli; bastano pochi passaggi nell'app.",
      },
    ],
  },
  who: {
    eyebrow: "A chi serve",
    heading: "Per le aziende che vogliono soprattutto registri e scadenze",
    intro: "CarCare Diary aiuta a organizzare la manutenzione di più veicoli.",
    personas: [
      {
        title: "Artigiani e imprese di servizio",
        description:
          "Edili, idraulici, elettricisti e altri professionisti con furgoni di lavoro che vogliono registrare i tagliandi di ogni mezzo.",
      },
      {
        title: "Chi gestisce più programmi di manutenzione",
        description:
          "Definisci gli intervalli e controlla le scadenze in base a ciò che è stato effettivamente registrato.",
      },
      {
        title: "Chi conserva la documentazione dei mezzi",
        description:
          "Aziende e privati che vogliono uno storico ordinato e condivisibile per ogni veicolo posseduto o gestito.",
      },
    ],
  },
  lightweight: {
    eyebrow: "Un'alternativa semplice",
    heading: "Le funzioni utili alla manutenzione, senza complicazioni",
    body1:
      "Per documentare la manutenzione, le piccole flotte non hanno bisogno di una piattaforma telematica completa. CarCare Diary si concentra su tagliandi e storico.",
    body2:
      "App mobile, registri chiari e promemoria per veicolo, senza hardware obbligatorio.",
    enterpriseLabel: "Le piattaforme enterprise",
    ccdLabel: "CarCare Diary",
    enterprise: [
      "Hardware GPS e telematica",
      "Punteggi sullo stile di guida",
      "Pianificazione dei percorsi e dispatch",
      "Integrazioni carte carburante e spese",
      "Processi normativi complessi",
      "Contratti enterprise e configurazione IT",
    ],
    ccd: [
      "Registro per ogni tipo di manutenzione",
      "Aggiornamento manuale dei chilometri",
      "Promemoria basati sui registri reali",
      "Costi manutenzione registrati per veicolo (secondo piano)",
      "Storico degli interventi condivisibile",
      "App mobile, senza hardware dedicato",
    ],
    relatedPrefix: "Consulta anche:",
    links: [
      { to: "/it/gestione-manutenzione-flotte", label: "Gestione manutenzione flotte" },
      { to: "/it/app-manutenzione-auto", label: "App manutenzione auto" },
      { to: "/it/registro-manutenzione-auto", label: "Registro manutenzione auto" },
    ],
  },
  faq: {
    eyebrow: "Domande frequenti",
    heading: "Domande frequenti sulla manutenzione flotte",
    intro:
      "Come CarCare Diary aiuta le piccole flotte a documentare gli interventi e a non perdere di vista le scadenze.",
  },
  cta: {
    eyebrow: "Scarica l'app",
    heading: "Tieni in ordine la manutenzione della tua flotta",
    body:
      "Inizia gratuitamente su iPhone e Android. Un registro per ogni mezzo, scadenze chiare e informazioni sempre consultabili.",
    links: [
      { to: "/it/gestione-manutenzione-flotte", label: "Gestione manutenzione flotte" },
      { to: "/it/storico-manutenzione-auto", label: "Storico manutenzione auto" },
      { to: "/it/blog/come-registrare-manutenzione-auto", label: "Come registrare la manutenzione" },
    ],
  },
};
