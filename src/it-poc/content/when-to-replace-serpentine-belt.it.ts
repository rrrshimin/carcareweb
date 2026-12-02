import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-cinghia-servizi-auto";

const faqs = [
  {
    question: "Quanto dura una cinghia servizi?",
    answer: "Spesso diversi anni, ma durata e programma di controllo dipendono dal motore, dal materiale della cinghia e dalle condizioni di esercizio. Calore, contaminazione da olio, componenti disallineati e tenditori difettosi possono accorciarne la vita. Il manuale dell'auto e l'ispezione fisica sono più affidabili di un numero di chilometri scelto arbitrariamente.",
  },
  {
    question: "Quali componenti vengono azionati dalla cinghia servizi?",
    answer: "A seconda del modello, può azionare alternatore, compressore del climatizzatore, pompa del servosterzo idraulico e, su alcuni motori, pompa dell'acqua. Non tutti questi componenti sono presenti o collegati alla cinghia su tutte le auto. La cinghia servizi non è la cinghia di distribuzione.",
  },
  {
    question: "Quali segnali indicano che va cambiata?",
    answer: "Rumori acuti, screpolature, superficie lucida, nervature mancanti, bordi sfrangiati, spia di ricarica o accessori che smettono di funzionare. Alcuni sintomi derivano da pulegge o tenditore, non necessariamente dalla cinghia stessa; conviene ispezionare l'intero sistema.",
  },
  {
    question: "La cinghia servizi può rompersi senza preavviso?",
    answer: "Sì. Sebbene i segni di usura siano spesso visibili, una cinghia può cedere improvvisamente, soprattutto se una puleggia si blocca o il tenditore si guasta. Se la rottura provoca surriscaldamento o perdita di assistenza allo sterzo, fermati appena è sicuro farlo.",
  },
  {
    question: "È necessario cambiare anche il tenditore?",
    answer: "Non sempre, ma durante il cambio della cinghia il meccanico dovrebbe controllare tenditore e pulegge. Un cuscinetto rumoroso, un tenditore debole o un disallineamento possono rovinare rapidamente la cinghia nuova. Se sono difettosi, sostituirli nello stesso intervento evita un secondo lavoro.",
  },
  {
    question: "Come registro il cambio della cinghia servizi?",
    answer: "Registra data, chilometri, marca o specifica del ricambio e parti sostituite insieme. CarCare Diary permette di conservare queste informazioni nello storico e creare un promemoria per il prossimo controllo previsto dal costruttore.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare la cinghia servizi",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare la cinghia servizi?",
    lede: "La **cinghia servizi**, detta anche cinghia ausiliaria o *serpentine belt*, può azionare alternatore, compressore del climatizzatore, pompa del servosterzo idraulico e, su alcuni motori, pompa dell'acqua. Con il tempo può indurirsi, consumarsi o iniziare a slittare. Non va confusa con la **cinghia di distribuzione**: le due hanno funzioni e conseguenze di rottura differenti.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Molte cinghie servizi durano diversi anni, ma **lo stato reale conta più di una percorrenza generica**. Controllala e sostituiscila se compaiono screpolature, superficie lucida e indurita, bordi sfrangiati, nervature mancanti o segni di slittamento, oppure quando lo prevede il programma del costruttore. Fai verificare anche tenditore e pulegge, che possono causare usura prematura.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se dopo un guasto della cinghia compare la **spia di surriscaldamento**, fermati appena possibile in sicurezza e **spegni il motore**. Su alcuni veicoli la rottura arresta anche la pompa dell'acqua. Se il volante diventa improvvisamente molto duro o l'alternatore smette di caricare, **arrestati in sicurezza** e richiedi assistenza.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Quali componenti aziona la cinghia servizi?" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Alternatore",
          items: [
            "L'alternatore ricarica la batteria e alimenta i dispositivi elettrici durante la marcia. Se la cinghia si rompe, l'alternatore può smettere di funzionare e la batteria iniziare a scaricarsi. La spia batteria sul cruscotto può essere un indizio.",
          ],
          variant: "bullet",
        },
        {
          title: "Compressore del climatizzatore",
          items: [
            "Su molti veicoli tradizionali la cinghia aziona il compressore dell'aria condizionata. Se slitta o si rompe, il climatizzatore può smettere di raffreddare, talvolta prima che emergano altri sintomi.",
          ],
          variant: "bullet",
        },
        {
          title: "Pompa del servosterzo idraulico",
          items: [
            "Nei sistemi idraulici azionati a cinghia, una rottura può rendere lo sterzo improvvisamente più pesante. Le auto con **servosterzo elettrico** non utilizzano la stessa pompa idraulica collegata alla cinghia.",
          ],
          variant: "bullet",
        },
        {
          title: "Pompa dell'acqua su alcuni motori",
          items: [
            "Non tutte le auto utilizzano la cinghia servizi per far circolare il refrigerante: su alcuni motori la pompa è azionata dalla distribuzione o da sistemi diversi. **Se invece dipende dalla cinghia servizi, una rottura può causare rapidamente il surriscaldamento del motore.**",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Sintomi di una cinghia servizi usurata" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Fischio o stridio acuto",
          items: [
            "Soprattutto all'avviamento a freddo o quando entra in funzione il climatizzatore; può dipendere da slittamento o tenditore difettoso.",
          ],
          variant: "bullet",
        },
        {
          title: "Screpolature sulle nervature",
          items: [
            "Il materiale sta invecchiando e merita una verifica, senza aspettare una soglia chilometrica.",
          ],
          variant: "bullet",
        },
        {
          title: "Superficie lucida e indurita",
          items: [
            "La gomma può perdere aderenza. Alcune cinghie moderne in EPDM si consumano anche senza crepe evidenti.",
          ],
          variant: "bullet",
        },
        {
          title: "Bordi sfrangiati o nervature danneggiate",
          items: [
            "Possono segnalare anche disallineamento di una puleggia o percorso scorretto.",
          ],
          variant: "bullet",
        },
        {
          title: "Spia batteria o ricarica insufficiente",
          items: [
            "Una cinghia che slitta può impedire all'alternatore di lavorare correttamente.",
          ],
          variant: "bullet",
        },
        {
          title: "Temperatura del motore in aumento",
          items: [
            "Potenziale segnale serio sui motori in cui questa cinghia aziona la pompa dell'acqua.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa succede se rimandi la sostituzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Una rottura completa può interrompere la ricarica elettrica e il funzionamento dell'aria condizionata.",
        "Su alcuni veicoli puoi perdere l'assistenza idraulica allo sterzo.",
        "Se la pompa dell'acqua è collegata alla cinghia, il motore può surriscaldarsi in pochi minuti, con possibili danni costosi.",
        "Frammenti di cinghia rotta possono danneggiare altre parti del vano motore.",
        "La rottura può avvenire improvvisamente e lasciarti fermo sulla strada.",
      ],
    },
    {
      type: "paragraph",
      text: "Non cercare di raggiungere l'officina continuando a guidare se il motore è surriscaldato: fermati in sicurezza e richiedi assistenza.",
    },
    { type: "heading", text: "Come registrare il cambio della cinghia" },
    {
      type: "paragraph",
      text: "In CarCare Diary puoi salvare data e chilometraggio dell'intervento e impostare un promemoria per la successiva verifica, secondo il piano del costruttore. Annota:",
    },
    {
      type: "list",
      variant: "check",
      items: [
        "Data e chilometraggio della sostituzione.",
        "Marca, riferimento o specifica della cinghia.",
        "Eventuale sostituzione di tenditore e pulegge folli.",
        "Condizioni della vecchia cinghia: crepe, vetrificazione, bordi consumati.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare la cinghia di distribuzione", href: "/it/blog/quando-cambiare-cinghia-distribuzione" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Quando cambiare la batteria dell'auto", href: "/it/blog/quando-cambiare-batteria-auto" },
        { label: "Promemoria manutenzione auto", href: "/it/promemoria-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-cinghia-servizi-auto",
  cta: {
    kind: "replacement",
    headline: "Registra il cambio della cinghia servizi",
    endHeadline: "Non perdere il prossimo controllo della cinghia",
    image: "log",
    subtitle: "Conserva chilometri, ricambi e controlli dei tenditori.",
    endSubtitle: "Registra ogni cambio della cinghia con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare la cinghia servizi: sintomi | CarCare Diary",
    description: "Scopri a cosa serve la cinghia servizi, come riconoscerne l'usura e quando sostituirla insieme a tenditore e pulegge.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-serpentine-belt" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-courroie-accessoires" },
      { hreflang: "de", path: "/de/blog/wann-keilrippenriemen-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-correa-accesorios-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-serpentine-belt" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceSerpentineBeltIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
