import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/preparare-auto-viaggio-lungo";

const faqs = [
  {
    question: "Quanto tempo prima di partire devo controllare l'auto?",
    answer: "Per una revisione generale è utile avere una o due settimane di margine, soprattutto se potrebbero essere necessarie riparazioni. Poco prima di partire ricontrolla pneumatici, liquidi e luci. Non partire con un problema noto di freni o uno pneumatico strutturalmente danneggiato.",
  },
  {
    question: "Serve un controllo in officina prima di un viaggio lungo?",
    answer: "È consigliabile se si avvicina un tagliando, ci sono state avarie recenti o noti sintomi anomali. Se l'auto è in ordine e le manutenzioni sono aggiornate, non è sempre necessario un tagliando completo: segui il manuale e le condizioni effettive.",
  },
  {
    question: "Che cosa faccio se l'auto si guasta durante il viaggio?",
    answer: "Fermati dove è sicuro, usa le segnalazioni previste e proteggi gli occupanti. Contatta l'assistenza stradale. Non proseguire con motore surriscaldato, freni inefficienti, seri problemi allo sterzo o pneumatici danneggiati. Rispetta le norme locali per segnalare il guasto.",
  },
  {
    question: "Come controllo correttamente la pressione degli pneumatici?",
    answer: "Misurala a freddo e confrontala con l'etichetta del veicolo o il manuale. Se viaggi a pieno carico, usa i valori raccomandati per quella condizione. La pressione massima stampata sul fianco non è la pressione d'esercizio consigliata.",
  },
  {
    question: "Un viaggio lungo cambia l'intervallo del cambio olio?",
    answer: "Non automaticamente. Gli intervalli dipendono dalle indicazioni del costruttore e dalle condizioni d'uso. Se il cambio olio è già prossimo o in ritardo, può essere opportuno anticiparlo prima del viaggio per non superare la scadenza durante la percorrenza.",
  },
  {
    question: "Come registro il controllo pre-viaggio in CarCare Diary?",
    answer: "Aggiungi un intervento con data, chilometraggio e tipo di controllo; nelle note inserisci ciò che hai verificato, eventuali ricambi e i risultati. In seguito potrai consultare l'operazione nello storico del veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Preparare l'auto per un viaggio",
  hero: {
    category: "Guide",
    readTime: "6 min di lettura",
    title: "Come preparare l'auto per un viaggio lungo?",
    lede: "Prima di partire, controlla **i livelli dei liquidi, le condizioni e la pressione degli pneumatici, i freni, la batteria, i fari e i tergicristalli**. Verifica se si avvicina un tagliando e porta il necessario per affrontare un imprevisto. Una verifica fatta con anticipo può evitare problemi lontano da casa.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Controlla olio motore, refrigerante e liquido freni; ispeziona tutte le ruote e l'eventuale ruota di scorta, le luci, la batteria, la cinghia servizi e le spazzole. Prepara l'equipaggiamento di emergenza e annota gli interventi con data e chilometraggio. **Se trovi un problema ai freni, agli pneumatici o ad altri componenti di sicurezza, fallo risolvere prima della partenza.**",
  },
  blocks: [
    {
      type: "callout",
      tone: "warning",
      title: "Sicurezza",
      body: "Se trovi un problema ai **freni**, agli **pneumatici** o ad altri componenti di sicurezza, fallo risolvere prima della partenza. Non rimandare l'ispezione fino al giorno del viaggio.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "1. Controlla i liquidi" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Olio motore:** verifica livello e condizioni secondo il manuale. Se è molto basso o il tagliando è scaduto, provvedi prima del viaggio. [Quando cambiare l'olio motore](/it/blog/quando-cambiare-olio-motore).",
        "**Liquido refrigerante:** controlla il livello nel vaso di espansione **solo a motore completamente freddo**. Un livello basso aumenta il rischio di surriscaldamento nei tragitti lunghi o con temperature elevate. [Liquido refrigerante](/it/blog/quando-cambiare-liquido-refrigerante).",
        "**Liquido freni:** il livello dovrebbe rientrare nell'intervallo indicato dal costruttore. Un livello anormalmente basso può indicare usura o perdita: richiede un controllo professionale. [Liquido freni](/it/blog/quando-cambiare-liquido-freni).",
        "**Liquido lavavetri:** rabbocca per garantire visibilità in caso di polvere, insetti o pioggia.",
        "**Fluido del servosterzo, se previsto:** controllalo nei sistemi idraulici. Lo sterzo assistito elettrico non ha questo serbatoio. [Servosterzo](/it/blog/quando-cambiare-liquido-servosterzo).",
      ],
    },
    { type: "heading", text: "2. Pneumatici e ruota di scorta" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Pressione:** misurala a pneumatici freddi, incluse ruota di scorta e tutte le gomme montate. Segui l'etichetta o il manuale, **non** la pressione massima riportata sul fianco. [Pressione pneumatici](/it/blog/quando-controllare-pressione-pneumatici).",
        "**Battistrada:** controlla il consumo e rispetta le profondità minime applicabili nel Paese e nella stagione. La scarsa profondità aumenta i rischi sul bagnato. [Quando cambiare gli pneumatici](/it/blog/quando-cambiare-pneumatici-auto).",
        "**Danni visibili:** verifica tagli, rigonfiamenti, deformazioni e consumo irregolare. Un rigonfiamento laterale può indicare danno strutturale e non va ignorato. [Usura irregolare](/it/blog/usura-irregolare-pneumatici-cause).",
        "**Scorta o kit di riparazione:** verifica pressione, condizioni, cric, chiave e compatibilità. I kit sigillanti funzionano soltanto per determinati piccoli fori.",
      ],
    },
    { type: "heading", text: "3. Freni e componenti meccanici" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Freni:** pedale spugnoso, vettura che tira di lato, forti rumori metallici o vibrazioni richiedono una verifica prima del viaggio. Le discese lunghe impegnano molto i freni. [Pastiglie freni](/it/blog/quando-cambiare-pastiglie-freni).",
        "**Batteria:** se è vecchia o ha dato problemi, chiedi un controllo dello stato prima di partire. [Batteria auto](/it/blog/quando-cambiare-batteria-auto).",
        "**Cinghia servizi:** cerca crepe, bordi sfilacciati e superfici lucide, senza avvicinarti a parti in movimento. Su molti veicoli aziona alternatore e altri accessori. [Cinghia servizi](/it/blog/quando-cambiare-cinghia-servizi-auto).",
        "**Filtro aria motore:** se molto sporco o oltre la scadenza prevista, fallo controllare o sostituire secondo il manuale. [Filtro aria](/it/blog/quando-cambiare-filtro-aria-motore).",
        "**Tergicristalli:** controlla che puliscano senza strisce, salti o rumori. [Spazzole](/it/blog/quando-cambiare-spazzole-tergicristallo).",
      ],
    },
    { type: "heading", text: "4. Verifica le luci" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Anabbaglianti e abbaglianti:** controlla entrambi i lati.",
        "**Luci posteriori, stop e indicatori di direzione:** chiedi aiuto per confermare il funzionamento degli stop. Una luce guasta aumenta il rischio di tamponamento.",
        "**Fendinebbia e retronebbia, se presenti:** controllali prima di attraversare aree con visibilità ridotta.",
      ],
    },
    { type: "heading", text: "5. Cosa tenere in auto" },
    {
      type: "list",
      variant: "check",
      items: [
        "**Cavi o avviatore portatile:** utili se la batteria si scarica; segui le indicazioni del costruttore.",
        "**Attrezzi e kit pneumatici:** ruota di scorta o kit idoneo, compressore e strumenti compatibili con l'auto.",
        "**Cavo o cinghia di traino:** soltanto quando ammesso dalla legge e appropriato al tipo di veicolo.",
        "**Torcia:** utile in caso di sosta notturna.",
        "**Cavo di ricarica e power bank:** per telefono, navigazione e chiamate di emergenza.",
        "**Numeri di assistenza:** assicurazione, soccorso stradale e servizi d'emergenza.",
      ],
    },
    { type: "paragraph", text: "Le regole su triangolo, giubbotto ad alta visibilità e altri dispositivi cambiano da Paese a Paese. Controlla quelle della tua destinazione e dei Paesi attraversati." },
    { type: "heading", text: "Quando fare questi controlli?" },
    { type: "paragraph", text: "Esegui una verifica generale **una o due settimane prima** della partenza: avrai il tempo di prenotare un'officina o ordinare un pezzo. Controlla ancora una volta pressione, liquidi e luci il giorno precedente. Se noti un problema di sicurezza, non rimandarne l'ispezione fino al viaggio." },
    { type: "heading", text: "Registra i controlli prima di partire" },
    { type: "paragraph", text: "Annota data, chilometraggio, componenti ispezionati, lavori eseguiti, liquidi e ricambi. In CarCare Diary puoi registrare la preparazione del viaggio nello storico dell'auto e consultare più avanti cosa era stato verificato e quali interventi erano ancora da fare." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Checklist manutenzione auto", href: "/it/blog/checklist-manutenzione-auto" },
        { label: "Cambio olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Controllo pressione pneumatici", href: "/it/blog/quando-controllare-pressione-pneumatici" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "preparare-auto-viaggio-lungo",
  cta: {
    kind: "checklist",
    headline: "Tieni sotto controllo l'auto prima di partire",
    endHeadline: "Registra il controllo pre-viaggio in CarCare Diary",
    image: "log",
    subtitle: "Annota pressione, liquidi, freni e scadenze prima della partenza.",
    endSubtitle: "Conserva il controllo pre-viaggio con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Preparare l'auto per un viaggio lungo: checklist | CarCare Diary",
    description: "Cosa controllare prima di un lungo viaggio in auto: olio, refrigerante, pneumatici, freni, batteria, fari ed equipaggiamento d'emergenza.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-prepare-car-for-road-trip" },
      { hreflang: "fr", path: "/fr/blog/preparer-voiture-long-trajet" },
      { hreflang: "de", path: "/de/blog/auto-vor-langer-fahrt-pruefen" },
      { hreflang: "es", path: "/es/blog/preparar-coche-viaje-largo" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-prepare-car-for-road-trip" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const howToPrepareCarForRoadTripIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
