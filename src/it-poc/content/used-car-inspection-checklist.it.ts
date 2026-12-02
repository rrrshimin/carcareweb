import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/checklist-acquisto-auto-usata";

const faqs = [
  {
    question: "Conviene sempre fare un'ispezione prima di acquistare un'auto usata?",
    answer: "Per acquisti importanti è fortemente consigliabile. Un meccanico indipendente può controllare elementi non accessibili durante una visita, come il sottoscocca e la presenza di perdite, corrosione o danni strutturali. Il costo dell'ispezione può evitare riparazioni molto più onerose.",
  },
  {
    question: "Quali documenti di manutenzione dovrebbe avere un'auto usata?",
    answer: "Idealmente fatture dei tagliandi, ricevute delle riparazioni, registrazioni del chilometraggio e documentazione dei principali interventi, come distribuzione o freni quando previsti. Uno storico coerente aiuta a valutare come il veicolo sia stato mantenuto, pur non garantendo l'assenza di problemi.",
  },
  {
    question: "Che cos'è uno storico condiviso di CarCare Diary?",
    answer: "È una pagina consultabile tramite link che consente di vedere **alcune informazioni del veicolo e parte dello storico manutenzione condivisibile**. Non significa che tutti i dati dell'app, inclusi eventuali costi o informazioni private, siano visibili pubblicamente. Un link pubblico non è uno storico ufficiale certificato né un rapporto indipendente sullo stato del veicolo.",
  },
  {
    question: "Come posso capire se un'auto ha subito un incidente?",
    answer: "Controlla allineamento dei pannelli, differenze di vernice, saldature o riparazioni visibili e storico dei sinistri se disponibile. Una verifica professionale può individuare danni nascosti. I rapporti storici non registrano necessariamente ogni incidente.",
  },
  {
    question: "Quali problemi costosi dovrei cercare prima di comprare un'auto usata?",
    answer: "Corrosione strutturale, guasti del motore o cambio, surriscaldamento, perdite importanti, problemi alla distribuzione e danni alle sospensioni possono comportare spese elevate. Chiedi un'ispezione mirata e un preventivo scritto se hai dubbi.",
  },
  {
    question: "Posso negoziare il prezzo in base all'ispezione?",
    answer: "Sì. Difetti riscontrati e documentati, con stime di riparazione realistiche, sono elementi utili per una trattativa. Se i problemi sono rilevanti o il venditore non consente verifiche ragionevoli, può essere preferibile rinunciare.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Checklist per acquistare un'auto usata",
  hero: {
    category: "Guide",
    readTime: "7 min di lettura",
    title: "Checklist per acquistare un'auto usata",
    lede: "Un'auto usata può apparire pulita e funzionare bene durante un breve giro, pur nascondendo manutenzione trascurata, danni precedenti o guasti costosi. Controllare con metodo **carrozzeria, abitacolo, vano motore e comportamento su strada**, oltre allo storico dei tagliandi, aiuta a ridurre il rischio di sorprese dopo l'acquisto. Questo elenco è un punto di partenza: **non sostituisce una verifica professionale**.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Prima di firmare, controlla **allineamento dei pannelli, differenze di verniciatura, corrosione, stato e usura delle gomme, livelli dei liquidi, spie del cruscotto, freni, sterzo e cambio durante la prova su strada**. Chiedi fatture, documentazione di manutenzione e informazioni sui precedenti proprietari. Per un acquisto importante, incarica un **meccanico indipendente** di effettuare un'ispezione preacquisto.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "**Non aprire mai il tappo del radiatore o del circuito refrigerante quando il motore è caldo:** il liquido in pressione può provocare gravi ustioni. Per i controlli nel vano motore, lascia raffreddare completamente il motore.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Controlli esterni: carrozzeria, vetri e pneumatici" },
    { type: "subheading", text: "1. Distanze e allineamento fra i pannelli" },
    {
      type: "paragraph",
      text: "Fessure irregolari tra porte, cofano e paraurti possono indicare una riparazione dopo un urto. Osserva i bordi dei pannelli e controlla la presenza di stucco, senza danneggiare la vernice.",
    },
    { type: "subheading", text: "2. Differenze di colore fra i pannelli" },
    {
      type: "paragraph",
      text: "Piccole differenze di tinta o finitura tra parti vicine possono suggerire una riverniciatura. Guarda l'auto alla luce del giorno anche da angolazioni oblique.",
    },
    { type: "subheading", text: "3. Ruggine, bolle nella vernice e corrosione" },
    {
      type: "paragraph",
      text: "Esamina passaruota, sottoporta, guarnizioni dei finestrini e fondo del bagagliaio. La corrosione superficiale può nascondere problemi strutturali più profondi.",
    },
    { type: "subheading", text: "4. Vetri scheggiati, crepe e delaminazioni" },
    {
      type: "paragraph",
      text: "Controlla parabrezza e finestrini. Una crepa può essere un problema di sicurezza e influire sulla revisione. Le delaminazioni possono apparire come aloni opachi tra gli strati del vetro.",
    },
    { type: "subheading", text: "5. Condizioni e usura degli pneumatici" },
    {
      type: "paragraph",
      text: "Verifica il battistrada di tutte e quattro le gomme, eventuali tagli e usura non uniforme. L'usura interna può indicare problemi di assetto; un consumo a chiazze può essere collegato ad ammortizzatori usurati. Pneumatici molto diversi tra loro meritano domande sulla manutenzione.",
    },
    { type: "subheading", text: "6. Fari e fanali" },
    {
      type: "paragraph",
      text: "Cerca crepe, condensa e lenti opacizzate. Fari molto ingialliti illuminano meno; componenti danneggiati possono costare parecchio da sostituire.",
    },
    { type: "heading", text: "Controlli dell'abitacolo" },
    { type: "subheading", text: "7. Chilometraggio e coerenza con l'usura" },
    {
      type: "paragraph",
      text: "Confronta i chilometri indicati con età e condizioni dell'auto. Pedali, volante, fianchetti dei sedili o pomello del cambio molto consumati su un veicolo dichiarato poco usato meritano ulteriori verifiche.",
    },
    { type: "subheading", text: "8. Spie del quadro strumenti all'avviamento" },
    {
      type: "paragraph",
      text: "All'accensione del quadro, molte spie dovrebbero illuminarsi brevemente per il test. Avvia il motore e verifica quali rimangono accese o compaiono successivamente. Il comportamento dipende dal modello.",
    },
    { type: "subheading", text: "9. Climatizzazione e riscaldamento" },
    {
      type: "paragraph",
      text: "Prova aria condizionata al massimo freddo e riscaldamento al massimo caldo. Un impianto che raffredda poco può richiedere interventi sul circuito, sul compressore o sui filtri: non dare per scontato che basti una ricarica.",
    },
    { type: "subheading", text: "10. Comandi, pulsanti e alzacristalli" },
    {
      type: "paragraph",
      text: "Verifica tutti i finestrini elettrici, gli specchietti regolabili, i comandi dei sedili, l'infotainment e le prese USB. Tante piccole anomalie elettriche possono diventare una spesa rilevante.",
    },
    { type: "subheading", text: "11. Stato e regolazione dei sedili" },
    {
      type: "paragraph",
      text: "Controlla che si regolino e si blocchino correttamente. Cerca strappi, macchie e segni di infiltrazioni d'acqua nella tappezzeria.",
    },
    { type: "subheading", text: "12. Odori nell'abitacolo" },
    {
      type: "paragraph",
      text: "Odore di muffa o umidità può indicare infiltrazioni: controlla tappetini, moquette, imbottiture e bagagliaio. L'odore persistente di fumo può essere difficile da eliminare.",
    },
    { type: "subheading", text: "13. Bagagliaio e vano della ruota di scorta" },
    {
      type: "paragraph",
      text: "Solleva il rivestimento del fondo per cercare ruggine o aloni d'acqua. Controlla se sono presenti ruota di scorta normale, ruotino o kit di riparazione previsti per il veicolo.",
    },
    { type: "heading", text: "Controlli nel vano motore" },
    {
      type: "callout",
      tone: "warning",
      title: "Attenzione",
      body: "Per i controlli che lo richiedono, lascia raffreddare completamente il motore. Non aprire il circuito di raffreddamento sotto pressione quando è caldo.",
    },
    { type: "subheading", text: "14. Livello e stato dell'olio motore" },
    {
      type: "paragraph",
      text: "Se il veicolo ha l'astina, controlla il livello secondo le istruzioni: dovrebbe essere tra MIN e MAX. Olio lattiginoso o schiumoso può suggerire contaminazione da refrigerante; olio molto denso e sporco può indicare manutenzione trascurata, pur non essendo una diagnosi da solo.",
    },
    { type: "subheading", text: "15. Livello e aspetto del refrigerante" },
    {
      type: "paragraph",
      text: "Controlla il serbatoio **a motore freddo**. Livello basso, residui oleosi o forte scolorimento possono richiedere indagini. Non aprire il tappo su un motore caldo.",
    },
    { type: "subheading", text: "16. Livello del liquido freni" },
    {
      type: "paragraph",
      text: "Osserva il serbatoio e i riferimenti MIN/MAX. Un livello molto basso può dipendere da pastiglie consumate o da una perdita e va verificato prima di mettersi alla guida.",
    },
    { type: "subheading", text: "17. Perdite d'olio visibili" },
    {
      type: "paragraph",
      text: "Cerca tracce fresche intorno a guarnizioni, coperchio punterie, zona filtro, coppa e terreno sotto il veicolo. Una perdita attiva merita un preventivo di riparazione.",
    },
    { type: "subheading", text: "18. Stato e tensione delle cinghie visibili" },
    {
      type: "paragraph",
      text: "Osserva eventuali crepe, sfilacciature o segni di usura sulle cinghie accessorie, senza toccare parti in movimento. La **cinghia di distribuzione** può non essere visibile: chiedi documentazione della sostituzione se prevista.",
    },
    { type: "subheading", text: "19. Morsetti e collegamenti della batteria" },
    {
      type: "paragraph",
      text: "Controlla ossidazione, corrosione biancastra o collegamenti allentati. Non effettuare manovre sulle connessioni senza competenza e procedure sicure.",
    },
    { type: "subheading", text: "20. Filtro aria motore" },
    {
      type: "paragraph",
      text: "Se accessibile in sicurezza, verifica se è molto sporco o ostruito. Un filtro in condizioni trascurate può suggerire che la manutenzione di routine non sia stata regolare.",
    },
    { type: "heading", text: "Prova su strada: cosa osservare" },
    { type: "subheading", text: "21. Avviamento a freddo" },
    {
      type: "paragraph",
      text: "Chiedi di provare il motore quando è davvero freddo. Avvio difficoltoso, minimo irregolare, fumo persistente o rumori inconsueti possono comparire solo prima che si scaldi.",
    },
    { type: "subheading", text: "22. Frenata progressiva e in linea retta" },
    {
      type: "paragraph",
      text: "I freni dovrebbero rispondere in modo prevedibile, senza vibrazioni o deviazioni anomale. Prova in condizioni sicure, senza manovre pericolose. Frenata instabile o pedale anomalo richiedono un controllo.",
    },
    { type: "subheading", text: "23. Accelerazione regolare" },
    {
      type: "paragraph",
      text: "L'auto dovrebbe rispondere senza grandi esitazioni, strattoni o vuoti di potenza. Nota eventuali differenze tra accelerazione leggera e più decisa, nel rispetto delle condizioni stradali.",
    },
    { type: "subheading", text: "24. Cambiate manuali o automatiche" },
    {
      type: "paragraph",
      text: "Un cambio manuale non dovrebbe grattare o mostrare difficoltà anomale nell'inserimento; uno automatico non dovrebbe produrre forti colpi, slittamenti o ritardi eccessivi. Valuta il comportamento durante diversi passaggi di marcia.",
    },
    { type: "subheading", text: "25. Sterzo e traiettoria" },
    {
      type: "paragraph",
      text: "Il veicolo dovrebbe mantenere la direzione in condizioni normali senza tirare vistosamente da un lato. Vibrazioni allo sterzo o gioco eccessivo possono dipendere da pneumatici, assetto o componenti dello sterzo.",
    },
    { type: "subheading", text: "26. Rumori dalle sospensioni" },
    {
      type: "paragraph",
      text: "Ascolta colpi secchi, cigolii o scricchiolii sulle irregolarità della strada. Rumori ripetuti possono segnalare ammortizzatori, boccole o altri componenti da sostituire.",
    },
    { type: "subheading", text: "27. Spie che compaiono durante la guida" },
    {
      type: "paragraph",
      text: "Controlla quadro e messaggi di errore. Una spia che compare solo con il motore in temperatura o sotto carico può segnalare problemi che non si vedono da fermo.",
    },
    { type: "heading", text: "Come usare i risultati dell'ispezione" },
    { type: "subheading", text: "Fai eseguire una verifica preacquisto da un professionista" },
    {
      type: "paragraph",
      text: "Un meccanico indipendente con un ponte può individuare ruggine strutturale, danni al telaio, perdite nascoste e usura delle sospensioni che sfuggono a un controllo visivo o a un breve giro.",
    },
    { type: "subheading", text: "Richiedi un rapporto sulla storia del veicolo" },
    {
      type: "paragraph",
      text: "A seconda del paese, servizi di controllo storico e registri locali possono riportare incidenti, sinistri assicurativi, precedenti proprietari e chilometraggi registrati. Queste fonti **non sono esaustive**, ma forniscono indizi utili.",
    },
    { type: "subheading", text: "Tratta il prezzo in base ai problemi riscontrati" },
    {
      type: "paragraph",
      text: "Difetti documentati e un preventivo scritto per la riparazione possono essere basi concrete per negoziare il prezzo o chiedere un intervento prima della vendita.",
    },
    { type: "subheading", text: "Rinuncia se i documenti mancano e emergono segnali preoccupanti" },
    {
      type: "paragraph",
      text: "Un'auto senza storico manutenzione e con seri problemi emersi dall'ispezione comporta un rischio elevato. Valuta altre alternative.",
    },
    { type: "heading", text: "Dopo l'acquisto: inizia uno storico di manutenzione" },
    {
      type: "paragraph",
      text: "Conserva **fatture, data del passaggio di proprietà, chilometri di partenza, controlli fatti e interventi programmati**. In CarCare Diary puoi annotare manutenzioni e riparazioni per creare uno storico ordinato. Se usi un link per condividere il veicolo, ricorda che la vista pubblica potrebbe mostrare **solo alcuni campi** e non necessariamente importi o dati privati. Quello storico documenta quanto inserito dall'utente: non è uno storico ufficiale certificato.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Cosa inserire nello storico manutenzione auto", href: "/it/blog/cosa-inserire-storico-manutenzione-auto" },
        { label: "Checklist manutenzione auto", href: "/it/blog/checklist-manutenzione-auto" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Condividere lo storico manutenzione", href: "/it/condividere-storico-manutenzione-auto" },
        { label: "App per lo storico manutenzione", href: "/it/app-storico-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "checklist-acquisto-auto-usata",
  cta: {
    kind: "checklist",
    headline: "Tieni uno storico chiaro fin dal primo giorno",
    endHeadline: "Segui la manutenzione della tua nuova auto fin dall'inizio",
    image: "log",
    subtitle: "Registra tagliandi e riparazioni della tua prossima auto.",
    endSubtitle: "Conserva riparazioni, controlli e promemoria in un'unica app.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Checklist acquisto auto usata: 27 controlli | CarCare Diary",
    description: "Checklist pratica per controllare carrozzeria, abitacolo, motore e prova su strada prima di comprare un'auto usata, con documenti e storico tagliandi.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/used-car-inspection-checklist" },
      { hreflang: "fr", path: "/fr/blog/checklist-achat-voiture-occasion" },
      { hreflang: "de", path: "/de/blog/gebrauchtwagen-checkliste-kauf" },
      { hreflang: "es", path: "/es/blog/checklist-comprar-coche-segunda-mano" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/used-car-inspection-checklist" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const usedCarInspectionChecklistIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
