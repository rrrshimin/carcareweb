import type { SmbFleetPageCopy } from "../shared/smbFleetPageTypes";

export const vehicleMaintenanceAppForDealersCopyIt: SmbFleetPageCopy = {
  pageFaqs: [
    {
      question: "I concessionari possono usare CarCare Diary per conservare lo storico dei tagliandi?",
      answer:
        "Sì. Piccoli rivenditori e commercianti possono registrare olio, freni, pneumatici e riparazioni per ogni auto con data, chilometraggio e note, e consultare lo storico quando serve.",
    },
    {
      question: "Posso condividere lo storico con un acquirente?",
      answer:
        "Sì. Un link pubblico mostra gli interventi condivisibili con date, chilometri e dettagli disponibili, senza obbligo di account. Lo storico è documentato dall'utente, non certificato dall'app.",
    },
    {
      question: "CarCare Diary sostituisce un gestionale per concessionari?",
      answer:
        "No. Serve a conservare manutenzione e storico, non a gestire inventario, CRM, finanziamenti, valutazioni o processi di vendita. Per questi occorre un sistema dedicato.",
    },
    {
      question: "Quali registri conviene conservare prima di vendere un'auto usata?",
      answer:
        "Date e chilometri dei cambi d'olio, lavori a freni e pneumatici, riparazioni importanti, ricambi utilizzati e continuità dei tagliandi. CarCare Diary permette di registrare queste informazioni e condividerne la parte pubblica.",
    },
    {
      question: "Posso controllare gli interventi in scadenza prima della vendita?",
      answer:
        "Sì. Puoi vedere manutenzioni scadute o in arrivo per ogni veicolo, come cambio olio, pneumatici e controllo freni.",
    },
    {
      question: "Quanti veicoli posso gestire?",
      answer:
        "Il piano gratuito permette un veicolo, Base fino a tre e Pro ne gestisce di più secondo le condizioni in vigore.",
    },
  ],
  seo: {
    title: "App storico manutenzione auto per concessionari | CarCare Diary",
    description:
      "Registra tagliandi e chilometraggi per i veicoli in vendita e condividi lo storico manutenzione con gli acquirenti tramite un link.",
    path: "/it/storico-manutenzione-auto-concessionari",
    jsonLdSoftwareDescription:
      "App per concessionari e rivenditori che vogliono conservare lo storico manutenzione dei veicoli e condividere gli interventi documentati con i compratori.",
  },
  hero: {
    eyebrow: "CarCare Diary",
    titleLine: "App per lo storico manutenzione dei veicoli",
    titleAccent: "Per concessionari e rivenditori",
    body:
      "CarCare Diary è un'app gratuita per iPhone e Android con cui registrare tagliandi, chilometri e riparazioni di ogni veicolo. Puoi poi condividere gli interventi documentati con un potenziale acquirente tramite un semplice link.",
    subline: "Gratis per iniziare · Piani per più veicoli",
    imageAlt: "CarCare Diary per concessionari e rivenditori con registro degli interventi del veicolo",
  },
  problem: {
    heading: "Uno storico manutenzione chiaro può aumentare la fiducia di chi compra",
    body:
      "Chi acquista un'auto usata vuole capire quali tagliandi e riparazioni sono stati eseguiti. Conservare la documentazione di più veicoli, però, può diventare complicato. CarCare Diary aiuta a registrare gli interventi e condividere uno storico leggibile dal telefono, senza presentarlo come una certificazione indipendente.",
  },
  features: {
    heading: "Registri di manutenzione per ogni veicolo in vendita",
    intro:
      "Nessuna gestione del magazzino, CRM o finanziamenti: solo registri di manutenzione e storico condivisibile per veicolo.",
    items: [
      {
        title: "Interventi registrati per singolo veicolo",
        description:
          "Salva cambi d'olio, lavori ai freni, pneumatici, riparazioni e preparazione alla vendita con data, chilometri e note. Ogni auto ha un registro proprio.",
      },
      {
        title: "Date e chilometraggio",
        description:
          "A ogni voce sono associati data e contachilometri. Chi consulta lo storico può capire quando sono stati documentati i lavori.",
      },
      {
        title: "Ricambi, fluidi e specifiche",
        description:
          "Aggiungi informazioni sull'officina, ricambi sostituiti, fluidi utilizzati e note pertinenti da recuperare in seguito.",
      },
      {
        title: "Scadenze prima della vendita",
        description:
          "Controlla gli interventi in scadenza per ciascun mezzo prima della consegna, come olio, freni o controlli periodici.",
      },
      {
        title: "Storico da condividere con gli acquirenti",
        description:
          "Genera un link pubblico agli interventi condivisibili, consultabile senza un account CarCare Diary.",
      },
      {
        title: "Cronologia separata per veicolo",
        description:
          "Tutte le voci registrate rimangono ordinate. Consulta subito lo storico del mezzo interessato senza cercare tra documenti sparsi.",
      },
    ],
  },
  useCases: {
    heading: "Chi usa CarCare Diary per i veicoli in vendita",
    items: [
      {
        title: "Piccoli rivenditori di auto usate",
        detail:
          "Conserva registri strutturati per le auto in vendita e mostra gli interventi registrati quando un cliente chiede informazioni.",
      },
      {
        title: "Commercianti indipendenti",
        detail:
          "Chi acquista, sistema e rivende auto può documentare i lavori effettuati e condividere lo storico disponibile.",
      },
      {
        title: "Preparazione pre-vendita",
        detail:
          "Annota lavori e servizi di preparazione prima della consegna, con data e note.",
      },
      {
        title: "Famiglie che preparano un'auto per la vendita",
        detail:
          "Conserva gli interventi durante il periodo di proprietà e condividi lo storico quando decidi di vendere il veicolo.",
      },
    ],
  },
  lightweight: {
    heading: "Uno storico ordinato rende più semplice parlare con gli acquirenti",
    intro:
      "Un link per condividere lo storico risponde a molte domande prima che vengano poste, senza risposte vaghe sui tagliandi.",
    withoutLabel: "Senza CarCare Diary",
    withLabel: "Con CarCare Diary",
    calloutPrefix: "Approfondisci:",
    calloutLinks: [
      { to: "/it/condividere-storico-manutenzione-auto", label: "Condividi lo storico" },
      { to: "/it/app-storico-manutenzione-auto", label: "App storico manutenzione" },
    ],
    without: [
      "Ricevute e registri sparsi",
      "Domande sui tagliandi a cui è difficile rispondere",
      "Difficile controllare i lavori in scadenza prima della vendita",
      "Documenti che si perdono durante il passaggio di proprietà",
    ],
    with: [
      "Diario manutenzione per veicolo con date e chilometri",
      "Link agli interventi registrati e condivisibili",
      "Stato delle manutenzioni consultabile",
      "Cronologia organizzata e pronta da mostrare",
    ],
  },
  faqHeading: "Domande frequenti",
  cta: {
    heading: "Registra gli interventi dei veicoli che vendi",
    body:
      "Inizia gratuitamente. Conserva i tagliandi, mostra lo storico condivisibile agli acquirenti e consulta i registri dal telefono.",
    alsoSeePrefix: "Vedi anche:",
    links: [
      { to: "/it/gestione-flotta-piccole-imprese", label: "Flotte di piccole imprese" },
      { to: "/it/manutenzione-flotte-autonoleggio", label: "Manutenzione auto a noleggio" },
      { to: "/it/app-storico-manutenzione-auto", label: "App storico manutenzione" },
    ],
  },
};
