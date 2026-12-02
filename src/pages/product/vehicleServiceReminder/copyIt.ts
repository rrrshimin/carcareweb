import type { VehicleServiceReminderCopy } from "./types";

export const vehicleServiceReminderCopyIt: VehicleServiceReminderCopy = {
  pageFaqs: [
    {
      question: "Che cos'è un'app per i promemoria manutenzione auto?",
      answer:
        "Ti avvisa quando si avvicina un intervento in base alla data, ai chilometri o a entrambi. CarCare Diary usa i lavori registrati e il contachilometri attuale.",
    },
    {
      question: "Qual è la differenza tra scadenze per data e per chilometri?",
      answer:
        "Le prime dipendono dal tempo trascorso, per esempio 12 mesi; le seconde dalla distanza, per esempio 10.000 km. CarCare Diary permette di impostarle in base all'intervento.",
    },
    {
      question: "Come funzionano i promemoria per chilometraggio?",
      answer:
        "Quando registri un intervento, l'app salva i chilometri. Imposti un intervallo e, aggiornando il contachilometri, vedi quanto manca al lavoro successivo.",
    },
    {
      question: "Posso vedere tutti gli interventi in scadenza e scaduti insieme?",
      answer:
        "Sì. Ogni veicolo ha un riepilogo degli interventi in regola, in scadenza e scaduti, senza dover controllare ogni categoria separatamente.",
    },
    {
      question: "Devo aggiornare il chilometraggio manualmente?",
      answer:
        "Sì. CarCare Diary non legge automaticamente i dati dell'auto: inserisci il valore del contachilometri nell'app. L'operazione richiede pochi secondi.",
    },
    {
      question: "CarCare Diary è gratuita?",
      answer:
        "Il piano gratuito copre un veicolo con promemoria, registro manutenzione, chilometraggio e storico condivisibile. Base copre fino a 3 veicoli; Pro permette di gestirne di più secondo il piano in vigore.",
    },
  ],
  seo: {
    title: "App promemoria manutenzione auto per km e scadenze | CarCare Diary",
    description:
      "Ricevi promemoria per tagliandi e manutenzione in base a chilometri e tempo. Controlla interventi in scadenza e già scaduti.",
    path: "/it/promemoria-manutenzione-auto",
    jsonLdSoftwareDescription:
      "App con promemoria per la manutenzione del veicolo basati su chilometraggio e data, calcolati dagli interventi registrati e dal contachilometri attuale.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "Promemoria manutenzione auto",
    titleAccent: "per chilometri e scadenze",
    body:
      "CarCare Diary calcola quando programmare il prossimo intervento in base allo storico dei tagliandi e al chilometraggio attuale, non solo con un calendario generico. Tieni sotto controllo le scadenze per data e per distanza percorsa.",
    subline: "Gratis per iPhone e Android",
    imageAlt: "Categorie di manutenzione e promemoria degli interventi in CarCare Diary",
  },
  problem: {
    eyebrow: "Il problema",
    heading: "È facile dimenticare una scadenza",
    intro:
      "La maggior parte delle persone non trascura la manutenzione di proposito. Semplicemente manca un sistema per seguirla, e i tagliandi vengono rimandati o calcolati a memoria.",
    cards: [
      {
        title: "Nessun promemoria",
        body: "Affidarsi alla memoria o all'adesivo dell'officina non è sempre sufficiente, soprattutto quando si è occupati.",
      },
      {
        title: "Promemoria generici del calendario",
        body: "Un avviso basato solo sulla data ignora i chilometri: un'auto da 30.000 km all'anno può richiedere manutenzione prima di una da 5.000.",
      },
      {
        title: "Informazioni non aggiornate",
        body: "Senza il collegamento allo storico reale è difficile ricalcolare gli intervalli dopo un intervento anticipato o in ritardo.",
      },
    ],
  },
  reminderTypes: {
    eyebrow: "Come funzionano i promemoria",
    heading: "Promemoria per chilometraggio e per data",
    intro:
      "Ogni tipo di manutenzione segue un intervallo diverso. CarCare Diary ammette entrambi e permette di combinarli.",
    items: [
      {
        title: "Promemoria per chilometraggio",
        body: "Imposta un intervallo, per esempio ogni 10.000 km per l'olio. CarCare Diary calcola il chilometraggio del prossimo intervento dall'ultima voce registrata e mostra la distanza rimanente quando aggiorni il contachilometri.",
      },
      {
        title: "Promemoria per data",
        body: "Configura intervalli annuali o mensili: revisione periodica, controllo del refrigerante semestrale o filtro abitacolo ogni tre mesi. La scadenza si calcola a partire dalla data dell'ultimo intervento registrato.",
      },
      {
        title: "Manutenzione in scadenza o scaduta",
        body: "Quando si avvicina la soglia, l'intervento appare come «In scadenza»; una volta superata, come «Scaduto». Lo stato si vede senza aprire ogni categoria.",
      },
    ],
    screenshotAlt: "App CarCare Diary con promemoria e stato della manutenzione per veicolo",
  },
  dueOverdue: {
    eyebrow: "Scadenze a colpo d'occhio",
    heading: "Tutti gli interventi in sospeso in un'unica vista",
    intro:
      "CarCare Diary mostra lo stato di manutenzione di ogni categoria del veicolo, senza che tu debba aprirle una per una.",
    statuses: [
      {
        label: "In regola",
        body: "Interventi ancora entro l'intervallo previsto, senza un'azione immediata necessaria.",
        tone: "ok",
      },
      {
        label: "In scadenza",
        body: "Lavori vicini alla soglia per chilometri o data. È il momento di pianificarli.",
        tone: "soon",
      },
      {
        label: "Scaduto",
        body: "Manutenzione oltre l'intervallo impostato, da considerare con priorità.",
        tone: "late",
      },
    ],
    callout:
      "Il riepilogo si aggiorna quando registri un intervento o modifichi il chilometraggio. Non devi ricalcolare manualmente le scadenze.",
  },
  mileage: {
    eyebrow: "Mantieni i promemoria precisi",
    heading: "Aggiorna il chilometraggio per avere scadenze precise",
    body:
      "I promemoria basati sui chilometri sono precisi quanto il contachilometri che hai registrato. Aggiornalo con regolarità perché ogni scadenza rifletta l'uso reale dell'auto.",
    bullets: [
      "Aggiornare il contachilometri nell'app richiede pochi secondi.",
      "Ogni intervento registra anche i chilometri di quel momento.",
      "Le scadenze vengono ricalcolate dopo ogni aggiornamento.",
      "Non è necessaria alcuna connessione alla porta OBD del veicolo.",
    ],
    imageAlt: "Chilometraggio e categorie degli interventi in CarCare Diary",
    relatedPrefix: "Vedi anche:",
    relatedLinks: [
      { to: "/it/app-manutenzione-auto", label: "App manutenzione auto" },
      { to: "/it/app-manutenzione-flotte", label: "Manutenzione flotte" },
    ],
  },
  faqHeading: "Domande frequenti sui promemoria di manutenzione",
  cta: {
    heading: "Non dimenticare il prossimo tagliando",
    body: "CarCare Diary è gratuita per iPhone e Android. Imposta un promemoria per chilometraggio e tieni sotto controllo i prossimi interventi.",
  },
};
