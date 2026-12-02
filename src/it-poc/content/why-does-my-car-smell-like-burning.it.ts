import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/odore-bruciato-auto-cause";

const faqs = [
  {
    question: "È normale sentire odore di bruciato dopo una frenata intensa?",
    answer: "Un odore breve dopo frenate prolungate, per esempio lungo una discesa, può dipendere dal calore di pastiglie e dischi e dovrebbe sparire durante il raffreddamento. Se si presenta con frenate normali, oppure insieme a rumori, auto che tira o riduzione dell'efficacia, serve un controllo.",
  },
  {
    question: "Una pinza dei freni bloccata può provocare odore di bruciato?",
    answer: "Sì. Una pinza grippata può tenere la pastiglia a contatto con il disco anche quando non freni, producendo calore continuo. La ruota può diventare molto calda dopo un tragitto. È un difetto dei freni da affrontare rapidamente perché aumenta l'usura e può compromettere la frenata.",
  },
  {
    question: "Una perdita di olio può provocare un incendio?",
    answer: "Può succedere se l'olio raggiunge superfici abbastanza calde da incendiarlo, come alcune zone dello scarico. Una piccola trasudazione non provoca normalmente un incendio, ma una perdita importante vicino a elementi roventi costituisce un rischio reale. Non rimandare la riparazione limitandoti a controllare il livello.",
  },
  {
    question: "Che odore fa una cinghia servizi che slitta?",
    answer: "Spesso produce un odore acre, simile a gomma bruciata, più evidente vicino al cofano o poco dopo aver spento il motore. Fai controllare la cinghia per crepe, bordi sfilacciati o superficie molto lucida e cerca la causa dello slittamento.",
  },
  {
    question: "È normale che un'auto nuova abbia odore di bruciato?",
    answer: "Durante i primi cicli di riscaldamento, alcune auto nuove o appena riparate possono emanare odori dovuti a residui di lavorazione, oli e rivestimenti protettivi su parti calde. Di solito diminuiscono dopo pochi viaggi. Se aumentano o persistono per più giorni, bisogna escludere perdite e montaggi errati di cavi o manicotti.",
  },
  {
    question: "Come registro gli episodi di odore di bruciato?",
    answer: "Salva data, chilometri, tipo di odore, condizioni in cui compare e ciò che l'officina ha trovato o riparato. In CarCare Diary puoi associare questi appunti agli interventi per conservare lo storico dei sintomi e dei lavori eseguiti. L'app non diagnostica i guasti.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Odore di bruciato in auto",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché sento odore di bruciato in auto?",
    lede: "L'odore di bruciato può derivare da qualcosa di relativamente semplice, come un pezzo di plastica attaccato allo scarico, oppure da un problema urgente: **un guasto elettrico, olio su componenti molto caldi o freni surriscaldati**. Il tipo di odore, simile a olio, gomma, plastica o materiale metallico surriscaldato, e il momento in cui compare aiutano a restringere le possibili cause. Non ignorare odori intensi, fumo visibile o spie di avaria.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Fra le cause più frequenti ci sono **olio che gocciola sullo scarico, cinghia servizi che slitta, pastiglie consumate, pinza dei freni bloccata, frizione che slitta, problemi elettrici e detriti vicini allo scarico**. Se l'odore è forte o persistente, compare fumo oppure si accende una spia, fermati in sicurezza e richiedi assistenza.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Questa guida illustra possibili cause, **non una diagnosi**. Se l'odore è **intenso**, vedi **fumo** o si accende una **spia**, **fermati in un luogo sicuro, spegni il motore e chiedi assistenza**. Se sospetti un incendio, allontanati dal veicolo e chiama i soccorsi. **Non toccare** componenti caldi o sotto tensione e non tentare riparazioni sul posto. CarCare Diary registra i sintomi, non diagnostica i guasti.",
    },
    { type: "heading", text: "Quando è necessario smettere di guidare" },
    { type: "paragraph", text: "Fermati appena puoi farlo in sicurezza se noti:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Fumo visibile** dal vano motore, dai freni o da una ruota.",
        "Odore forte e persistente di plastica o materiale elettrico bruciato.",
        "Odore accompagnato da una spia di guasto.",
        "Frenata debole, auto che tira durante la frenata o odore molto forte anche nella guida normale.",
        "Avviso di temperatura motore elevata: anche il surriscaldamento può produrre odori anomali.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Tipi di odore di bruciato e possibili cause" },
    { type: "subheading", text: "Odore di olio bruciato" },
    { type: "paragraph", text: "Possibili cause:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Perdita di olio che raggiunge il collettore di scarico o altre parti roventi.",
        "Guarnizione del coperchio punterie che lascia colare olio sul collettore.",
        "Perdita dalla coppa con gocce che finiscono sui componenti caldi inferiori.",
      ],
    },
    { type: "paragraph", text: "L'odore può essere più evidente dopo aver parcheggiato o a bassa velocità e talvolta accompagnarsi a fumo nel vano motore. Controlla il livello e cerca tracce visibili di perdite **senza toccare superfici calde**." },
    {
      type: "links",
      intro: "Correlato:",
      links: [{ label: "Perché l'auto perde olio", href: "/it/blog/perche-auto-perde-olio" }],
    },
    { type: "subheading", text: "Odore di gomma bruciata" },
    { type: "paragraph", text: "Possibili cause:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Cinghia servizi consumata o che slitta.",
        "Tubo di gomma o isolamento a contatto con un elemento molto caldo.",
        "Pneumatici che slittano durante accelerazioni o frenate intense.",
        "Pastiglie o pinze che strisciano sui dischi anche senza frenare.",
      ],
    },
    { type: "paragraph", text: "Se proviene dal motore, cinghie e manicotti meritano un'ispezione. Se arriva da una ruota o dai freni durante la marcia normale, e non solo dopo una frenata impegnativa, fai controllare il veicolo al più presto." },
    { type: "subheading", text: "Odore di plastica bruciata o di guasto elettrico" },
    { type: "paragraph", text: "Possibili cause:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Sacchetto, involucro o altro oggetto attaccato allo scarico.",
        "Cortocircuito o cablaggio sovraccarico.",
        "Fusibile o componente elettrico surriscaldato.",
        "Guaina dei cavi che si scioglie per calore o guasto.",
      ],
    },
    { type: "paragraph", text: "Un odore persistente di plastica o elettricità bruciata è un segnale urgente: i guasti elettrici possono provocare incendi. Non manipolare fusibili o cablaggi surriscaldati; fai ispezionare l'auto da un professionista." },
    { type: "subheading", text: "Odore di freni o frizione surriscaldati" },
    { type: "paragraph", text: "Possibili cause:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Frenate prolungate durante una discesa, con odore che scompare dopo il raffreddamento.",
        "Pinza del freno grippata o freno di stazionamento parzialmente inserito.",
        "Pastiglie consumate fino al supporto metallico.",
        "Frizione che slitta in un'auto con cambio manuale.",
      ],
    },
    { type: "paragraph", text: "I freni possono emanare odore dopo una discesa impegnativa, ma il fenomeno dovrebbe cessare quando si raffreddano. Se accade in condizioni normali o con rumori, auto che tira o frenata meno efficace, chiedi una verifica." },
    { type: "heading", text: "Cosa controllare per prima cosa, solo se è sicuro" },
    { type: "paragraph", text: "Non aprire né maneggiare componenti caldi o elettrici se sospetti un incendio." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Cerca tracce visibili di olio sul motore o vicino allo scarico senza toccare parti calde.",
        "Osserva visivamente la cinghia servizi per crepe, fili sfilacciati o superficie lucida, solo a motore spento e in condizioni sicure.",
        "Nota se l'odore segue una frenata intensa o appare durante la marcia normale.",
        "Verifica se ci sono detriti o plastica visibili vicino allo scarico, senza cercare di rimuoverli a caldo.",
        "Annota le spie accese sul cruscotto.",
      ],
    },
    { type: "paragraph", text: "Se sospetti incendio o guasto elettrico, non aprire o maneggiare componenti caldi e non tentare riparazioni sul posto." },
    { type: "heading", text: "Cosa può rivelare lo storico di manutenzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Perdite di olio già note e se sono state riparate.",
        "Ultimo controllo o sostituzione della cinghia servizi.",
        "Stato dei freni all'ultima revisione: pastiglie, dischi e pinze.",
        "Guasti elettrici precedenti o fusibili sostituiti.",
      ],
    },
    { type: "heading", text: "Come registrare odori e riparazioni" },
    { type: "paragraph", text: "Annota il tipo di odore, quando si è manifestato, data, chilometri e risultato dell'ispezione in officina. In CarCare Diary puoi salvare i sintomi nelle note dell'intervento e tenere traccia delle riparazioni successive, così da riconoscere eventuali episodi ricorrenti. L'app non diagnostica i guasti: serve solo a conservare lo storico." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Perché l'auto perde olio", href: "/it/blog/perche-auto-perde-olio" },
        { label: "Perché i freni fischiano", href: "/it/blog/perche-freni-auto-fischiano" },
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "Quando cambiare i dischi dei freni", href: "/it/blog/quando-cambiare-dischi-freno" },
        { label: "Quando cambiare la cinghia servizi", href: "/it/blog/quando-cambiare-cinghia-servizi-auto" },
        { label: "Perché il motore si surriscalda", href: "/it/blog/perche-motore-auto-si-surriscalda" },
        { label: "App per la manutenzione dell'auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "odore-bruciato-auto-cause",
  cta: {
    kind: "symptom",
    headline: "Registra i sintomi e le riparazioni dell'auto",
    endHeadline: "Uno storico chiaro delle anomalie risolte",
    image: "log",
    subtitle: "Conserva le osservazioni sui problemi e i lavori effettuati.",
    endSubtitle: "Registra sintomi e riparazioni con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Odore di bruciato in auto: cause e pericoli | CarCare Diary",
    description: "Scopri le possibili cause dell'odore di bruciato in auto: olio, gomma, plastica, freni, guasti elettrici e situazioni in cui fermarsi.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-does-my-car-smell-like-burning" },
      { hreflang: "fr", path: "/fr/blog/odeur-brule-voiture-causes" },
      { hreflang: "de", path: "/de/blog/brandgeruch-im-auto-ursachen" },
      { hreflang: "es", path: "/es/blog/olor-quemado-coche-causas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-does-my-car-smell-like-burning" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyDoesMyCarSmellLikeBurningIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
