import type { ShareCarMaintenanceHistoryCopy } from "./types";

export const shareCarMaintenanceHistoryCopyIt: ShareCarMaintenanceHistoryCopy = {
  pageFaqs: [
    {
      question: "Come posso condividere lo storico manutenzione della mia auto?",
      answer:
        "Apri la scheda del veicolo in CarCare Diary e usa la funzione di condivisione. L'app crea un link pubblico di sola lettura che puoi inviare a chi vuoi. Il destinatario apre la pagina nel browser senza scaricare l'app.",
    },
    {
      question: "Quali informazioni mostra lo storico condiviso?",
      answer:
        "Le informazioni pubbliche previste per la scheda del veicolo e gli interventi condivisibili, con date, chilometri, specifiche e note disponibili. Non tutti i campi interni dell'app vengono necessariamente mostrati: le informazioni finanziarie e le tipologie private possono essere escluse.",
    },
    {
      question: "Chiunque può vedere la pagina condivisa?",
      answer:
        "Chi possiede il link può aprire la pagina pubblica in sola lettura. Gestisci il link dalle impostazioni del veicolo secondo le opzioni disponibili nell'app.",
    },
    {
      question: "Condividere lo storico aiuta a vendere l'auto?",
      answer:
        "Può aiutare a rispondere alle domande sulla manutenzione. Chi compra vede gli interventi documentati senza che tu debba raccogliere e inviare ricevute una per una.",
    },
    {
      question: "Posso inviare lo storico al mio meccanico?",
      answer:
        "Sì. Puoi inviare il link prima dell'appuntamento perché l'officina consulti gli interventi e i dettagli pubblicamente visibili, riducendo la necessità di ricostruire tutto a voce.",
    },
    {
      question: "CarCare Diary è gratuita?",
      answer:
        "Sì, per un veicolo, compresa la funzione di storico condivisibile. Base copre fino a 3 veicoli; Pro permette di gestirne di più secondo il piano in vigore.",
    },
  ],
  seo: {
    title: "Condividere lo storico manutenzione auto con un link | CarCare Diary",
    description:
      "Condividi gli interventi di manutenzione della tua auto con acquirenti, familiari e officine mediante un link pubblico di sola lettura.",
    path: "/it/condividere-storico-manutenzione-auto",
    jsonLdSoftwareDescription:
      "Condividi lo storico manutenzione del veicolo con un link pubblico di sola lettura generato dal registro CarCare Diary.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Condividi lo storico manutenzione auto",
    titleAccent: "con un semplice link pubblico",
    body:
      "CarCare Diary genera un link pubblico di sola lettura agli interventi condivisibili della tua auto. Puoi inviarlo a chi vuole acquistarla, al tuo meccanico o a un familiare: lo apriranno nel browser senza dover installare l'app.",
    subline: "Gratis per iPhone e Android",
    imageAlt: "Pagina CarCare Diary con lo storico degli interventi condiviso e visualizzato nel browser",
  },
  whyItHelps: {
    eyebrow: "Perché è utile",
    heading: "Perché condividere lo storico aiuta quando vendi l'auto",
    intro:
      "Uno storico consultabile rende più semplice mostrare quali interventi sono stati registrati e rispondere alle domande di chi è interessato.",
    cards: [
      {
        title: "Maggiore fiducia prima della visita",
        body: "Invia il link nell'annuncio o nel primo messaggio. L'acquirente può esaminare la manutenzione documentata prima di vedere la vettura.",
      },
      {
        title: "Meno informazioni da raccontare a memoria",
        body: "Un registro con date e chilometri offre più dettagli di una descrizione a voce. Ogni voce mostra ciò che hai annotato nel tempo.",
      },
      {
        title: "Niente documenti da raccogliere",
        body: "Il registro è già nell'app. Apri la funzione di condivisione, copia il link e invialo, senza dover preparare una raccolta di foto e ricevute.",
      },
    ],
  },
  whatItShows: {
    eyebrow: "Cosa è incluso",
    heading: "Cosa mostra la pagina dello storico condiviso",
    intro:
      "La pagina pubblica mostra informazioni selezionate del veicolo e gli interventi condivisibili, non necessariamente tutti i dati privati conservati nell'app.",
    items: [
      { label: "Scheda del veicolo", detail: "Marca, modello, anno e le note sul veicolo previste nella pagina condivisa." },
      {
        label: "Interventi visibili",
        detail:
          "Le manutenzioni registrate che rientrano nello storico pubblico: olio, freni, filtri, pneumatici, liquidi e altri lavori compatibili con la condivisione.",
      },
      {
        label: "Chilometraggio degli interventi",
        detail: "Lettura del contachilometri collegata alle singole voci pubblicate, utile per capire quando è stato svolto un lavoro.",
      },
      {
        label: "Specifiche e note condivisibili",
        detail: "Gradazione olio, riferimenti dei ricambi e osservazioni salvate nelle voci visibili.",
      },
      {
        label: "Categorie di manutenzione",
        detail: "Interventi raggruppati per tipo per capire quali lavori sono stati documentati.",
      },
      {
        label: "Un solo link pubblico",
        detail: "Una pagina che si apre da browser su computer o telefono, senza necessità di installare l'app.",
      },
    ],
    screenshotAlt: "Registro manutenzione CarCare Diary con storico degli interventi ordinato per categoria",
  },
  readOnly: {
    heading: "Solo lettura: il controllo rimane a te",
    intro:
      "Chi riceve il link può consultare i dati condivisi, ma non modificare il registro.",
    points: [
      "I visitatori possono vedere lo storico, non modificare gli interventi.",
      "Per aprire la pagina non serve un account.",
      "Sei tu a decidere cosa registrare nell'app.",
      "La condivisione può essere gestita dalle impostazioni del veicolo secondo le funzioni attuali.",
      "La pagina riflette i registri condivisibili aggiornati.",
      "Il link funziona nei browser desktop e mobile.",
    ],
  },
  whoItsFor: {
    eyebrow: "A chi serve",
    heading: "Uno storico utile in molte situazioni",
    personas: [
      {
        who: "Privati che vendono l'auto",
        body: "Invia lo storico a chi chiede informazioni. Chi è interessato può consultarlo prima di fissare una visita.",
      },
      {
        who: "Meccanici e officine",
        body: "Condividi il link prima dell'appuntamento. L'officina può vedere gli interventi e le note disponibili nello storico pubblico.",
      },
      {
        who: "Famiglie che condividono un veicolo",
        body: "Tieni informate le persone di casa sulla manutenzione senza dare loro accesso alla gestione dell'app.",
      },
    ],
    relatedPrefix: "Vedi anche:",
    relatedLinks: [
      { to: "/it/app-storico-manutenzione-auto", label: "App storico manutenzione auto" },
      { to: "/it/storico-manutenzione-auto", label: "Storico manutenzione auto" },
    ],
  },
  faqHeading: "Domande frequenti sulla condivisione dello storico",
  cta: {
    heading: "Crea uno storico manutenzione che puoi condividere",
    body:
      "CarCare Diary è gratuita per iPhone e Android. Inizia a registrare i tagliandi e avrai uno storico condivisibile quando ti servirà.",
  },
};
