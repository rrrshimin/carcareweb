import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-cinghia-distribuzione";

const faqs = [
  {
    question: "Ogni quanto si cambia la cinghia di distribuzione?",
    answer: "Dipende dal motore. Alcuni programmi indicano un intervallo approssimativo di **97.000-161.000 km (60.000-100.000 miglia)** e un limite di età intorno a **5-7 anni**, ma altre auto hanno valori differenti. **Non sono cifre universali.** La scadenza del costruttore è quella da seguire; se è previsto un doppio limite, si rispetta **il primo raggiunto**.",
  },
  {
    question: "Che differenza c'è tra cinghia e catena di distribuzione?",
    answer: "La cinghia è in gomma rinforzata, invecchia e normalmente richiede sostituzioni programmate. La catena è metallica, lubrificata dall'olio motore e spesso non ha una scadenza fissa, ma non è immune da usura o problemi ai tenditori. Sono sistemi alternativi e non vanno gestiti con lo stesso calendario.",
  },
  {
    question: "Che cos'è un motore a interferenza?",
    answer: "È un motore nel quale pistoni e valvole occupano, in momenti diversi, zone dello stesso spazio. La distribuzione mantiene sincronizzati i loro movimenti. Se la cinghia si rompe e la sincronizzazione si perde, possono urtarsi e causare danni meccanici molto costosi. Nei motori **non a interferenza** il motore di solito si ferma senza lo stesso tipo di collisione interna, ma va comunque riparato prima di riavviarlo.",
  },
  {
    question: "La cinghia dà segnali prima di rompersi?",
    answer: "Non necessariamente. Può rompersi senza alcun avviso, soprattutto dopo anni di invecchiamento. Rumori, perdite d'olio o difficoltà di avviamento richiedono diagnosi, ma non sono indicatori affidabili per aspettare oltre il limite di sostituzione.",
  },
  {
    question: "Conviene cambiare tutto il kit distribuzione?",
    answer: "Spesso sì, secondo le indicazioni del costruttore e dell'officina. Tenditore e rulli lavorano insieme alla cinghia, quindi un guasto di questi componenti può comprometterla anche se è nuova. Quando la pompa dell'acqua è integrata nel percorso o viene consigliata durante l'intervento, sostituirla insieme può ridurre la necessità di un secondo smontaggio.",
  },
  {
    question: "Come registro la sostituzione della cinghia in CarCare Diary?",
    answer: "Salva data, chilometri, ricambi e lavori eseguiti. Configura il prossimo promemoria secondo la scadenza temporale e chilometrica del tuo modello. Lo storico ti aiuta anche a dimostrare a un futuro acquirente quando è stata fatta la distribuzione.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare la distribuzione",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare la cinghia di distribuzione?",
    lede: "La cinghia di distribuzione sincronizza il movimento dell'albero motore e degli alberi a camme. Se cede mentre il motore è in funzione, può provocare danni molto gravi, soprattutto nei **motori a interferenza**. Va sostituita **secondo il programma del costruttore**, rispettando sia il limite chilometrico sia quello temporale, anche in assenza di sintomi.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Su alcuni motori sono indicati intervalli orientativi intorno a **97.000-161.000 km** (60.000-100.000 miglia), spesso accompagnati da un limite di **5-7 anni**. Non è una regola universale: motori diversi possono prevedere scadenze molto differenti. Quando il programma indica sia anni sia chilometri, il cambio va eseguito **al raggiungimento del primo dei due limiti**.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se non sai quando sia stata cambiata la cinghia e l'auto **potrebbe aver superato il proprio intervallo**, recupera il registro degli interventi o consulta un'officina **prima di usarla come se fosse in regola**. Una cinghia può rompersi **senza segnali premonitori**.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cinghia di distribuzione e catena: le differenze" },
    {
      type: "paragraph",
      text: "Prima di cercare un intervallo di sostituzione, verifica quale sistema monta il tuo motore. Non tutte le cinghie nel vano motore sono di distribuzione.",
    },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Cinghia di distribuzione",
          items: [
            "È realizzata in materiale elastomerico rinforzato e deve essere sostituita al raggiungimento dei limiti di tempo o percorrenza fissati dal costruttore. In genere è più silenziosa di una catena e il materiale invecchia anche se l'auto percorre pochi chilometri.",
          ],
          variant: "bullet",
        },
        {
          title: "Catena di distribuzione",
          items: [
            "È composta da maglie metalliche e lavora con lubrificazione del motore. In molti modelli è progettata per durare gran parte della vita del motore senza un intervallo fisso, ma può comunque allungarsi o presentare problemi a tenditori e guide.",
          ],
          variant: "bullet",
        },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Non è la cinghia servizi",
      body: "La cinghia di distribuzione sincronizza albero motore e alberi a camme. Non va confusa con la **cinghia servizi** (cinghia ausiliaria o poly-V), che aziona alternatore, climatizzatore o altri organi e ha un altro intervallo e altri segnali di usura.",
    },
    { type: "heading", text: "Chilometri, anni e kit di distribuzione" },
    {
      type: "paragraph",
      text: "Età e distanza contano in modo indipendente: si cambia al raggiungimento **del primo** dei due limiti. Le cifre seguenti sono **esempi**, non una norma universale; **prevale il programma del costruttore per il tuo motore**.",
    },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Scadenza chilometrica",
          badge: "es. 97.000-161.000 km",
          items: [
            "Alcuni costruttori indicano circa **97.000-161.000 km (60.000-100.000 miglia)**, altri meno o più. Vale soltanto la specifica del motore.",
          ],
          variant: "bullet",
        },
        {
          title: "Scadenza temporale",
          badge: "es. 5-7 anni",
          items: [
            "Su diversi modelli si parla di **5-7 anni**, indipendentemente dai chilometri, perché la gomma invecchia. Un'auto utilizzata poco può comunque richiedere l'intervento.",
          ],
          variant: "bullet",
        },
        {
          title: "Kit distribuzione",
          items: [
            "Spesso comprende cinghia, tenditore e rulli. L'officina valuta se sostituire anche la pompa dell'acqua quando è azionata dalla distribuzione o quando la procedura del costruttore lo prevede. Cambiare più componenti nello stesso intervento può evitare di ripetere in seguito lavori di smontaggio costosi.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Segnali che possono indicare un problema" },
    {
      type: "paragraph",
      text: "La cinghia **spesso non dà alcun preavviso**. L'intervallo scaduto resta il dato più affidabile. Alcuni sintomi possono comunque richiedere un controllo:",
    },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Ticchettii o rumori ritmici dal motore",
          items: [
            "Potrebbero dipendere da tensione non corretta, tenditori o altre cause meccaniche e di lubrificazione.",
          ],
          variant: "bullet",
        },
        {
          title: "Avviamento difficile",
          items: [
            "Una cinghia che salta uno o più denti può alterare la sincronizzazione; il motore potrebbe girare male o non partire.",
          ],
          variant: "bullet",
        },
        {
          title: "Mancate accensioni o minimo irregolare",
          items: [
            "Possono derivare da una fasatura alterata, ma anche da candele, bobine o alimentazione.",
          ],
          variant: "bullet",
        },
        {
          title: "Perdita d'olio vicino alla copertura della distribuzione",
          items: [
            "Olio che raggiunge la cinghia può deteriorarne il materiale. È necessario controllare insieme tenute e cinghia.",
          ],
          variant: "bullet",
        },
        {
          title: "Intervallo scaduto",
          items: [
            "Il dato più affidabile per organizzare l'intervento preventivo, anche in assenza di rumori o sintomi.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa può succedere se rimandi il cambio" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "La cinghia può rompersi improvvisamente e fermare il motore, senza un avviso precedente.",
        "**Nei motori a interferenza**, valvole e pistoni possono entrare in contatto, piegando le valvole o danneggiando pistoni e testata.",
        "**Nei motori non a interferenza**, il motore solitamente si arresta senza lo stesso tipo di collisione interna, ma resta necessario riparare il sistema prima di riavviarlo.",
        "Al costo della riparazione possono aggiungersi traino e assistenza stradale.",
        "Un arresto improvviso del motore durante la marcia può creare una situazione pericolosa.",
      ],
    },
    { type: "heading", text: "Come registrare il cambio della cinghia" },
    {
      type: "paragraph",
      text: "Per la distribuzione è importante conoscere **sia la data sia il chilometraggio**. In CarCare Diary annota:",
    },
    {
      type: "list",
      variant: "check",
      items: [
        "Data esatta dell'intervento.",
        "Chilometri al momento della sostituzione.",
        "Se sono stati cambiati anche tenditore, rulli e pompa dell'acqua.",
        "Eventuali perdite, guarnizioni e lavori aggiuntivi eseguiti durante lo smontaggio.",
      ],
    },
    {
      type: "paragraph",
      text: "Puoi creare promemoria per data e chilometraggio in base all'intervallo corretto per il tuo veicolo.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare la cinghia servizi", href: "/it/blog/quando-cambiare-cinghia-servizi-auto" },
        { label: "Piano di manutenzione per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Come registrare la manutenzione", href: "/it/registro-manutenzione-auto" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-cinghia-distribuzione",
  cta: {
    kind: "replacement",
    headline: "Ricorda il prossimo cambio distribuzione",
    endHeadline: "Non perdere una scadenza importante per il motore",
    image: "log",
    subtitle: "Conserva la data e il chilometraggio dell'ultimo intervento.",
    endSubtitle: "Registra data, chilometraggio e pezzi sostituiti e consulta lo storico in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare la cinghia di distribuzione | CarCare Diary",
    description:
      "Scopri quando sostituire la cinghia di distribuzione, quali limiti di anni e chilometri contano e perché un ritardo può danneggiare il motore.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-timing-belt" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-courroie-distribution" },
      { hreflang: "de", path: "/de/blog/wann-zahnriemen-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-correa-distribucion-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-timing-belt" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceTimingBeltIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
