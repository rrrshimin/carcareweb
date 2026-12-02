import type { VehicleMaintenanceLogCopy } from "./types";

export const vehicleMaintenanceLogCopyIt: VehicleMaintenanceLogCopy = {
  seo: {
    title: "Registro manutenzione auto digitale: tagliandi e chilometri | CarCare Diary",
    description:
      "Tieni un registro della manutenzione della tua auto con interventi, chilometraggio, ricambi, note e promemoria. Tutto in un'unica app.",
    path: "/it/registro-manutenzione-auto",
    jsonLdSoftwareDescription:
      "Registro digitale per tagliandi e riparazioni, con chilometraggio, specifiche, note e promemoria.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Registro manutenzione auto",
    titleAccent: "Tutti gli interventi in un diario sempre aggiornato",
    body:
      "Il registro manutenzione auto raccoglie tutti gli interventi effettuati sul veicolo, dai cambi d'olio ai freni, dai filtri agli pneumatici, con date, chilometri e note. Con CarCare Diary lo conservi sul telefono, ordinato per categoria e condivisibile quando serve.",
    subline: "Gratis per iPhone e Android",
  },
  whatIsALog: {
    eyebrow: "Le basi",
    heading: "Che cos'è un registro di manutenzione auto?",
    paragraphs: [
      "Un registro di manutenzione raccoglie nel tempo tutti i tagliandi e le riparazioni dell'auto. A differenza di una singola fattura, costruisce una cronologia chiara di cosa è stato fatto, quando e a quale chilometraggio.",
      "Un buon registro comprende le operazioni periodiche, come olio e pneumatici, ma anche interventi meno frequenti, come freni, cinghia di distribuzione e controlli. Dopo anni diventa una delle fonti più utili per conoscere la storia del veicolo.",
      "Molti automobilisti conservano qualche ricevuta o ricordano una data approssimativa. Senza un metodo stabile, però, le informazioni diventano incomplete. Un registro digitale rende veloce annotare gli interventi e mantiene tutto insieme.",
    ],
    guideLink: {
      to: "/it/blog/cosa-inserire-storico-manutenzione-auto",
      label: "Cosa inserire nello storico manutenzione",
    },
  },
  whatToLog: {
    eyebrow: "Cosa annotare",
    heading: "Quali dati conviene registrare per ogni intervento",
    intro:
      "Un registro è utile quanto i dati che contiene. Questi sei campi meritano un posto in ogni voce.",
    fields: [
      {
        title: "Tipo di intervento",
        description:
          "Il lavoro svolto: cambio olio, pastiglie freni, filtro aria, liquido refrigerante. Sii abbastanza preciso da riconoscerlo in futuro.",
      },
      {
        title: "Data",
        description:
          "Quando è stato effettuato. Anche una data approssimativa è meglio di nessuna, ma le date esatte aiutano a ricostruire gli intervalli.",
      },
      {
        title: "Chilometraggio",
        description:
          "La lettura del contachilometri al momento dell'intervento. Serve a capire quando programmare il prossimo lavoro e a costruire una cronologia accurata.",
      },
      {
        title: "Specifiche e ricambi",
        description:
          "Gradazione olio, codice filtro, tipo di liquido, marca degli pneumatici e altri dettagli da ritrovare in seguito.",
      },
      {
        title: "Costo",
        description:
          "Se registri quanto hai speso, puoi tenere traccia delle spese di manutenzione e pianificare il budget. Le analisi avanzate dipendono dal piano.",
      },
      {
        title: "Note e osservazioni",
        description:
          "Segnalazioni dell'officina, rumori notati o controlli futuri. Le note conservano il contesto che le sole specifiche non raccontano.",
      },
    ],
    illustrationAlt:
      "Tipi di intervento in CarCare Diary: olio, freni, filtri e pneumatici",
  },
  whyLoggingHelps: {
    eyebrow: "Perché conviene",
    heading: "Perché tenere un registro di manutenzione",
    intro:
      "Il valore cresce nel tempo. Qualche voce è già utile; dopo uno o due anni il registro diventa particolarmente prezioso.",
    outcomes: [
      {
        title: "Ricordi esattamente cosa è stato fatto",
        description:
          "Trovi le risposte a domande come: quando ho cambiato l'olio? Quale gradazione è stata utilizzata? A quanti chilometri ho sostituito i freni?",
      },
      {
        title: "Individui gli schemi nel tempo",
        description:
          "Dopo uno o due anni di registri puoi capire quanto spesso ricorrono determinati interventi, dove si concentrano le spese e come cambia la manutenzione con i chilometri.",
      },
      {
        title: "Rispetti le scadenze senza indovinare",
        description:
          "Registrando il chilometraggio di ogni servizio puoi calcolare l'intervallo successivo con meno approssimazioni, senza dipendere dagli adesivi sul parabrezza.",
      },
      {
        title: "Conservi una documentazione utile",
        description:
          "Uno storico costruito con costanza è più affidabile della sola memoria per parlare con un'officina, gestire una garanzia o mostrare gli interventi a un acquirente.",
      },
    ],
    analyticsImageAlt:
      "Analisi delle spese di manutenzione in CarCare Diary nel tempo",
  },
  howCarCareHelps: {
    eyebrow: "L'app",
    heading: "Come CarCare Diary tiene in ordine il tuo registro",
    intro:
      "CarCare Diary è pensata intorno al registro di manutenzione. Ogni funzione aiuta ad annotare e consultare lo storico del veicolo.",
    cards: [
      {
        title: "Registra un intervento in pochi passaggi",
        body:
          "Seleziona la manutenzione, inserisci data e chilometri, aggiungi specifiche e note. La voce entra nello storico del veicolo.",
      },
      {
        title: "Organizzato per categoria",
        body:
          "Motore, freni, liquidi, impianto elettrico, pneumatici e altre categorie rendono facile trovare un lavoro specifico.",
      },
      {
        title: "Chilometraggio integrato",
        body:
          "Ogni voce conserva i km dell'intervento. Aggiorna il contachilometri attuale per mantenere utili i promemoria futuri.",
      },
      {
        title: "Specifiche e note per ogni voce",
        body:
          "Conserva gradazioni dell'olio, codici ricambio e osservazioni del tecnico insieme al lavoro eseguito.",
      },
      {
        title: "Uno storico completo in un unico posto",
        body:
          "Ogni intervento contribuisce a una cronologia consultabile. Non devi cercare tra fogli e ricevute.",
      },
      {
        title: "Condividi quando ti serve",
        body:
          "Crea un link allo storico condivisibile per un meccanico o un potenziale acquirente, senza obbligo di account per chi lo apre.",
      },
    ],
    relatedLinks: [
      { to: "/it/app-manutenzione-auto", label: "App manutenzione e promemoria" },
      { to: "/it/storico-manutenzione-auto", label: "Storico e rivendita" },
    ],
  },
  exampleEntries: {
    eyebrow: "Nella pratica",
    heading: "Come si presenta un registro manutenzione tenuto con cura",
    intro:
      "Queste voci rendono utile il registro: abbastanza precise da consultarle in seguito e abbastanza costanti da formare una cronologia chiara.",
    closing:
      "Ognuna di queste voci si può aggiungere a CarCare Diary in pochi passaggi. Col tempo, interventi come questi costruiscono uno storico utile e consultabile della manutenzione dell'auto.",
    entries: [
      {
        type: "Cambio olio",
        detail: "Olio sintetico 0W-30, 5 L · filtro Bosch n. 3323",
        note: "Prossimo cambio a 88.000 km oppure tra 12 mesi",
        date: "11 feb 2025",
        mileage: "80.800 km",
      },
      {
        type: "Pastiglie freni anteriori",
        detail: "Brembo P50037, entrambi i lati",
        note: "Pastiglie posteriori al ~60%; ricontrollare al prossimo tagliando",
        date: "28 ott 2024",
        mileage: "78.300 km",
      },
      {
        type: "Sostituzione filtro aria",
        detail: "Filtro Mann C2594",
        note: "Sostituito anche il filtro abitacolo",
        date: "14 giu 2024",
        mileage: "72.600 km",
      },
      {
        type: "Rotazione pneumatici",
        detail: "Rotazione incrociata anteriore-posteriore",
        note: "Usura uniforme sui quattro pneumatici; anteriori ~5 mm di battistrada",
        date: "14 giu 2024",
        mileage: "72.600 km",
      },
      {
        type: "Sostituzione refrigerante",
        detail: "Refrigerante OAT, miscela 50/50, 6 L",
        note: "Impianto controllato in pressione, nessuna perdita rilevata",
        date: "3 mar 2024",
        mileage: "70.500 km",
      },
      {
        type: "Controllo annuale",
        detail: "Controllo generale, segnalazione sulle spazzole tergicristallo",
        note: "Spazzole sostituite lo stesso giorno",
        date: "18 gen 2024",
        mileage: "68.500 km",
      },
    ],
  },
  faq: {
    eyebrow: "Domande frequenti",
    heading: "Domande frequenti sul registro manutenzione auto",
    intro: "Quali dati annotare e come CarCare Diary ti aiuta a conservarli.",
    items: [
      {
        question: "Che cos'è un registro di manutenzione auto?",
        answer:
          "È una cronologia di tagliandi, riparazioni e controlli. Ogni voce contiene normalmente lavoro effettuato, data, km, ricambi o fluidi e note. L'insieme forma lo storico del veicolo.",
      },
      {
        question: "Quali dati dovrei includere in ogni voce?",
        answer:
          "Almeno tipo di intervento, data e chilometraggio. Sono utili anche gradazione olio, filtri, codici dei ricambi, osservazioni e lavori da programmare.",
      },
      {
        question: "Posso tenere un registro digitale?",
        answer:
          "Sì. CarCare Diary permette di aggiungere gli interventi dal telefono, con chilometri, specifiche e note, organizzati per categoria.",
      },
      {
        question: "Un registro aiuta a vendere l'auto?",
        answer:
          "Sì. La manutenzione documentata può rassicurare chi compra e chiarire quali lavori sono stati eseguiti. Puoi condividere le informazioni pubbliche tramite un link.",
      },
      {
        question: "Posso monitorare il chilometraggio nel registro?",
        answer:
          "Sì. Ogni intervento riporta il valore del contachilometri e puoi aggiornare la lettura attuale per mantenere corretti gli intervalli.",
      },
      {
        question: "CarCare Diary è gratuita?",
        answer:
          "Sì, per un veicolo, con registro, chilometraggio e storico condivisibile. Base copre fino a 3 veicoli; Pro permette di gestirne di più secondo il piano in vigore.",
      },
    ],
  },
  cta: {
    eyebrow: "Scarica l'app",
    heading: "Inizia oggi il registro manutenzione della tua auto",
    body:
      "CarCare Diary è gratuita per iPhone e Android. Annota gli interventi, tieni traccia dei chilometri e crea uno storico da consultare negli anni.",
    links: [
      { to: "/it/app-manutenzione-auto", label: "App manutenzione auto" },
      { to: "/it/storico-manutenzione-auto", label: "Storico manutenzione" },
      { to: "/it/blog/come-registrare-manutenzione-auto", label: "Come registrare la manutenzione" },
    ],
  },
};
