import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/perche-freni-auto-fischiano";

const faqs = [
  {
    question: "Se i freni fischiano, significa sempre che c'è un guasto grave?",
    answer: "No. Un breve fischio dopo la pioggia, per la condensa notturna o durante le prime frenate del mattino è frequente e può sparire quando si pulisce la superficie del disco. Ma un rumore costante, soprattutto con raschiamento metallico, richiede una verifica rapida.",
  },
  {
    question: "Cos'è l'indicatore di usura delle pastiglie?",
    answer: "È una piccola linguetta metallica che arriva a contatto col disco quando la pastiglia è molto consumata. Il fischio acuto avverte che lo spessore del materiale d'attrito è prossimo al limite. Se lo senti ripetutamente in frenata, fai controllare le pastiglie.",
  },
  {
    question: "Le pastiglie vetrificate possono causare fischi?",
    answer: "Sì. Calore eccessivo, frenate prolungate o un rodaggio non corretto possono creare una superficie dura e liscia che vibra e fischia. La vetrificazione può anche peggiorare la frenata. Un professionista deve valutare dischi e pastiglie.",
  },
  {
    question: "Quanto posso continuare a guidare se i freni fischiano?",
    answer: "Dipende dalla causa. Se sembra attivarsi l'indicatore di usura, prenota un controllo al più presto, senza attendere che il materiale si esaurisca. **Se senti rumore metallico, il pedale cambia consistenza o la frenata perde efficacia, fermati e chiedi subito assistenza.** Non è sicuro indovinare la causa.",
  },
  {
    question: "È normale che le pastiglie nuove facciano rumore?",
    answer: "Un lieve fischio durante i primi chilometri di assestamento è possibile; alcune mescole sportive sono più rumorose. Se il rumore è intenso, aumenta oppure continua oltre il rodaggio iniziale, fai controllare montaggio, dischi e componenti antirumore.",
  },
  {
    question: "Come tengo lo storico della manutenzione dei freni?",
    answer: "Salva ogni cambio di pastiglie o dischi e ogni intervento sul liquido, con data, chilometri, asse, ricambi e note. In CarCare Diary puoi documentare il lavoro e impostare promemoria per le ispezioni future. L'app non diagnostica i problemi: registra solo gli interventi.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Perché i freni fischiano",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché i freni dell'auto fischiano?",
    lede: "Un fischio durante la frenata può avere cause relativamente innocue oppure indicare un problema urgente. Un leggero rumore nelle prime frenate dopo la pioggia o al mattino può sparire rapidamente. **Fischi persistenti, stridii metallici, vibrazioni del pedale o una frenata meno efficace**, invece, richiedono un controllo. I freni sono un sistema di sicurezza essenziale: in caso di dubbio, affidati a un professionista.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Fra le cause comuni ci sono **indicatori di usura delle pastiglie, polvere o detriti, umidità sui dischi, superfici vetrificate e componenti di fissaggio allentati**. Un breve fischio dopo la pioggia può essere normale, ma uno stridio ripetuto, un rumore di metallo contro metallo o una diminuzione dell'efficacia frenante meritano attenzione immediata.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Questa guida descrive possibili cause, **non una diagnosi**. Se i freni sembrano meno efficaci, senti sfregamento **metallo contro metallo**, l'auto tira di lato in frenata o si accende una spia dei freni, **non continuare a guidare**: fermati in sicurezza e richiedi assistenza. CarCare Diary registra gli interventi, non diagnostica i guasti.",
    },
    { type: "heading", text: "Quando il rumore dei freni richiede un controllo urgente" },
    { type: "paragraph", text: "Non continuare a utilizzare normalmente l'auto e richiedi un'ispezione tempestiva se noti:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Rumore di raschiamento o **metallo contro metallo** durante la frenata.",
        "Spazio di arresto nettamente più lungo del solito.",
        "Auto che tira a destra o a sinistra quando premi il freno.",
        "Pedale spugnoso, morbido o che scende eccessivamente.",
        "Forti vibrazioni o pulsazioni al pedale.",
        "Spia dell'impianto frenante accesa.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Cause frequenti dei fischi dei freni" },
    { type: "subheading", text: "Indicatore di usura delle pastiglie" },
    { type: "paragraph", text: "Molte pastiglie hanno una piccola linguetta metallica che tocca il disco quando il materiale d'attrito diventa sottile. Produce volutamente un fischio acuto per avvisare che è arrivato il momento di controllare le pastiglie. Se lo senti a ogni frenata, prenota presto un'ispezione." },
    { type: "subheading", text: "Umidità e ossido superficiale" },
    { type: "paragraph", text: "Sui dischi in ghisa può comparire una sottile patina di ruggine dopo la pioggia o durante la notte. Le prime frenate spesso la rimuovono e il rumore scompare. Se svanisce rapidamente e l'efficacia frenante è normale, può trattarsi di un fenomeno comune." },
    { type: "subheading", text: "Polvere dei freni o piccoli detriti" },
    { type: "paragraph", text: "Polvere accumulata oppure un granello intrappolato fra disco e pastiglia può generare un fischio. A volte il problema passa da solo, altre volte serve una pulizia e una verifica dell'impianto." },
    { type: "subheading", text: "Pastiglie o dischi vetrificati" },
    { type: "paragraph", text: "Il surriscaldamento, per esempio durante una lunga discesa affrontata frenando continuamente, può indurire e rendere liscia la superficie d'attrito. I componenti vetrificati possono fischiare e **ridurre l'efficienza dei freni**. È il meccanico a stabilire se sia possibile intervenire sulle superfici o sia necessaria la sostituzione." },
    { type: "subheading", text: "Pastiglie consumate fino alla base metallica" },
    { type: "paragraph", text: "Quando il materiale d'attrito si esaurisce, il supporto metallico della pastiglia può strisciare direttamente sul disco. Di solito provoca un **forte rumore di raschiamento**, ben più urgente di un semplice fischio: occorre fermarsi e far verificare l'impianto." },
    { type: "subheading", text: "Mollette, lamierini o altri fissaggi allentati" },
    { type: "paragraph", text: "Clip, spessori antirumore e componenti della pinza possono allentarsi, seccarsi o corrodersi. Possono provocare rumori anche con pastiglie ancora abbastanza spesse e vanno controllati durante la manutenzione dei freni." },
    { type: "subheading", text: "Assestamento delle pastiglie nuove" },
    { type: "paragraph", text: "Dopo una sostituzione, un leggero fischio può presentarsi durante il rodaggio iniziale, talvolta per le prime centinaia di chilometri. Se è forte, peggiora o continua, il montaggio e la compatibilità dei componenti devono essere ricontrollati." },
    { type: "heading", text: "Cosa può suggerire lo storico di manutenzione" },
    { type: "paragraph", text: "Prima di andare in officina, verifica:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Data e chilometraggio dell'ultimo cambio delle pastiglie.",
        "Ultima sostituzione o misurazione dei dischi.",
        "Interventi recenti sul liquido dei freni.",
        "Segnalazioni precedenti di rumori, vibrazioni o deviazioni durante la frenata.",
        "Chilometri percorsi dall'ultima ispezione.",
      ],
    },
    { type: "heading", text: "Come registrare gli interventi sui freni" },
    { type: "paragraph", text: "CarCare Diary permette di conservare cambi delle pastiglie, sostituzioni dei dischi, interventi sul liquido e note sui sintomi. Registra data, chilometraggio, asse interessato, ricambi montati ed eventuali anomalie riscontrate. Queste informazioni possono aiutare il meccanico a ricostruire il problema e te a programmare i controlli successivi. L'app non diagnostica i freni: serve solo a tenere lo storico delle riparazioni." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "Quando cambiare i dischi dei freni", href: "/it/blog/quando-cambiare-dischi-freno" },
        { label: "Quando cambiare il liquido dei freni", href: "/it/blog/quando-cambiare-liquido-freni" },
        { label: "App per la manutenzione dell'auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "perche-freni-auto-fischiano",
  cta: {
    kind: "symptom",
    headline: "Conserva lo storico delle riparazioni dei freni",
    endHeadline: "Tutti i controlli dei freni in un unico registro",
    image: "log",
    subtitle: "Pastiglie, dischi, liquido e sintomi sempre consultabili.",
    endSubtitle: "Registra ogni lavoro sui freni con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Freni che fischiano: cause e segnali di pericolo | CarCare Diary",
    description: "Scopri perché i freni dell'auto fischiano, quando il rumore indica usura o pericolo e come registrare pastiglie, dischi e riparazioni.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-are-my-brakes-squeaking" },
      { hreflang: "fr", path: "/fr/blog/pourquoi-freins-voiture-grincent" },
      { hreflang: "de", path: "/de/blog/bremsen-quietschen-ursachen" },
      { hreflang: "es", path: "/es/blog/por-que-chirrian-frenos-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-are-my-brakes-squeaking" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyAreMyBrakesSqueakingIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
