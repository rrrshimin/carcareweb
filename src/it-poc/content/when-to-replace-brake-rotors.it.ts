import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-dischi-freno";

const faqs = [
  {
    question: "Quanto durano i dischi dei freni?",
    answer: "Dipende molto dallo stile di guida, dalla qualità dei dischi, dal tipo di pastiglie, dal peso dell'auto e dall'intensità delle frenate. Frenate aggressive, traino, percorsi di montagna e pista accorciano la vita dei dischi rispetto a un impiego moderato. Spesso i dischi durano più di un treno di pastiglie, ma non esiste una percorrenza valida per tutte le auto e tutte le condizioni.",
  },
  {
    question: "Bisogna cambiare dischi e pastiglie insieme?",
    answer: "Non sempre, ma spesso è consigliabile. Se i dischi sono sotto il limite di spessore, rigati in profondità, crepati o molto usurati, vanno sostituiti insieme alle pastiglie. Montare pastiglie nuove su dischi danneggiati può consumarle rapidamente e non ripristinare una frenata sicura. La decisione va presa dopo misura e controllo delle condizioni.",
  },
  {
    question: "I dischi possono essere rettificati invece di sostituiti?",
    answer: "A volte sì, se sono sufficientemente spessi e non presentano crepe, solchi gravi o danni incompatibili con la lavorazione. La rettifica rimuove un sottile strato di materiale per uniformare la superficie. Se il disco è vicino allo spessore minimo, la lavorazione potrebbe portarlo sotto il limite di sicurezza: in quel caso serve un disco nuovo. L'officina deve basarsi sullo spessore misurato e sulle specifiche.",
  },
  {
    question: "Perché i dischi dei freni si deformano?",
    answer: "Il fenomeno spesso chiamato «dischi deformati» è più correttamente legato a variazioni di spessore o depositi irregolari sulla superficie. Frenate molto intense e prolungate, bruschi cambi di temperatura o una pinza che resta parzialmente bloccata possono provocare stress termico e trasferimento irregolare di materiale dalla pastiglia al disco. Il risultato può essere una pulsazione sul pedale e talvolta sul volante.",
  },
  {
    question: "I dischi anteriori e posteriori si usurano allo stesso ritmo?",
    answer: "Generalmente no. Durante la decelerazione il trasferimento di carico fa sì che i freni anteriori svolgano spesso una parte maggiore del lavoro. Per questo dischi e pastiglie anteriori tendono a consumarsi prima di quelli posteriori. Dipende comunque dal progetto del veicolo e dalla ripartizione della frenata.",
  },
  {
    question: "Come registro la sostituzione dei dischi freno?",
    answer: "Annota data, chilometri, asse interessato, ricambi montati ed eventuali sintomi. In CarCare Diary puoi tenere lo storico degli interventi sui freni, aggiungere note e impostare un promemoria per una futura ispezione.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare i dischi dei freni",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare i dischi dei freni?",
    lede: "I dischi dei freni si sostituiscono in base a **usura, spessore misurato, condizioni e sintomi**, non dopo un chilometraggio fisso. Di norma vengono controllati quando si cambiano le pastiglie. L'impianto frenante è essenziale per la sicurezza: vibrazioni in frenata, rumori di sfregamento metallico, deviazioni laterali o un aumento evidente dello spazio d'arresto richiedono una verifica tempestiva in officina.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Sostituisci i dischi se lo spessore è **inferiore al minimo prescritto**, se presentano solchi profondi, crepe, danni o un'usura incompatibile con un funzionamento sicuro. Un meccanico deve misurarli e valutarli insieme alle pastiglie.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se la frenata è sensibilmente meno efficace, il pedale si comporta in modo anomalo, senti un forte rumore di **metallo contro metallo** o l'auto devia molto quando freni, **non continuare a guidare**. Fermati in sicurezza e richiedi assistenza: prendere nota del problema non sostituisce la riparazione.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Quando è necessario sostituire i dischi freno" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Spessore sotto il limite minimo",
          items: [
            "Ogni disco ha uno spessore minimo di esercizio indicato sul componente oppure nella documentazione tecnica. Se la misura, effettuata dall'officina con un micrometro, è inferiore al limite, il disco va sostituito: non rimane materiale sufficiente per dissipare il calore in sicurezza.",
          ],
          variant: "bullet",
        },
        {
          title: "Durante la sostituzione delle pastiglie",
          items: [
            "Quando monti pastiglie nuove, i dischi dovrebbero essere ispezionati e misurati. In quel momento il meccanico stabilisce se possono rimanere in servizio, essere eventualmente rettificati o devono essere sostituiti.",
          ],
          variant: "bullet",
        },
        {
          title: "Se compaiono sintomi in frenata",
          items: [
            "Vibrazioni, pulsazioni, rumori metallici, deviazioni o una distanza di arresto più lunga richiedono un controllo immediato, non il semplice rinvio al tagliando successivo.",
          ],
          variant: "bullet",
        },
        {
          title: "Se sono visibilmente danneggiati",
          items: [
            "Solchi profondi dovuti al contatto con il supporto metallico di una pastiglia consumata, crepe, corrosione profonda sulla superficie frenante o colorazione bluastra da surriscaldamento possono rendere necessaria la sostituzione.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Sintomi di dischi freno usurati o danneggiati" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Vibrazione o pulsazione sul pedale",
          items: [
            "Una pulsazione ritmica durante la frenata, spesso più evidente a velocità elevate, può dipendere da variazioni di spessore o irregolarità della superficie, spesso chiamate impropriamente dischi «storti». A volte la vibrazione si trasmette anche al volante.",
          ],
          variant: "bullet",
        },
        {
          title: "Rumore di sfregamento metallico",
          items: [
            "Un rumore di metallo contro metallo può significare che le pastiglie si sono consumate completamente e il loro supporto tocca il disco, danneggiandolo rapidamente. È una situazione da affrontare subito.",
          ],
          variant: "bullet",
        },
        {
          title: "Spazio d'arresto aumentato",
          items: [
            "Se per fermare l'auto serve chiaramente più distanza rispetto al solito, l'intero impianto frenante deve essere verificato professionalmente.",
          ],
          variant: "bullet",
        },
        {
          title: "L'auto tira a destra o a sinistra in frenata",
          items: [
            "Una pinza che si blocca, un'usura diversa delle pastiglie o condizioni differenti dei dischi possono generare una forza frenante asimmetrica e far deviare l'auto.",
          ],
          variant: "bullet",
        },
        {
          title: "Solchi profondi sulla superficie del disco",
          items: [
            "Solchi causati dal supporto metallico di pastiglie esaurite indicano un danno reale. Una leggera ruggine superficiale che scompare dopo poche frenate è comune; i solchi profondi non lo sono.",
          ],
          variant: "bullet",
        },
        {
          title: "Fischi persistenti",
          items: [
            "Possono dipendere dagli indicatori di usura o dal materiale delle pastiglie, ma anche da una superficie del disco irregolare o vetrificata. Non bastano da soli per diagnosticare il disco.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa succede se ignori i dischi usurati" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il contatto prolungato tra metallo e disco danneggia rapidamente entrambi i componenti.",
        "Una frenata meno efficace aumenta gli spazi d'arresto e il rischio di incidente.",
        "Dischi fortemente usurati possono lesionarsi sotto forte stress termico, con possibili guasti improvvisi.",
        "Rimandare il lavoro può far aumentare il costo della riparazione e, in presenza di sfregamento metallico, danneggiare anche le pinze.",
      ],
    },
    { type: "heading", text: "Come registrare la sostituzione dei dischi" },
    { type: "paragraph", text: "Con CarCare Diary puoi documentare gli interventi sull'impianto frenante. Conserva queste informazioni:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data dell'intervento.",
        "Chilometraggio del veicolo.",
        "Asse interessato: anteriore, posteriore o entrambi.",
        "Marca e specifica dei ricambi usati, se conosciute.",
        "Eventuale sostituzione contemporanea delle pastiglie.",
        "Sintomi e motivi che hanno portato al controllo, più eventuali note dell'officina.",
      ],
    },
    {
      type: "paragraph",
      text: "Uno storico di dischi e pastiglie facilita la pianificazione delle prossime ispezioni e rende chiaro cosa è stato fatto sul veicolo.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "Quando cambiare il liquido dei freni", href: "/it/blog/quando-cambiare-liquido-freni" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-dischi-freno",
  cta: {
    kind: "replacement",
    headline: "Registra la sostituzione dei dischi freno",
    endHeadline: "Tutta la manutenzione dei freni in un unico posto",
    image: "log",
    subtitle: "Conserva lo storico degli interventi e dei controlli.",
    endSubtitle: "Registra ogni lavoro sui freni con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare i dischi dei freni | CarCare Diary",
    description: "Scopri quando sostituire i dischi freno, quali sintomi richiedono un controllo e perché lo spessore minimo è più importante dei chilometri.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-brake-rotors" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-disques-frein" },
      { hreflang: "de", path: "/de/blog/wann-bremsscheiben-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-discos-freno" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-brake-rotors" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceBrakeRotorsIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};