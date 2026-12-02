import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/usura-irregolare-pneumatici-cause";

const faqs = [
  {
    question: "Una pressione sbagliata può causare usura irregolare?",
    answer: "Sì. Una pressione eccessiva tende a consumare di più il centro del battistrada, mentre una pressione troppo bassa può consumare entrambe le spalle. Entrambe le condizioni possono peggiorare la durata e la risposta della gomma. Usa il valore raccomandato dal costruttore dell'auto, non il massimo indicato sullo pneumatico.",
  },
  {
    question: "Ogni quanti chilometri invertire gli pneumatici per prevenire l'usura?",
    answer: "Molti costruttori indicano **8.000-12.000 km**, talvolta circa ogni due cambi dell'olio, ma non è una scadenza valida per ogni auto. La distribuzione del peso e gli sforzi di trazione, sterzata e frenata consumano diversamente i vari assi. L'inversione regolare può distribuire meglio l'usura quando è ammessa.",
  },
  {
    question: "La convergenza influisce sul consumo delle gomme?",
    answer: "Sì. Se convergenza o campanatura non rientrano nei parametri previsti, la gomma può appoggiare in modo inclinato o trascinare lateralmente, consumandosi su zone specifiche. Controlla l'assetto dopo urti importanti, lavori alle sospensioni o quando compare un consumo insolito.",
  },
  {
    question: "Ammortizzatori scarichi possono provocare usura irregolare?",
    answer: "Sì. Se ammortizzatori o montanti non controllano bene i movimenti della ruota, questa può rimbalzare e consumare il battistrada a onde o a chiazze. Se noti questo schema, soprattutto su un'auto con molti chilometri, fai controllare le sospensioni.",
  },
  {
    question: "È sicuro guidare con pneumatici consumati in modo irregolare?",
    answer: "Dipende dalla gravità. Un consumo lieve con battistrada ancora adeguato può essere monitorato mentre si identifica la causa. Una zona fortemente consumata, un rigonfiamento o un danno strutturale richiedono invece l'intervento immediato di un professionista e spesso la sostituzione. Frenata, stabilità e aderenza sul bagnato possono peggiorare anche prima del limite legale.",
  },
  {
    question: "Come posso annotare la manutenzione degli pneumatici?",
    answer: "Registra ogni inversione, controllo della pressione, regolazione della geometria e sostituzione con data e chilometraggio. Aggiungi note sul tipo di usura: in CarCare Diary queste informazioni restano collegate allo storico del veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Usura irregolare degli pneumatici",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché gli pneumatici si consumano in modo irregolare?",
    lede: "Quando uno pneumatico si consuma soprattutto al centro, sui bordi o soltanto su un lato, spesso rivela qualcosa su **pressione di gonfiaggio, convergenza, sospensioni o mancata inversione delle gomme**. Il disegno dell'usura può orientare la diagnosi, ma non la sostituisce. Se ci sono zone ormai lisce, rigonfiamenti o danni alla struttura, regolare la pressione non basta: potrebbe essere necessaria la sostituzione immediata.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Fra le cause più comuni figurano **pressione eccessiva o insufficiente, assetto delle ruote non corretto, ammortizzatori usurati e inversioni non eseguite**. L'usura concentrata al centro può suggerire pressione troppo alta; il consumo su entrambe le spalle, pressione bassa; su un solo bordo, geometria delle ruote fuori tolleranza.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "La forma del consumo fornisce indizi, non una diagnosi certa. **Non continuare a guidare** con tele visibili, rigonfiamenti, danni strutturali o una marcata perdita di stabilità.",
    },
    { type: "heading", text: "Quando evitare di continuare a guidare" },
    { type: "paragraph", text: "Richiedi una verifica prima di rimettere l'auto in marcia se:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il battistrada ha raggiunto gli indicatori di usura oppure è sotto il limite applicabile al tipo di gomma e alle regole locali.",
        "Noti rigonfiamenti, tele visibili, tagli seri o crepe strutturali.",
        "L'auto tira fortemente da un lato o la stabilità è peggiorata in modo evidente.",
        "Le vibrazioni sono intense, soprattutto a velocità elevate.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Tipi di usura e possibili cause" },
    {
      type: "table",
      headers: ["Aspetto del battistrada", "Possibile causa", "Cosa può indicare"],
      rows: [
        ["**Centro molto consumato, spalle conservate**", "Pressione eccessiva", "Una gomma troppo gonfia può poggiare di più nella zona centrale, che si consuma prima."],
        ["**Entrambe le spalle consumate, centro conservato**", "Pressione insufficiente", "Una gomma sgonfia tende a deformarsi e appoggiare maggiormente sui due bordi."],
        ["**Bordo interno molto consumato**", "Campanatura negativa o geometria fuori tolleranza", "La ruota può essere inclinata verso l'interno; su alcuni veicoli è previsto in parte dall'assetto, ma un consumo anomalo può indicare boccole, snodi o convergenza da controllare."],
        ["**Bordo esterno molto consumato**", "Campanatura positiva, guida sportiva in curva o problemi alle sospensioni", "La causa può essere una geometria errata, curve affrontate con forti sollecitazioni o componenti usurati."],
        ["**Un lato del battistrada nettamente più consumato**", "Convergenza/divergenza o campanatura non corrette", "La ruota non lavora con l'angolo previsto: conviene far misurare la geometria."],
        ["**Usura a onde, a chiazze o a scalini**", "Ammortizzatori scarichi, squilibratura", "Il contatto con l'asfalto può diventare irregolare, accompagnato da rumore e vibrazioni."],
        ["**Usura a dente di sega**", "Convergenza o divergenza fuori specifica", "I tasselli si consumano più su un bordo perché lo pneumatico scorre leggermente di traverso."],
      ],
    },
    { type: "heading", text: "Cosa controllare per prima cosa" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Pressione a freddo:** confrontala con l'etichetta del veicolo, non con il massimo scritto sul fianco.",
        "**Ultima inversione:** se è trascorso l'intervallo consigliato, programma un controllo e verifica l'usura prima dello scambio.",
        "**Tendenza a tirare da un lato:** nota se l'auto devia in rettilineo.",
        "**Vibrazioni:** segna a quali velocità compaiono.",
        "**Tutte e quattro le gomme:** osserva se lo stesso schema si ripete o interessa un solo pneumatico.",
      ],
    },
    { type: "heading", text: "Come può aiutare lo storico di manutenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data e chilometri dell'ultima inversione degli pneumatici.",
        "Ultimo controllo della convergenza e risultati, se disponibili.",
        "Riparazioni delle sospensioni e colpi contro buche o marciapiedi.",
        "Controlli della pressione e periodi in cui una gomma è stata sgonfia.",
      ],
    },
    { type: "heading", text: "Come registrare gli interventi sugli pneumatici" },
    { type: "paragraph", text: "In CarCare Diary puoi salvare inversioni, controlli della pressione, convergenze ed eventuali sostituzioni con data, chilometri e note. Descrivere il tipo di consumo osservato a ogni ispezione è utile per capire quando il problema è iniziato e se torna dopo una riparazione." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando controllare la pressione degli pneumatici", href: "/it/blog/quando-controllare-pressione-pneumatici" },
        { label: "Quando invertire gli pneumatici", href: "/it/blog/ogni-quanti-chilometri-invertire-pneumatici" },
        { label: "Quando fare la convergenza", href: "/it/blog/quando-fare-convergenza-auto" },
        { label: "Quando sostituire gli pneumatici", href: "/it/blog/quando-cambiare-pneumatici-auto" },
        { label: "Manutenzione in base ai chilometri", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "App per la manutenzione dell'auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "usura-irregolare-pneumatici-cause",
  cta: {
    kind: "symptom",
    headline: "Registra tutti i controlli degli pneumatici",
    endHeadline: "Tutto lo storico di gomme e assetto in un unico posto",
    image: "log",
    subtitle: "Pressione, convergenza, inversioni e anomalie documentate.",
    endSubtitle: "Registra ogni controllo di gomme e assetto con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Usura irregolare pneumatici: cause e controlli | CarCare Diary",
    description: "Scopri cosa indica l'usura irregolare degli pneumatici: pressione, convergenza, ammortizzatori e segnali che rendono necessaria la sostituzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-are-my-tires-wearing-unevenly" },
      { hreflang: "fr", path: "/fr/blog/usure-irreguliere-pneus-causes" },
      { hreflang: "de", path: "/de/blog/reifen-ungleichmaessig-abgefahren-ursachen" },
      { hreflang: "es", path: "/es/blog/desgaste-irregular-neumaticos-causas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-are-my-tires-wearing-unevenly" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyAreMyTiresWearingUnevenlyIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
