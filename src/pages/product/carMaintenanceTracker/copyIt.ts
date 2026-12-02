import type { CarMaintenanceTrackerCopy } from "./types";

export const carMaintenanceTrackerCopyIt: CarMaintenanceTrackerCopy = {
  pageFaqs: [
    {
      question: "Che cos'è un'app per la manutenzione auto?",
      answer:
        "Permette di registrare tagliandi e riparazioni, monitorare il chilometraggio, ricevere promemoria e conservare lo storico del veicolo in un unico posto. CarCare Diary è disponibile gratuitamente per iPhone e Android.",
    },
    {
      question: "Quale manutenzione posso registrare con CarCare Diary?",
      answer:
        "Cambi d'olio, pastiglie dei freni, filtri, candele, rotazione degli pneumatici, cambi di liquidi, batterie, controlli e altri lavori. Ogni voce comprende data, chilometri, specifiche e note.",
    },
    {
      question: "Come funzionano i promemoria dei tagliandi?",
      answer:
        "L'app calcola quando si avvicina un intervento partendo dallo storico registrato, dal contachilometri attuale e dagli intervalli impostati. Mostra lo stato di scadenza per ogni tipo di manutenzione.",
    },
    {
      question: "Posso tenere traccia del chilometraggio?",
      answer:
        "Sì. Aggiorni il contachilometri nell'app, che usa il valore per calcolare gli interventi futuri. Anche le singole voci dello storico conservano il chilometraggio al momento del servizio.",
    },
    {
      question: "Posso condividere lo storico della mia auto?",
      answer:
        "Sì. Puoi generare un link pubblico agli interventi condivisibili del veicolo, utile quando lo vendi. I potenziali acquirenti possono consultare i registri disponibili prima di decidere.",
    },
    {
      question: "CarCare Diary è gratuita?",
      answer:
        "È gratuita per un veicolo, con registro manutenzione, chilometraggio, promemoria e storico condivisibile. Base copre fino a 3 veicoli; Pro permette di gestirne di più secondo il piano in vigore.",
    },
  ],
  seo: {
    title: "App manutenzione auto: tagliandi, chilometri e promemoria | CarCare Diary",
    description:
      "Tieni sotto controllo la manutenzione auto, registra i tagliandi, aggiorna i chilometri e ricevi promemoria. Storico ordinato e condivisibile.",
    path: "/it/app-manutenzione-auto",
    jsonLdSoftwareDescription:
      "App per registrare tagliandi e riparazioni, monitorare i chilometri, ricevere promemoria e condividere lo storico della manutenzione auto.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "App per la manutenzione auto",
    titleAccent: "Tagliandi, chilometraggio e promemoria sempre in ordine",
    body:
      "Un'app per la manutenzione auto ti permette di registrare ogni intervento, dai cambi d'olio ai freni e agli pneumatici, con data, chilometraggio e note. Con CarCare Diary puoi farlo gratuitamente su iPhone e Android, con promemoria e uno storico condivisibile.",
    subline: "Gratis per iPhone e Android",
  },
  whatItHelps: {
    eyebrow: "Funzionalità",
    heading: "Cosa ti aiuta a fare un'app per la manutenzione auto",
    intro:
      "Un'app per la manutenzione sostituisce ricevute dimenticate, appunti sparsi e scadenze mancate con un registro unico e sempre aggiornato.",
    benefits: [
      {
        title: "Registra ogni intervento",
        description:
          "Annota cambi d'olio, lavori ai freni, filtri, rabbocchi, controlli e qualsiasi altra manutenzione necessaria. Salva data, chilometri e note per ogni voce.",
      },
      {
        title: "Ricevi promemoria per i tagliandi",
        description:
          "Scopri quando si avvicina il prossimo intervento in base allo storico registrato, al chilometraggio attuale e agli intervalli impostati. Non devi più ricordare a memoria l'ultimo cambio d'olio.",
      },
      {
        title: "Controlla il chilometraggio",
        description:
          "Aggiorna il contachilometri per mantenere precisi gli intervalli. Il chilometraggio degli interventi resta collegato al piano di manutenzione.",
      },
      {
        title: "Costruisci lo storico manutenzione",
        description:
          "Ogni intervento si aggiunge a un registro ordinato. Puoi filtrare per categoria e consultare i lavori eseguiti nel tempo.",
      },
      {
        title: "Condividi i registri quando vendi l'auto",
        description:
          "Crea un link pubblico allo storico condivisibile. I potenziali acquirenti possono verificare gli interventi documentati prima dell'acquisto.",
      },
    ],
    guidePrefix: "Per imparare a registrare la manutenzione con regolarità, consulta",
    guideLinkLabel: "la guida alla manutenzione",
    guidePath: "/it/blog/come-registrare-manutenzione-auto",
  },
  appVsNotes: {
    eyebrow: "Perché usare un'app",
    heading: "Appunti e ricevute non bastano sempre",
    intro:
      "Molti automobilisti si affidano alla memoria o a una pila di ricevute. Un'app dedicata rende più semplice gestire le scadenze e tenere traccia di ciò che è stato fatto.",
    withoutHeading: "Senza un'app",
    withHeading: "Con CarCare Diary",
    oldWay: [
      "Ricevute cartacee che si perdono o scoloriscono",
      "Cercare di ricordare l'ultimo cambio d'olio",
      "Nessun avviso finché non si presenta un problema",
      "Poche informazioni da mostrare quando vendi l'auto",
      "Non sapere quale manutenzione si avvicina",
      "Note sparse tra telefono, email e vano portaoggetti",
    ],
    newWay: [
      "Ogni intervento registrato in un unico posto",
      "Data e chilometraggio dell'ultimo intervento subito disponibili",
      "Promemoria basati su chilometri e storico reale",
      "Link condivisibile allo storico degli interventi",
      "Vista chiara dei lavori in scadenza",
      "Un unico registro ordinato, consultabile dal telefono",
    ],
  },
  whoItsFor: {
    eyebrow: "A chi serve",
    heading: "Pensata per chi usa l'auto ogni giorno",
    intro: "CarCare Diary è utile a chi vuole gestire la manutenzione del proprio veicolo con più ordine e meno incertezze.",
    personas: [
      {
        title: "Chi usa l'auto tutti i giorni",
        description:
          "Vuoi ricordare cambi d'olio, filtri e tagliandi senza dipendere da scontrini e appunti.",
      },
      {
        title: "Famiglie con più auto",
        description:
          "Mantieni i registri dei veicoli di casa in un unico account. Ogni auto ha una propria scheda, uno storico e promemoria dedicati, secondo il piano.",
      },
      {
        title: "Chi vuole vendere l'auto",
        description:
          "Uno storico documentato può rassicurare gli acquirenti e aiutarti a giustificare il prezzo richiesto. Condividilo con un link.",
      },
    ],
    multiVehiclePrefix: "Gestisci più mezzi?",
    fleetManagementLabel: "Scopri l'app per la gestione della manutenzione delle flotte",
    fleetManagementPath: "/it/gestione-manutenzione-flotte",
    fleetMaintenanceLabel: "Manutenzione flotte",
    fleetMaintenancePath: "/it/app-manutenzione-flotte",
  },
  faq: {
    eyebrow: "Domande frequenti",
    heading: "Domande frequenti sulle app per la manutenzione auto",
    intro: "Come funziona il monitoraggio degli interventi e cosa puoi fare con CarCare Diary.",
  },
  cta: {
    eyebrow: "Scarica l'app",
    heading: "Inizia a registrare la manutenzione della tua auto",
    body:
      "CarCare Diary è gratuita per iPhone e Android. Registra gli interventi, aggiorna i chilometri, ricevi promemoria e condividi lo storico.",
    link1Label: "Storico manutenzione",
    link1Path: "/it/storico-manutenzione-auto",
    link2Label: "Registro manutenzione",
    link2Path: "/it/registro-manutenzione-auto",
    link3Label: "Checklist manutenzione auto",
    link3Path: "/it/blog/checklist-manutenzione-auto",
  },
  images: {
    carPageAlt:
      "Dashboard di CarCare Diary con manutenzione, chilometraggio e categorie di intervento",
    addingLogAlt: "Schermata per aggiungere un intervento in CarCare Diary con chilometraggio e note",
  },
};
