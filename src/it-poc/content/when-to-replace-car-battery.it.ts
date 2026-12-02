import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-batteria-auto";

const faqs = [
  {
    question: "Quanto dura la batteria di un'auto?",
    answer:
      "Molte batterie durano **circa 3-5 anni** in condizioni normali, ma la durata varia. Il clima caldo accelera il deterioramento chimico, mentre il freddo riduce la potenza disponibile per avviare il motore. Molti tragitti brevi che non permettono una ricarica completa e carichi elettrici elevati possono accorciare ulteriormente la vita della batteria.",
  },
  {
    question: "Quali sono i segnali di una batteria auto che sta cedendo?",
    answer:
      "Avviamento lento, fari o luci interne deboli, clic senza avviamento, spia batteria accesa, corrosione sui morsetti e necessità frequente di usare i cavi sono possibili indizi. Tuttavia, gli stessi sintomi possono dipendere da alternatore, motorino d'avviamento o cablaggi: è meglio testare batteria e ricarica prima di concludere che la batteria sia da sostituire.",
  },
  {
    question: "Come posso testare la batteria dell'auto?",
    answer:
      "Un elettrauto o un'officina può eseguire un **test sotto carico** o di conduttanza e controllare anche il sistema di ricarica. Con un multimetro puoi fare una prima verifica della tensione a riposo: una batteria da 12 V sana e completamente carica è spesso intorno a **12,6 V**, mentre una molto scarica può segnare **12,0 V o meno**. La sola tensione a riposo non è però affidabile quanto un test completo.",
  },
  {
    question: "Conviene cambiare la batteria prima dell'inverno o dell'estate?",
    answer:
      "Far testare una batteria con più di tre anni prima di una stagione impegnativa è una precauzione sensata. Il freddo riduce la potenza di avviamento, quindi una batteria al limite in autunno può non far partire l'auto d'inverno. Il caldo estivo, però, è spesso ciò che l'ha deteriorata nei mesi precedenti.",
  },
  {
    question: "Perché compare corrosione sui morsetti della batteria?",
    answer:
      "Depositi biancastri o azzurrognoli possono derivare dai processi chimici della batteria. Piccole quantità non significano necessariamente che sia da cambiare. Una corrosione molto estesa, persistente o che torna subito dopo la pulizia può suggerire sovraccarica o sfiato e richiede il controllo dell'impianto di ricarica.",
  },
  {
    question: "Come registro la sostituzione della batteria?",
    answer:
      "Salva la data del cambio, la marca e le caratteristiche della batteria e, se disponibile, il codice con la data di produzione. Con CarCare Diary puoi conservare queste informazioni insieme al chilometraggio e alle note, per sapere da quanto tempo è installata la batteria attuale.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare la batteria dell'auto",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare la batteria dell'auto?",
    lede: "Molte batterie delle auto durano circa **3-5 anni**, ma caldo, tragitti brevi e consumi elettrici possono ridurne la durata. Il freddo è spesso il momento in cui una batteria debole non riesce più ad avviare il motore; il caldo, invece, accelera il suo deterioramento nel tempo. Conoscere l'età della batteria e riconoscere i primi segnali permette di programmarne la sostituzione prima di restare bloccati.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Una durata indicativa è **3-5 anni**, con forti variazioni secondo clima, uso dell'auto e impianto elettrico. Se la batteria ha più di tre anni e mostra sintomi, il primo passo sensato è **farla testare**, insieme al sistema di ricarica, anziché sostituirla a prescindere.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Attenzione",
      body: "Una spia della batteria accesa durante la marcia può indicare anche un guasto all'**alternatore** o al **sistema di ricarica**. Se si aggiungono anomalie elettriche, fermati in sicurezza e fai controllare il veicolo. Non lavorare su morsetti o cavi senza conoscere le procedure di sicurezza della tua auto.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Quanto dura normalmente una batteria auto?" },
    { type: "paragraph", text: "La durata dipende da più fattori, non soltanto dall'età." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Clima",
          items: [
            "Il **caldo** accelera le reazioni chimiche e l'evaporazione del fluido all'interno di alcune batterie, favorendo il deterioramento. Il **freddo** non le degrada altrettanto rapidamente, ma riduce la potenza disponibile per l'avviamento: una batteria già indebolita potrebbe non far partire il motore nelle mattine più fredde.",
          ],
          variant: "bullet",
        },
        {
          title: "Abitudini di guida",
          items: [
            "Molti tragitti brevi non danno all'alternatore il tempo necessario per reintegrare tutta l'energia consumata all'avviamento. Se la batteria rimane spesso parzialmente scarica, invecchia più rapidamente. I percorsi più lunghi generalmente favoriscono una ricarica migliore.",
          ],
          variant: "bullet",
        },
        {
          title: "Carichi elettrici",
          items: [
            "Sedili riscaldati, impianti audio aggiunti, numerosi dispositivi USB e accessori possono aumentare il carico sull'impianto elettrico. Lasciare accessori accesi a motore spento può scaricare la batteria.",
          ],
          variant: "bullet",
        },
        {
          title: "Qualità e tecnologia della batteria",
          items: [
            "Le batterie **AGM** (con elettrolita assorbito in fibra di vetro) e alcuni modelli di qualità elevata possono resistere meglio a determinate condizioni rispetto alle batterie tradizionali. La scelta corretta è quella compatibile con le esigenze elettriche e con la specifica prevista dal costruttore, soprattutto sui veicoli con Start&Stop.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Segnali che la batteria potrebbe essere da sostituire" },
    {
      type: "paragraph",
      text: "I sintomi possono dipendere anche da alternatore, motorino d'avviamento o cablaggio: un test è più affidabile di una supposizione.",
    },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Motore che gira lentamente all'avviamento",
          items: [
            "Il motorino sembra far ruotare il motore più lentamente del solito oppure occorrono più tentativi. È uno dei segnali più comuni di capacità ridotta.",
          ],
          variant: "bullet",
        },
        {
          title: "Fari o luci interne meno luminosi",
          items: [
            "Luci insolitamente deboli, soprattutto con motore spento, possono suggerire che la batteria non mantenga una carica sufficiente.",
          ],
          variant: "bullet",
        },
        {
          title: "Ticchettio quando provi ad avviare",
          items: [
            "Una serie di clic rapidi senza avviamento può indicare che non c'è energia sufficiente per azionare il motorino. **Un singolo clic forte** può invece dipendere dal motorino stesso.",
          ],
          variant: "bullet",
        },
        {
          title: "Spia della batteria sul cruscotto",
          items: [
            "Può indicare un problema del **sistema di ricarica** e non necessariamente della batteria. Potrebbe essere l'alternatore a non caricare correttamente. Non ignorarla.",
          ],
          variant: "bullet",
        },
        {
          title: "Corrosione sui morsetti",
          items: [
            "Depositi bianchi o bianco-azzurri in piccole quantità possono essere rimossi con la procedura corretta. Corrosione abbondante o che ricompare rapidamente può essere legata a sovraccarica o fuoriuscite di vapori.",
          ],
          variant: "bullet",
        },
        {
          title: "Necessità ripetuta di avviamento con cavi",
          items: [
            "Una singola scarica accidentale può capitare. Se invece servono spesso i cavi senza una causa evidente, la batteria potrebbe non riuscire più a trattenere la carica.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa rischi rimandando la sostituzione" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il veicolo può improvvisamente non avviarsi, anche lontano da casa.",
        "Scariche profonde ripetute e problemi di ricarica possono sollecitare l'impianto elettrico.",
        "Il guasto può arrivare senza molto preavviso, lasciandoti a piedi.",
        "Potrebbero essere necessari avviamento di emergenza, assistenza stradale o traino.",
      ],
    },
    {
      type: "paragraph",
      text: "Quando compare la spia di carica o compaiono anomalie elettriche ripetute, fai verificare batteria, alternatore e motorino d'avviamento prima di sostituire componenti senza diagnosi.",
    },
    { type: "heading", text: "Come registrare la sostituzione della batteria" },
    { type: "paragraph", text: "In **CarCare Diary** puoi registrare la sostituzione con data, chilometri e note. Sapere quando è stata montata la batteria attuale aiuta a valutarne l'età quando si avvicina ai tre-cinque anni. Annota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data della sostituzione.",
        "Marca, modello e specifiche della batteria, per esempio formato e **corrente di spunto a freddo (CCA)**, se disponibili.",
        "Chilometraggio del veicolo.",
        "Risultati dei test ed eventuali sintomi osservati prima del cambio.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
        { label: "Quando cambiare le spazzole tergicristallo", href: "/it/blog/quando-cambiare-spazzole-tergicristallo" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-batteria-auto",
  cta: {
    kind: "replacement",
    headline: "Registra quando hai cambiato la batteria",
    endHeadline: "Tutti gli interventi sulla batteria in un unico posto",
    image: "log",
    subtitle: "Conserva la data e ritrova facilmente lo storico delle sostituzioni.",
    endSubtitle: "Registra data, chilometri e dettagli della batteria per sapere da quanto è installata quella attuale.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare la batteria auto: segnali e durata | CarCare Diary",
    description:
      "Quanto dura la batteria dell'auto? Scopri i sintomi di una batteria debole, come controllarla e come annotare la sostituzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-car-battery" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-batterie-voiture" },
      { hreflang: "de", path: "/de/blog/wann-autobatterie-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-bateria-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-car-battery" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceCarBatteryIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};