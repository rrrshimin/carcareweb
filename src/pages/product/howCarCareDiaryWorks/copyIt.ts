import type { HowCarCareDiaryWorksCopy } from "./types";

export const howCarCareDiaryWorksCopyIt: HowCarCareDiaryWorksCopy = {
  pageFaqs: [
    {
      question: "Che cos'è CarCare Diary?",
      answer:
        "È un'app gratuita per iPhone e Android per registrare tagliandi e riparazioni, aggiornare i chilometri, ricevere promemoria e conservare uno storico manutenzione condivisibile.",
    },
    {
      question: "Come funziona CarCare Diary?",
      answer:
        "Aggiungi il veicolo, poi registri i lavori effettuati con data, chilometraggio e note. L'app utilizza lo storico e il contachilometri attuale per mostrare gli interventi in scadenza.",
    },
    {
      question: "Quali interventi posso monitorare?",
      answer:
        "Olio e filtri, freni, candele, liquidi, pneumatici, batteria, controlli e altri lavori. Per ogni voce puoi registrare tipo di intervento, data, chilometri, ricambi o specifiche e note.",
    },
    {
      question: "Come funzionano i promemoria?",
      answer:
        "Quando registri un lavoro, CarCare Diary ne salva data e chilometraggio. Imposti un intervallo, per esempio 10.000 km o 6 mesi, e l'app calcola la prossima scadenza in base allo storico e ai chilometri aggiornati.",
    },
    {
      question: "Posso condividere lo storico della mia auto?",
      answer:
        "Sì. Puoi generare un link pubblico agli interventi condivisibili del veicolo con date e chilometraggio. La pagina si apre senza account ed è utile quando vendi l'auto.",
    },
    {
      question: "CarCare Diary è gratuita?",
      answer:
        "È gratuita per un veicolo, con registro, chilometraggio, promemoria e storico condivisibile. Sono disponibili piani a pagamento per più mezzi e funzioni aggiuntive.",
    },
    {
      question: "Posso usare CarCare Diary per più veicoli?",
      answer:
        "Sì. Base supporta fino a 3 veicoli; Pro è pensato per esigenze più ampie secondo i limiti del piano attuale. Ogni veicolo ha il proprio registro, chilometraggio, promemoria e storico condivisibile.",
    },
  ],
  seo: {
    title: "Come funziona CarCare Diary - App manutenzione auto",
    description:
      "Scopri come registrare tagliandi e riparazioni, aggiornare i chilometri, ricevere promemoria e condividere lo storico della tua auto con CarCare Diary.",
    path: "/it/come-funziona-carcare-diary",
    jsonLdSoftwareDescription:
      "App gratuita per il registro manutenzione auto, il controllo del chilometraggio, i promemoria e lo storico condivisibile.",
  },
  hero: {
    titleLine: "Come funziona",
    titleAccent: "CarCare Diary",
    body:
      "CarCare Diary è un'app gratuita per iPhone e Android. Ti aiuta a registrare ogni intervento, tenere aggiornato il chilometraggio, ricevere promemoria quando la manutenzione è in scadenza e condividere lo storico del veicolo.",
    subline: "Gratis per iPhone e Android",
  },
  whatItIs: {
    eyebrow: "Che cos'è",
    heading: "Che cos'è CarCare Diary",
    paragraphs: [
      "CarCare Diary è un'app per registrare la manutenzione dell'auto. Gratuita per iPhone e Android, offre un unico posto in cui conservare gli interventi effettuati sul veicolo.",
      "Dopo un cambio d'olio, una sostituzione dei freni o la rotazione degli pneumatici, aggiungi il tipo di intervento, la data, i chilometri e le note. Voce dopo voce, costruisci uno storico ordinato e consultabile.",
      "L'app utilizza gli interventi e il chilometraggio attuale per mostrare le prossime scadenze. Puoi anche generare un link alla parte condivisibile dello storico, utile quando vendi l'auto.",
      "CarCare Diary è gratuita per un veicolo. I piani a pagamento consentono di gestire più mezzi e accedere ad altre funzioni.",
    ],
  },
  steps: {
    eyebrow: "Come funziona",
    heading: "Come funziona",
    intro: "Sei passaggi semplici, dall'aggiunta dell'auto alla condivisione del suo storico.",
    stepLabel: "Passaggio",
    items: [
      {
        number: "1",
        title: "Aggiungi il veicolo",
        body:
          "Crea una scheda con marca, modello, anno e targa. Ogni mezzo ha un proprio registro, promemoria e storico condivisibile.",
      },
      {
        number: "2",
        title: "Registra un intervento",
        body:
          "Dopo ogni lavoro, inserisci tipo, data, chilometri, ricambi e note. Bastano pochi passaggi.",
      },
      {
        number: "3",
        title: "Aggiorna il chilometraggio",
        body:
          "Controlla il contachilometri di tanto in tanto e inserisci il valore, così l'app può calcolare gli intervalli futuri.",
      },
      {
        number: "4",
        title: "Consulta le scadenze",
        body:
          "Scopri quali manutenzioni si avvicinano in base agli interventi registrati, ai chilometri e agli intervalli configurati.",
      },
      {
        number: "5",
        title: "Rivedi lo storico",
        body:
          "Consulta i lavori ordinati per categoria, filtra per tipo e ritrova gli interventi passati.",
      },
      {
        number: "6",
        title: "Condividi il registro",
        body:
          "Crea un link pubblico allo storico condivisibile del veicolo. Chi lo riceve può aprirlo senza account.",
      },
    ],
  },
  track: {
    eyebrow: "Cosa puoi registrare",
    heading: "Dai tagliandi ordinari agli interventi meno frequenti",
    intro: "CarCare Diary copre i tipi di manutenzione più comuni.",
    items: [
      "Cambio olio e filtro",
      "Pastiglie e dischi freno",
      "Liquido freni",
      "Filtro aria motore",
      "Filtro abitacolo",
      "Candele",
      "Sostituzione liquido refrigerante",
      "Olio della trasmissione",
      "Liquido servosterzo",
      "Rotazione pneumatici",
      "Sostituzione pneumatici",
      "Sostituzione batteria",
      "Controllo cinghie e tubi",
      "Controlli e revisioni periodiche",
      "Spazzole tergicristallo",
      "Qualsiasi altro intervento",
    ],
    guideLink: {
      to: "/it/blog/cosa-inserire-storico-manutenzione-auto",
      label: "Cosa inserire nello storico manutenzione",
    },
  },
  reminders: {
    eyebrow: "Promemoria",
    heading: "Come vengono calcolate le prossime scadenze",
    paragraphs: [
      "Quando registri un intervento, CarCare Diary ne salva data e chilometri. Imposti l'intervallo di manutenzione, per esempio ogni 10.000 km oppure ogni 6 mesi, e l'app calcola la scadenza successiva in base allo storico.",
      "Per i promemoria basati sulla distanza, aggiorna manualmente il contachilometri nell'app. Vedrai quali interventi sono in regola, quali si avvicinano alla scadenza e quali risultano scaduti. Non è necessaria una connessione OBD.",
      "I promemoria si basano sugli interventi che hai registrato, non su intervalli generici. Se per esempio cambi l'olio a 42.000 km e imposti un intervallo di 5.000 km, comparirà come scaduto a 47.000 km.",
    ],
    guideLink: {
      to: "/it/blog/come-registrare-manutenzione-auto",
      label: "Come registrare la manutenzione",
    },
  },
  sharing: {
    eyebrow: "Storico e condivisione",
    heading: "Conserva gli interventi e condividili quando serve",
    paragraphs: [
      "Ogni voce aggiunge un elemento allo storico del veicolo: data, chilometraggio, tipo di manutenzione e dettagli. Puoi rivedere i lavori precedenti e trovare rapidamente una categoria specifica.",
      "Quando vuoi mostrare la manutenzione a un acquirente o a un'officina, genera un link pubblico di sola lettura. La pagina condivisa mostra gli interventi e i campi previsti per la condivisione, non necessariamente tutte le informazioni private dell'app.",
      "È utile quando vendi l'auto. Invece di stampare ricevute o descrivere ogni tagliando a memoria, puoi inviare un link con gli interventi documentati. Chi è interessato può consultarli prima della visita.",
    ],
    links: [
      { to: "/it/storico-manutenzione-auto", label: "Storico manutenzione auto" },
      {
        to: "/it/blog/organizzare-storico-manutenzione-auto",
        label: "Come organizzare i documenti",
      },
    ],
  },
  plans: {
    eyebrow: "Piani",
    heading: "Piani Gratuito, Base e Pro",
    intro:
      "CarCare Diary è gratuita per un veicolo. Con i piani a pagamento puoi gestire più veicoli e accedere a funzioni aggiuntive.",
    items: [
      {
        name: "Gratuito",
        tagline: "Un veicolo, senza costi",
        features: [
          "1 veicolo",
          "Registro manutenzione e promemoria",
          "Storico condivisibile",
        ],
      },
      {
        name: "Base",
        tagline: "Gestisci più veicoli e accedi a strumenti aggiuntivi",
        features: [
          "Fino a 3 veicoli",
          "Tutto ciò che offre il piano Gratuito",
          "Analisi delle spese per veicolo",
          "Codice QR stampabile per la condivisione",
        ],
      },
      {
        name: "Pro",
        tagline: "Più veicoli e una visione d'insieme della manutenzione",
        features: [
          "Più veicoli secondo i limiti del piano in vigore",
          "Tutto ciò che offre Base",
          "Analisi delle spese della flotta",
          "Panoramica multi-veicolo",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Domande frequenti",
    heading: "Domande frequenti su CarCare Diary",
    intro: "Come funziona l'app e cosa puoi fare con essa.",
  },
  cta: {
    eyebrow: "Inizia ora",
    heading: "Inizia a registrare la manutenzione della tua auto",
    body:
      "CarCare Diary è gratuita per iPhone e Android. Tutti gli interventi, i chilometri e i promemoria in un'unica app.",
    links: [
      { to: "/it/app-manutenzione-auto", label: "App manutenzione auto" },
      { to: "/it/storico-manutenzione-auto", label: "Storico manutenzione" },
      { to: "/it/registro-manutenzione-auto", label: "Registro manutenzione" },
      { to: "/it/blog", label: "Guide alla manutenzione" },
    ],
  },
};
