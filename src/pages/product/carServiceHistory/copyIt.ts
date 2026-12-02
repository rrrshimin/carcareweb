import type { CarServiceHistoryCopy } from "./types";

export const carServiceHistoryCopyIt: CarServiceHistoryCopy = {
  pageFaqs: [
    {
      question: "Che cos'è lo storico manutenzione di un'auto?",
      answer:
        "È il registro dei tagliandi e delle riparazioni eseguiti su un veicolo. Di norma include tipo di lavoro, data, chilometraggio, ricambi o fluidi utilizzati e note. Aiuta a capire quanto regolarmente l'auto è stata mantenuta.",
    },
    {
      question: "Quali dati deve contenere un registro dei tagliandi?",
      answer:
        "Tipo di intervento, data, chilometri, ricambi o specifiche e osservazioni. Tra le voci più comuni ci sono olio, freni, filtri, fluidi, pneumatici, batteria e controlli.",
    },
    {
      question: "Posso conservare uno storico digitale della manutenzione?",
      answer:
        "Sì. Con CarCare Diary registri ogni intervento con data, chilometraggio, dettagli e note, organizzati per categoria e consultabili dal telefono.",
    },
    {
      question: "Posso condividere lo storico della mia auto?",
      answer:
        "Sì. Puoi creare un link pubblico agli interventi condivisibili, utile durante la vendita o quando mostri le informazioni a un'officina. I campi privati o finanziari non sono necessariamente inclusi nella pagina pubblica.",
    },
    {
      question: "Uno storico manutenzione aiuta a vendere l'auto?",
      answer:
        "Sì. La documentazione degli interventi può rassicurare chi compra, ridurre i dubbi e aiutarti a sostenere il prezzo richiesto. Puoi condividere il registro con un unico link.",
    },
    {
      question: "CarCare Diary è gratuita?",
      answer:
        "Sì, per un veicolo, con registro degli interventi, chilometraggio e storico condivisibile. Base copre fino a 3 veicoli; Pro permette di gestirne di più secondo il piano in vigore.",
    },
  ],
  seo: {
    title: "Storico manutenzione auto digitale | CarCare Diary",
    description:
      "Conserva tagliandi, riparazioni e chilometraggio della tua auto in un unico storico digitale. Organizza gli interventi e condividi i registri con CarCare Diary.",
    path: "/it/storico-manutenzione-auto",
    jsonLdSoftwareDescription:
      "Organizza lo storico della manutenzione auto e condividi gli interventi registrati, con data, chilometraggio e note. Gratis per iPhone e Android.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Storico manutenzione auto",
    titleAccent: "Tutti i tagliandi in ordine, pronti da condividere",
    body:
      "Lo storico manutenzione raccoglie tagliandi e riparazioni eseguiti sull'auto, dai cambi d'olio ai freni, dagli pneumatici ai controlli periodici, con date, chilometri e note. CarCare Diary conserva queste informazioni sul telefono e ti permette di condividere gli interventi disponibili quando serve.",
    subline: "Gratis per iPhone e Android",
  },
  whyItMatters: {
    eyebrow: "Perché è importante",
    heading: "Perché conservare lo storico dei tagliandi dell'auto",
    intro:
      "Molti automobilisti vorrebbero tenere traccia della manutenzione. Il problema, spesso, è la mancanza di un metodo semplice e costante.",
    problems: [
      {
        title: "Ricevute smarrite e informazioni mancanti",
        description:
          "Gli scontrini scoloriscono, restano nel vano portaoggetti o si perdono. Senza un registro è difficile ricordare quale lavoro è stato fatto e quando.",
      },
      {
        title: "Nessuna cronologia chiara",
        description:
          "Ricordare se i freni sono stati cambiati uno o due anni fa, o quando è stato sostituito il filtro abitacolo, diventa un'incertezza senza documentazione.",
      },
      {
        title: "Interventi dimenticati o in ritardo",
        description:
          "Senza uno storico da consultare si rischia di rimandare un controllo finché non compare una spia o un guasto.",
      },
      {
        title: "Più dubbi al momento della vendita",
        description:
          "Chi compra chiede informazioni sui tagliandi. Senza registri devi affidarti alla memoria, e conquistare fiducia è più difficile.",
      },
    ],
  },
  whatBelongs: {
    eyebrow: "Cosa documentare",
    heading: "Quali dati conviene conservare nello storico",
    intro:
      "Uno storico completo va oltre i soli cambi d'olio. Questi sono i tipi di manutenzione più comuni da registrare.",
    serviceTypes: [
      { name: "Cambio olio", details: "Data, chilometraggio, gradazione dell'olio, codice del filtro" },
      { name: "Freni", details: "Pastiglie, dischi, pinze, data e chilometraggio" },
      { name: "Filtri aria e abitacolo", details: "Tipo di filtro, data e km alla sostituzione" },
      { name: "Sostituzione dei liquidi", details: "Refrigerante, liquido freni, trasmissione e servosterzo" },
      { name: "Candele", details: "Tipo, distanza elettrodi, data e chilometraggio" },
      { name: "Rotazione e sostituzione pneumatici", details: "Marca, misura, pressione e data di rotazione" },
      { name: "Batteria", details: "Specifiche, data, chilometri e note sulla garanzia" },
      { name: "Ispezioni e controlli", details: "Controlli periodici, revisione, esiti e osservazioni" },
      { name: "Cinghia o catena di distribuzione", details: "Data, km, tenditore e rulli" },
      { name: "Sospensioni e sterzo", details: "Ammortizzatori, molle, bracci e assetto ruote" },
      { name: "Manutenzione trasmissione", details: "Tipo di fluido, data, km e filtro" },
      { name: "Altre riparazioni", details: "Altri interventi, note e riferimento alle ricevute" },
    ],
    detailLinePrefix: "Per ogni intervento è utile annotare almeno",
    detailLineHighlight1: "data",
    detailLineHighlight2: "chilometraggio",
    detailLineHighlight3: "lavoro svolto",
    detailLineHighlight4: "specifiche o note pertinenti",
    detailLineSuffix:
      ". Più dettagli conservi, più lo storico sarà utile negli anni.",
    guidePrefix: "Consulta la guida:",
    guideLinkLabel: "Cosa inserire nello storico manutenzione",
    guidePath: "/it/blog/cosa-inserire-storico-manutenzione-auto",
  },
  howItHelps: {
    eyebrow: "Come ti aiuta",
    heading: "Come CarCare Diary organizza i registri di manutenzione",
    intro:
      "CarCare Diary sostituisce appunti e ricevute sparse con uno storico manutenzione strutturato e sempre aggiornato.",
    outcomes: [
      {
        title: "Una cronologia di tutti gli interventi",
        description:
          "Ogni voce si aggiunge a uno storico ordinato del veicolo. Non servono app diverse, quaderni o pile di ricevute.",
      },
      {
        title: "Data e chilometri per ogni intervento",
        description:
          "Sai quando è stato eseguito un lavoro e quale chilometraggio segnava l'auto. Nel tempo ottieni una cronologia più precisa e consultabile.",
      },
      {
        title: "Specifiche e note",
        description:
          "Registra viscosità dell'olio, codici dei ricambi, indicazioni del meccanico e qualsiasi informazione che potrebbe servirti di nuovo.",
      },
      {
        title: "Tutto diviso per categoria",
        description:
          "Motore, freni, liquidi, impianto elettrico e altre categorie ti aiutano a trovare rapidamente un intervento.",
      },
      {
        title: "Condivisione tramite un link",
        description:
          "Genera un link pubblico allo storico condivisibile. Acquirenti e meccanici possono consultare i registri visibili senza creare un account.",
      },
    ],
    trackerPrefix: "Vuoi anche promemoria e controllo del chilometraggio?",
    trackerLinkLabel: "Scopri l'app manutenzione auto",
    trackerPath: "/it/app-manutenzione-auto",
  },
  resale: {
    eyebrow: "Vendita e trasparenza",
    heading: "Condividi lo storico manutenzione della tua auto",
    body1:
      "Quando vendi l'auto, uno storico documentato permette di mostrare a chi è interessato quali lavori sono stati registrati e rende più semplice capire lo stato del veicolo.",
    body2:
      "CarCare Diary genera un link pubblico agli interventi condivisibili. Gli acquirenti possono consultare lo storico nel browser, senza installare l'app né creare un account.",
    bullets: [
      "Mostra gli interventi condivisibili con data, chilometri e dettagli.",
      "Il link si apre da qualsiasi browser, senza effettuare l'accesso.",
      "Puoi inviarlo in messaggi, annunci o email.",
      "Uno storico documentato può aiutarti a motivare il prezzo richiesto.",
    ],
  },
  images: {
    categoriesAlt:
      "Registro CarCare Diary con categorie di manutenzione e interventi organizzati",
    sharedAlt: "Storico manutenzione condiviso da CarCare Diary visualizzato nel browser di uno smartphone",
  },
  faq: {
    eyebrow: "Domande frequenti",
    heading: "Domande frequenti sullo storico manutenzione auto",
    intro: "Come tenere, organizzare e condividere i registri dei tagliandi.",
  },
  cta: {
    eyebrow: "Scarica l'app",
    heading: "Inizia a creare lo storico della tua auto",
    body:
      "CarCare Diary è gratuita per iPhone e Android. Annota ogni intervento, conserva i dati in ordine e condividi lo storico quando ti serve.",
    link1Label: "App manutenzione auto",
    link1Path: "/it/app-manutenzione-auto",
    link2Label: "Registro manutenzione",
    link2Path: "/it/registro-manutenzione-auto",
    link3Label: "Come organizzare i registri",
    link3Path: "/it/blog/organizzare-storico-manutenzione-auto",
  },
};
