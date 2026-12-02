import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/ogni-quanti-chilometri-invertire-pneumatici";

const faqs = [
  {
    question: "Ogni quanti chilometri vanno invertiti gli pneumatici?",
    answer: "Per molti modelli il riferimento è **8.000-12.000 km** (5.000-7.500 miglia), talvolta in concomitanza con il cambio dell'olio. Non è una regola universale: consulta il libretto e le indicazioni del produttore degli pneumatici. Nelle auto a trazione integrale mantenere un'usura simile fra le gomme può essere particolarmente importante.",
  },
  {
    question: "Perché è utile invertire gli pneumatici?",
    answer: "Le diverse posizioni sull'auto generano consumi differenti. Sulle trazioni anteriori tendono a consumarsi di più le gomme davanti, sulle posteriori possono soffrire maggiormente quelle dietro. L'**inversione degli pneumatici** distribuisce queste sollecitazioni, aiuta a sfruttare tutto il treno e contribuisce a una guida più uniforme.",
  },
  {
    question: "Qual è lo schema corretto per invertire le gomme?",
    answer: "Dipende dalla trazione e dalla costruzione dello pneumatico. Alcuni schemi prevedono l'incrocio delle ruote anteriori o posteriori; altri utilizzano lo schema a X. Le gomme **direzionali** normalmente si spostano solo fra anteriore e posteriore sullo stesso lato. Con pneumatici di **misure diverse sui due assi** l'inversione può non essere possibile. Segui sempre le istruzioni del costruttore.",
  },
  {
    question: "Si può capire guidando quando serve l'inversione?",
    answer: "A volte si notano vibrazioni, rumori, differenze visibili del battistrada o una tendenza a tirare da una parte. Tuttavia possono essere sintomi di equilibratura, geometria o sospensioni e non sostituiscono una diagnosi. Molte gomme richiedono l'inversione prima di mostrare segnali evidenti: meglio rispettare la scadenza consigliata.",
  },
  {
    question: "Serve un'officina per invertire gli pneumatici?",
    answer: "Un gommista, un'officina o una concessionaria possono eseguire l'intervento; talvolta è incluso nel tagliando. È possibile farlo anche in autonomia, ma solo con attrezzatura di sollevamento e sostegno adeguata, schema corretto e rispetto delle coppie di serraggio previste. Non lavorare mai sotto un'auto sostenuta soltanto dal cric.",
  },
  {
    question: "Come posso ricordare quando ho invertito gli pneumatici?",
    answer: "Registra ogni intervento con data e chilometri. In CarCare Diary puoi conservare lo storico delle inversioni e aggiungere un promemoria chilometrico per sapere quando è il momento di ripeterle.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Inversione degli pneumatici",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando bisogna invertire gli pneumatici dell'auto?",
    lede: "L'**inversione degli pneumatici** consiste nello scambiarne le posizioni per distribuire meglio l'usura. Su molte auto a trazione anteriore le gomme davanti si consumano prima perché devono sterzare, trasmettere la coppia e sopportare gran parte della frenata. Alternando le posizioni, i quattro pneumatici possono consumarsi in modo più uniforme. Molti costruttori indicano un intervallo orientativo di **8.000-12.000 km** (5.000-7.500 miglia), ma frequenza e schema corretti dipendono dall'auto e dalle gomme montate.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Per molte auto l'inversione è consigliata ogni **8.000-12.000 km**, talvolta in occasione del tagliando o del cambio dell'olio. Si tratta di un riferimento indicativo, non di una regola universale. Sulle auto a trazione integrale può essere particolarmente importante per mantenere simile la profondità del battistrada fra le ruote. **Controlla sempre il libretto d'uso:** pneumatici direzionali, misure diverse sui due assi e altre configurazioni possono limitare o impedire certi schemi di inversione.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "Perché l'inversione degli pneumatici è importante" },
    { type: "paragraph", text: "Ogni posizione sottopone lo pneumatico a carichi differenti: distribuzione del peso, trazione, sterzata e frenata non agiscono allo stesso modo sulle quattro ruote. Se le gomme rimangono sempre al loro posto, alcune possono consumarsi molto più rapidamente. Cambiarle di posizione secondo le indicazioni del costruttore aiuta a sfruttare meglio l'intero treno e a conservare un comportamento dell'auto più uniforme." },
    { type: "paragraph", text: "Un'elevata differenza di profondità del battistrada può incidere sulla tenuta, in particolare sul bagnato. In alcuni sistemi a trazione integrale, differenze marcate di circonferenza di rotolamento possono anche sollecitare inutilmente la trasmissione." },
    { type: "heading", text: "Come cambia l'usura in base alla trazione" },
    {
      type: "table",
      headers: ["Tipo di trazione", "Usura più frequente", "Perché"],
      rows: [
        ["**Anteriore (FWD)**", "Pneumatici anteriori più consumati", "Le ruote anteriori sterzano, trasmettono la potenza del motore e sostengono gran parte dello sforzo in frenata."],
        ["**Posteriore (RWD)**", "Possibile maggiore usura al posteriore", "Le ruote posteriori trasferiscono la coppia all'asfalto; accelerazioni intense possono aumentarne l'usura."],
        ["**Integrale (AWD/4WD)**", "Usura variabile sulle quattro ruote", "La coppia raggiunge più assi e le differenze di battistrada possono essere particolarmente rilevanti per alcuni sistemi integrali."],
      ],
    },
    { type: "heading", text: "Segnali che possono richiedere un'inversione anticipata" },
    { type: "paragraph", text: "È preferibile rispettare una scadenza regolare invece di attendere un sintomo. Questi indizi, però, meritano un controllo:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Battistrada visibilmente diverso tra le gomme:** controlla profondità, pressione e assetto prima di limitarti a scambiarle.",
        "**Vibrazioni a velocità autostradale:** possono dipendere da consumo irregolare, ma anche da equilibratura o danni.",
        "**Auto che tira da un lato:** la causa può essere l'usura o una geometria delle ruote non corretta; è necessaria una verifica.",
        "**Ronzio che varia con la velocità:** talvolta segnala un consumo a scalini o disomogeneo.",
        "**Usura a dente di sega, a chiazze o a coppe:** potrebbe indicare intervalli troppo lunghi, ammortizzatori usurati o problemi di convergenza. Individua la causa, non limitarti all'inversione.",
      ],
    },
    { type: "heading", text: "Cosa succede se non inverti gli pneumatici" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Le gomme più sollecitate possono esaurirsi molto prima delle altre, rendendo necessaria la sostituzione di una coppia anziché di tutto il treno.",
        "La durata complessiva del treno potrebbe ridursi.",
        "Aumentando le differenze di consumo, la risposta dell'auto può diventare meno prevedibile.",
        "Su alcuni veicoli AWD le differenze marcate di battistrada possono sollecitare la trasmissione.",
        "Gli pneumatici più consumati offrono meno margine di aderenza con la pioggia.",
      ],
    },
    { type: "heading", text: "Controlla la pressione a ogni inversione" },
    { type: "paragraph", text: "Il cambio di posizione è un buon momento per misurare e correggere la pressione. Una pressione troppo bassa può consumare maggiormente le spalle; una troppo alta può accentuare il consumo al centro." },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Misura **a pneumatici freddi**, prima di partire o dopo un brevissimo percorso.",
        "Usa la pressione indicata sull'etichetta del veicolo o nel libretto, **non** il valore massimo stampato sul fianco della gomma.",
        "Controlla anche la ruota di scorta, se presente.",
      ],
    },
    { type: "heading", text: "Come registrare ogni inversione" },
    { type: "paragraph", text: "Annotare data e chilometraggio rende più semplice capire quando ripetere l'intervento. In CarCare Diary puoi salvare l'inversione nello storico della manutenzione degli pneumatici e impostare un promemoria basato sui chilometri per il controllo successivo." },
    {
      type: "list",
      variant: "check",
      items: [
        "Data dell'inversione.",
        "Chilometri indicati dal contachilometri.",
        "Schema di spostamento, se noto.",
        "Profondità del battistrada, pressione e differenze osservate.",
      ],
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "App per la manutenzione dell'auto", href: "/it/app-manutenzione-auto" },
        { label: "Promemoria di manutenzione", href: "/it/promemoria-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "ogni-quanti-chilometri-invertire-pneumatici",
  cta: {
    kind: "interval",
    headline: "Registra ogni inversione con il chilometraggio",
    endHeadline: "Tutto lo storico degli pneumatici in un solo posto",
    image: "log",
    subtitle: "Conserva date, chilometri e controlli del battistrada.",
    endSubtitle: "Registra ogni inversione e consulta lo storico in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Inversione pneumatici: ogni quanti km e perché | CarCare Diary",
    description: "Scopri ogni quanti chilometri invertire gli pneumatici, come cambia l'usura in base alla trazione e quali segnali richiedono un controllo.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-rotate-tires" },
      { hreflang: "fr", path: "/fr/blog/quand-permuter-pneus-voiture" },
      { hreflang: "de", path: "/de/blog/wann-reifen-position-wechseln" },
      { hreflang: "es", path: "/es/blog/cada-cuanto-rotar-neumaticos" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-rotate-tires" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToRotateTiresIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
