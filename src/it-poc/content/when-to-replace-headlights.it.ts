import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-lampadine-fari-auto";

const faqs = [
  {
    question: "Quanto durano le lampadine dei fari?",
    answer: "Dipende molto dalla tecnologia. Le **alogene** possono essere progettate per alcune centinaia fino a oltre mille ore, ma vibrazioni, calore e frequenza d'uso ne influenzano la durata reale. Le **HID/xenon** durano spesso più delle alogene. I **LED** possono durare ancora più a lungo e, su alcune auto, sono progettati per l'intera vita utile del veicolo. Non esiste un numero di chilometri valido per tutti i sistemi.",
  },
  {
    question: "Conviene sostituire entrambe le lampadine allo stesso tempo?",
    answer: "Per **alogene e HID** spesso sì. Se le lampadine sono state montate contemporaneamente hanno subito un utilizzo simile, quindi anche la seconda potrebbe avvicinarsi alla fine della sua vita. Cambiarle insieme aiuta inoltre a ottenere una luminosità omogenea. La stessa logica si applica meno ai gruppi **LED** integrati, che non vengono normalmente sostituiti nello stesso modo.",
  },
  {
    question: "Quali sono i principali tipi di fari?",
    answer: "Le tecnologie più comuni sono **alogene**, con filamento di tungsteno e luce generalmente calda; **HID/xenon**, a scarica, con luce intensa e spesso più bianca; e **LED**, efficienti e molto longevi. Esistono anche sistemi laser su pochi modelli specialistici. Per scegliere il componente compatibile consulta il manuale del veicolo.",
  },
  {
    question: "Posso cambiare le lampadine dei fari da solo?",
    answer: "Su molte auto con lampadine **alogene** è possibile accedere al retro del faro dal vano motore, talvolta senza attrezzi. Su veicoli più recenti possono essere necessari lo smontaggio di rivestimenti, passaruota o parti del paraurti. I sistemi **xenon** e alcuni **LED** includono circuiti ad **alta tensione**: è prudente affidarsi a un professionista. Controlla sempre le istruzioni specifiche per il modello.",
  },
  {
    question: "Che cos'è l'ossidazione dei fari e riduce la luminosità?",
    answer: "Le lenti in *policarbonato* possono ingiallire e diventare opache per l'esposizione ai raggi UV. Questo riduce la quantità di luce che raggiunge la strada anche se la lampadina è nuova. In alcuni casi un kit di ripristino può lucidare la lente; altre volte occorre un trattamento professionale o la sostituzione del componente.",
  },
  {
    question: "Come posso registrare il cambio dei fari?",
    answer: "Salva la data, il tipo di lampadina, il lato sostituito e possibilmente marca e codice. In CarCare Diary puoi creare un intervento di manutenzione, aggiungere note e recuperare rapidamente lo storico delle sostituzioni.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare le lampadine dei fari",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando bisogna cambiare le lampadine dei fari?",
    lede: "I fari sono fondamentali per la sicurezza: devono illuminare la strada in modo affidabile durante la guida notturna e in condizioni di scarsa visibilità. A differenza di altri interventi di manutenzione, **non esiste un intervallo di sostituzione basato sui chilometri**. Le lampadine vanno cambiate se si bruciano, si affievoliscono nettamente, lampeggiano, cambiano colore o non illuminano più in modo adeguato. Aspettare che una lampadina si spenga completamente significa rischiare di viaggiare con un solo faro.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Sostituisci le lampadine quando **non funzionano, fanno meno luce, sfarfallano o cambiano tonalità**. Per le lampadine *alogene* e allo *xeno* (HID), spesso è opportuno cambiarle in coppia, anche se il guasto riguarda un solo lato. I fari **LED** possono richiedere la riparazione di un modulo o dell'intero gruppo ottico, non la semplice sostituzione di una lampadina.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se i fari **non permettono una visibilità adeguata**, **non guidare al buio** finché non vengono ripristinati. Non ignorare gli avvisi di guasto delle luci.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Tipi di lampadine e sistemi di illuminazione" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Alogene",
          items: [
            "Molto diffuse nei veicoli prodotti fino alla metà degli anni 2010, utilizzano un filamento di tungsteno in un bulbo contenente gas alogeno. Producono una luce bianca calda, hanno un costo di sostituzione generalmente contenuto e una durata limitata. Quando una lampadina si brucia, spesso conviene sostituire anche l'altra, installata alla stessa epoca.",
          ],
          variant: "bullet",
        },
        {
          title: "HID o xenon",
          items: [
            "I fari allo xeno utilizzano una scarica elettrica ad alta intensità. Erano frequenti su auto di fascia media e alta negli anni 2000 e 2010; offrono una luce più intensa e bianca delle alogene, ma possono perdere luminosità con il tempo. **I componenti ad alta tensione rendono opportuno rivolgersi a un professionista** per la sostituzione.",
          ],
          variant: "bullet",
        },
        {
          title: "LED",
          items: [
            "Sempre più comuni nelle auto recenti, i **LED** offrono una lunga vita operativa e una luce bianca intensa. Alcuni fari LED originali sono progettati per durare quanto il veicolo, ma possono comunque guastarsi. Il problema può riguardare l'elettronica di alimentazione o l'intero gruppo ottico, anziché una lampadina intercambiabile.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Segnali che indicano la necessità di intervenire" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Un faro spento",
          items: [
            "È il segnale più evidente. La visibilità peggiora e, in molte giurisdizioni, circolare con un faro non funzionante viola le norme stradali. Per **alogene** e **HID** valuta la sostituzione in coppia.",
          ],
          variant: "bullet",
        },
        {
          title: "Luce molto più debole",
          items: [
            "Le lampadine **alogene** e **xenon** perdono gradualmente intensità. Il confronto tra i due lati può rendere evidente un degrado che, giorno dopo giorno, passa inosservato.",
          ],
          variant: "bullet",
        },
        {
          title: "Sfarfallio o funzionamento intermittente",
          items: [
            "Può indicare un filamento in esaurimento, un contatto allentato o un problema elettrico. Richiede verifica, soprattutto se compare sulle buche o all'accensione.",
          ],
          variant: "bullet",
        },
        {
          title: "Colore diverso o fascio irregolare",
          items: [
            "Alcune **HID** invecchiate assumono tonalità gialle o rosate; un fascio asimmetrico può dipendere anche da montaggio scorretto o orientamento del faro.",
          ],
          variant: "bullet",
        },
        {
          title: "Messaggio sul cruscotto",
          items: [
            "Molte auto moderne rilevano le lampadine esterne guaste e indicano quale luce controllare.",
          ],
          variant: "bullet",
        },
        {
          title: "Fari opachi o ingialliti",
          items: [
            "L'ossidazione della lente in *policarbonato* riduce la luce anche con lampadine nuove. Può servire un ripristino della superficie, non la sostituzione della lampadina.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Perché la manutenzione dei fari è importante" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una visibilità notturna ridotta diminuisce il tempo disponibile per riconoscere pericoli e reagire.",
        "Un'auto con un solo faro acceso può essere scambiata per una motocicletta da chi arriva in senso opposto.",
        "Fari deboli rendono più difficile vedere pedoni, ciclisti e ostacoli.",
        "Luci guaste possono comportare sanzioni o problemi durante la revisione, secondo la normativa applicabile.",
      ],
    },
    { type: "heading", text: "Come registrare la sostituzione" },
    { type: "paragraph", text: "Con **CarCare Diary** puoi annotare gli interventi sulle luci con data, chilometraggio e note. Sapere quando è stata montata la lampadina permette di valutare se l'altra, installata insieme, potrebbe richiedere un controllo. Registra:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data dell'intervento.",
        "Tipo di lampadina, marca e codice ricambio, se noto.",
        "Lato interessato: sinistro, destro oppure entrambi.",
        "Sintomi e condizioni che hanno motivato la sostituzione.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Quando cambiare la batteria dell'auto", href: "/it/blog/quando-cambiare-batteria-auto" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Quando cambiare le spazzole tergicristallo", href: "/it/blog/quando-cambiare-spazzole-tergicristallo" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-lampadine-fari-auto",
  cta: {
    kind: "replacement",
    headline: "Tieni traccia di ogni sostituzione dei fari",
    endHeadline: "Uno storico chiaro anche per le piccole riparazioni",
    image: "log",
    subtitle: "Date, lampadine montate e note in un solo posto.",
    endSubtitle: "Registra gli interventi, tieni aggiornati i chilometri e conserva lo storico dell'auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare le lampadine dei fari auto | CarCare Diary",
    description: "Scopri quando sostituire le lampadine dei fari, i sintomi di scarsa luminosità e le differenze tra alogene, xenon e LED.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-headlights" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-ampoules-phares" },
      { hreflang: "de", path: "/de/blog/wann-scheinwerferlampen-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-bombillas-faros-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-headlights" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceHeadlightsIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
