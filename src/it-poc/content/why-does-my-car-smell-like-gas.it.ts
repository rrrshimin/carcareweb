import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/odore-benzina-auto-cause";

const faqs = [
  {
    question: "È pericoloso sentire odore di benzina dall'auto?",
    answer: "Può esserlo. I vapori della benzina sono infiammabili e una perdita vicino a fonti di calore o scintille può provocare un incendio. Un odore forte e persistente, soprattutto nell'abitacolo, deve essere considerato un problema di sicurezza. Spegni il motore, evita sigarette e altre fonti d'innesco e fai controllare l'auto prima di ripartire.",
  },
  {
    question: "È normale sentire odore di benzina subito dopo il rifornimento?",
    answer: "Un odore lieve e momentaneo può dipendere da qualche goccia versata sulla carrozzeria, sul bocchettone o sulle mani. Dovrebbe scomparire rapidamente. Se è intenso o rimane anche dopo esserti allontanato dal distributore, verifica la chiusura del tappo e fai escludere una fuga di carburante o vapori.",
  },
  {
    question: "Un tappo del serbatoio allentato può provocare odore di benzina?",
    answer: "Sì. Un tappo allentato, danneggiato o mancante può lasciar fuoriuscire vapori, soprattutto dopo il rifornimento. Controllare la chiusura o sostituire un tappo difettoso è un primo passo semplice. Può anche comparire una spia motore per un problema EVAP.",
  },
  {
    question: "Perché sento odore di benzina dopo aver guidato?",
    answer: "Le possibili cause includono un iniettore che perde quando il motore viene spento, un raccordo del carburante non a tenuta, un guasto all'EVAP o benzina incombusta nello scarico. Un odore persistente dopo la marcia deve essere verificato da un professionista.",
  },
  {
    question: "Può esserci una perdita di benzina senza una pozzanghera visibile?",
    answer: "Sì. Piccole perdite in guarnizioni, tubi o raccordi possono liberare vapori o goccioline senza formare una chiazza sotto l'auto. L'odore può comparire prima di una perdita evidente. Un pavimento asciutto non basta a escludere un problema.",
  },
  {
    question: "Come registro le riparazioni del sistema carburante?",
    answer: "Dopo la diagnosi e la riparazione, salva data, chilometri, anomalia riscontrata e componenti riparati o sostituiti. In CarCare Diary puoi annotare anche i sintomi e i codici comunicati dal meccanico nello storico degli interventi dell'auto.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Odore di benzina in auto",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "4 min di lettura",
    title: "Perché sento odore di benzina nell'auto?",
    lede: "Un odore di benzina merita attenzione. Una traccia lieve e temporanea subito dopo il rifornimento, o in alcune circostanze all'avviamento a freddo, può avere una spiegazione transitoria. Ma **un odore forte, persistente o percepito nell'abitacolo è un problema di sicurezza**: benzina e vapori sono infiammabili e una perdita importante può provocare un incendio. In caso di dubbio, fermati in sicurezza e richiedi un'ispezione.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Fra le cause possibili ci sono **tappo del serbatoio allentato o danneggiato, perdita da un iniettore, tubo o raccordo del carburante che perde, problema del circuito di recupero vapori (EVAP) o benzina versata durante il rifornimento**. Un odore intenso, soprattutto all'interno, va trattato come un potenziale rischio di incendio.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Un odore **forte, persistente o percepito nell'abitacolo** è un possibile rischio di incendio. **Spegni il motore**, evita fiamme, scintille e sigarette vicino al veicolo e fai ispezionare l'auto prima di riprendere la marcia. Un odore persistente **non è normale**.",
    },
    { type: "heading", text: "Quando fermarsi e chiedere assistenza" },
    { type: "paragraph", text: "**Ferma l'auto appena puoi farlo in sicurezza e richiedi un'ispezione se:**" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "L'odore è forte o persistente e non si limita a pochi istanti dopo il rifornimento.",
        "La benzina si sente **nell'abitacolo**.",
        "Noti una perdita visibile o una zona bagnata di carburante sotto l'auto.",
        "L'odore compare insieme a una spia di avaria.",
      ],
    },
    { type: "paragraph", text: "**Spegni il motore, evita fiamme, scintille e sigarette vicino al veicolo e non riprendere la marcia finché un professionista non abbia escluso una perdita pericolosa.** Se sospetti una perdita importante, allontanati dal veicolo e contatta l'assistenza o i soccorsi." },
    { type: "primaryCta" },
    { type: "heading", text: "Cause comuni dell'odore di benzina" },
    { type: "subheading", text: "Tappo del serbatoio allentato, rotto o mancante" },
    { type: "paragraph", text: "Se il tappo non chiude correttamente, i vapori possono uscire dal serbatoio e provocare odore, soprattutto dopo aver fatto benzina. È una delle prime verifiche semplici. La chiusura difettosa può anche generare un codice di errore EVAP e accendere la spia motore." },
    { type: "subheading", text: "Benzina versata durante il rifornimento" },
    { type: "paragraph", text: "Piccole quantità di carburante finite sulla carrozzeria, sulle mani o vicino al bocchettone possono emanare un odore temporaneo. Se scompare rapidamente e non torna, il rifornimento potrebbe spiegarlo. Non attribuire però automaticamente a un versamento un odore forte o persistente." },
    { type: "subheading", text: "Perdita da iniettore o guarnizioni" },
    { type: "paragraph", text: "Una guarnizione che non tiene o un corpo iniettore danneggiato può lasciar uscire benzina nel vano motore, anche dopo lo spegnimento quando il circuito conserva pressione. L'odore può quindi essere evidente soprattutto dopo aver guidato." },
    { type: "subheading", text: "Perdita da tubi o raccordi del carburante" },
    { type: "paragraph", text: "Un tubo crepato, un raccordo allentato o un tratto corroso possono causare gocce visibili o fuoriuscita di vapori. **Qualsiasi perdita visibile di carburante richiede assistenza immediata.** Non mettere in moto l'auto per provare a localizzarla." },
    { type: "subheading", text: "Problema del sistema di recupero vapori (EVAP)" },
    { type: "paragraph", text: "L'impianto EVAP trattiene i vapori del serbatoio per evitare che si disperdano nell'atmosfera. Un canister a carbone attivo, un'elettrovalvola o un tubo guasto possono lasciarli fuoriuscire. Spesso questi problemi provocano un codice di guasto leggibile da un dispositivo diagnostico OBD." },
    { type: "subheading", text: "Miscela troppo ricca o odore dallo scarico" },
    { type: "paragraph", text: "Se al motore arriva più carburante del necessario rispetto all'aria, dallo scarico può uscire odore di benzina non bruciata. Le possibili cause comprendono sonda lambda, debimetro, regolatore di pressione o iniettore difettoso. Possono comparire anche spia motore e fumo scuro." },
    { type: "heading", text: "Cosa verificare, soltanto se è sicuro" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Controlla che il tappo del serbatoio sia chiuso bene.",
        "Osserva da distanza sicura eventuali zone bagnate sotto il veicolo o vicino al motore, **senza avvicinarti a perdite né toccare componenti caldi**.",
        "Nota quando senti di più l'odore: dopo il rifornimento, durante la marcia, dopo aver spento il motore.",
        "Annota la presenza di una spia motore; alcuni problemi del sistema EVAP possono generare codici diagnostici.",
        "**Se l'odore entra nell'abitacolo o vedi carburante, non guidare finché l'auto non è stata controllata.**",
      ],
    },
    { type: "heading", text: "Cosa può rivelare lo storico di manutenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Riparazioni precedenti agli iniettori o al circuito del carburante.",
        "Data dell'ultimo cambio del filtro carburante, quando previsto dal modello.",
        "Spia motore comparsa di recente o tuttora accesa.",
        "Interventi eseguiti vicino a tubi, raccordi e componenti EVAP.",
      ],
    },
    { type: "heading", text: "Come annotare le riparazioni dell'impianto carburante" },
    { type: "paragraph", text: "CarCare Diary **non legge direttamente i codici OBD**, ma puoi registrare i codici comunicati dal meccanico, il guasto riscontrato, i ricambi sostituiti, data e chilometraggio. Queste note sono utili per ricostruire la vicenda se l'odore torna dopo la riparazione." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Cosa indica la spia motore", href: "/it/blog/spia-motore-accesa-cosa-significa" },
        { label: "Quando cambiare il filtro carburante", href: "/it/blog/quando-cambiare-filtro-carburante" },
        { label: "Quali liquidi controllare nell'auto", href: "/it/blog/quali-liquidi-auto-controllare" },
        { label: "App per la manutenzione dell'auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "odore-benzina-auto-cause",
  cta: {
    kind: "symptom",
    headline: "Registra le riparazioni dell'impianto carburante",
    endHeadline: "Tutto lo storico dei guasti e controlli della tua auto",
    image: "log",
    subtitle: "Conserva sintomi, interventi e codici comunicati dal meccanico.",
    endSubtitle: "Registra ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Odore di benzina in auto: cause e quando fermarsi | CarCare Diary",
    description: "Scopri perché senti odore di benzina in auto, dalle perdite al tappo serbatoio e al sistema EVAP, e quando fermarti per sicurezza.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-smell-like-gas" },
      { hreflang: "fr", path: "/fr/blog/odeur-essence-voiture-causes" },
      { hreflang: "de", path: "/de/blog/benzingeruch-im-auto-ursachen" },
      { hreflang: "es", path: "/es/blog/olor-gasolina-coche-causas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-smell-like-gas" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyDoesMyCarSmellLikeGasIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
