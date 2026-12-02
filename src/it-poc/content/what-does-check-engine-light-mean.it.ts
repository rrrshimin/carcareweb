import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/spia-motore-accesa-cosa-significa";

const faqs = [
  {
    question: "Posso guidare con la spia motore accesa?",
    answer: "Se la spia è **fissa** e l'auto non mostra altri sintomi, può essere possibile guidare con prudenza fino a un'officina, ma il problema va controllato presto. Una spia **lampeggiante** è più urgente: spesso indica mancate accensioni che possono danneggiare il catalizzatore. Riduci la velocità, evita forti accelerazioni e fermati in sicurezza per richiedere una verifica tempestiva.",
  },
  {
    question: "Qual è la differenza tra spia motore fissa e lampeggiante?",
    answer: "Una luce fissa segnala un guasto registrato che potrebbe non essere immediatamente critico. Una luce lampeggiante indica generalmente un'anomalia attiva, spesso una mancata accensione. Proseguire con un motore che perde colpi può rovinare il catalizzatore, la cui sostituzione può essere costosa.",
  },
  {
    question: "Come faccio a sapere quale codice guasto ha acceso la spia?",
    answer: "Puoi usare un **lettore OBD-II**, far leggere il codice da un meccanico o ricorrere a un servizio di diagnosi disponibile presso un ricambista. Un codice indica quale sistema o sensore ha rilevato un'anomalia: per individuare la causa serve comunque una diagnosi accurata. CarCare Diary non è uno scanner OBD-II e non legge automaticamente i codici del veicolo.",
  },
  {
    question: "La spia motore può spegnersi da sola?",
    answer: "Sì, se la condizione che aveva generato l'errore si risolve, per esempio dopo aver stretto correttamente un tappo carburante allentato. Potrebbero servire diversi cicli di guida. Se però il problema persiste, la spia rimarrà accesa o tornerà. Cancellare il codice senza riparare il guasto non risolve nulla.",
  },
  {
    question: "La spia motore è uguale all'avviso di tagliando?",
    answer: "No. La spia motore segnala un'anomalia rilevata dal sistema di diagnosi. L'avviso di **tagliando** o manutenzione programmata, spesso accompagnato dal simbolo di una chiave inglese, ricorda invece una scadenza basata su tempo o chilometraggio.",
  },
  {
    question: "Come posso registrare le riparazioni dovute alla spia motore?",
    answer: "Dopo la diagnosi, salva il codice, il problema riscontrato, i componenti riparati o sostituiti, la data e i chilometri. CarCare Diary permette di aggiungere queste informazioni alle registrazioni di manutenzione per consultarle in futuro.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Spia motore accesa",
  hero: {
    category: "Problemi e guasti",
    readTime: "5 min di lettura",
    title: "Che cosa significa la spia motore accesa?",
    lede: "La spia avaria motore, spesso chiamata *Check Engine* o MIL, indica che il sistema di diagnosi dell'auto ha rilevato un'anomalia. Può dipendere da un problema relativamente semplice, come il tappo del serbatoio non chiuso correttamente, oppure da un guasto a un sensore o all'accensione. La distinzione più importante è tra **spia accesa in modo fisso** e **spia lampeggiante**.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Una spia motore **fissa**, in assenza di altri sintomi, richiede una diagnosi in tempi brevi. Una spia **lampeggiante** può indicare mancate accensioni attive e un rischio di danni al catalizzatore. In quel caso riduci il carico sul motore, evita accelerazioni brusche e fermati appena puoi farlo in sicurezza per richiedere assistenza. Un lettore **OBD-II** può mostrare il codice guasto, ma il codice da solo non identifica necessariamente il componente da sostituire.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se la spia lampeggia o il motore strattona, perde potenza, si surriscalda o presenta sintomi che rendono insicura la guida, fermati in un luogo sicuro e fai valutare il veicolo. Non continuare a guidare solo per provare a spegnere la spia. Questa guida descrive cause frequenti, ma non sostituisce una diagnosi. Un codice segnala un sistema o un sensore, non necessariamente il pezzo da sostituire.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Spia fissa o lampeggiante: che differenza c'è?" },
    {
      type: "callout",
      tone: "warning",
      title: "Spia motore accesa fissa",
      body: "La centralina ha registrato una condizione anomala. Se l'auto funziona normalmente e non ci sono altri avvisi critici, può essere possibile raggiungere con prudenza un'officina, senza rimandare la diagnosi. Non significa che il problema sia irrilevante.",
    },
    {
      type: "callout",
      tone: "danger",
      title: "Spia motore lampeggiante",
      body: "Può indicare un problema attivo, spesso una mancata accensione in uno o più cilindri. Il carburante non bruciato può far surriscaldare il catalizzatore e danneggiarlo. Riduci la velocità, non accelerare con forza e chiedi assistenza tempestivamente; se la marcia non è sicura, non proseguire.",
    },
    { type: "heading", text: "Che cosa controllare per prima cosa" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Osserva come si comporta l'auto.** Vibrazioni anomale, strattoni, perdita di potenza e surriscaldamento rendono più urgente fermarsi.",
        "**Controlla il tappo del serbatoio**, quando puoi farlo in sicurezza. Se è allentato, chiudilo correttamente. Su alcuni veicoli la spia può spegnersi dopo diversi cicli di guida, se la causa era davvero quella.",
        "**Leggi il codice OBD-II** con uno scanner oppure chiedi a un'officina di effettuare la diagnosi. Il codice identifica il circuito o il sistema che ha rilevato il problema, non sempre la causa finale. La lettura OBD-II è esterna all'app.",
        "**Non cancellare il codice per nascondere il problema.** Se la causa rimane, la spia probabilmente tornerà e la cancellazione può complicare la diagnosi.",
      ],
    },
    { type: "heading", text: "Cause frequenti della spia avaria motore" },
    { type: "paragraph", text: "Queste sono possibilità comuni, non una diagnosi. Il codice guasto va interpretato insieme ai sintomi e a controlli mirati." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Tappo del serbatoio allentato, danneggiato o mancante",
          items: [
            "Un tappo che non sigilla correttamente può provocare perdite di vapori e un errore del sistema di controllo delle emissioni evaporative. Una volta ripristinata la tenuta, l'avviso può scomparire dopo alcuni cicli di utilizzo.",
          ],
          variant: "bullet",
        },
        {
          title: "Sensore dell'ossigeno (sonda lambda) difettoso",
          items: [
            "Le sonde lambda misurano i gas di scarico e aiutano la centralina a regolare la miscela aria-carburante. Un difetto può far aumentare i consumi e le emissioni.",
          ],
          variant: "bullet",
        },
        {
          title: "Mancata accensione in uno o più cilindri",
          items: [
            "Può dipendere da candele, bobine, iniettori o problemi di compressione. Può attivare la spia lampeggiante e, continuando a guidare, danneggiare il catalizzatore.",
          ],
          variant: "bullet",
        },
        {
          title: "Efficienza del catalizzatore insufficiente",
          items: [
            "Il catalizzatore riduce le sostanze inquinanti nello scarico. Un codice di bassa efficienza può indicarne l'usura, ma anche problemi a monte, come una sonda lambda difettosa o mancate accensioni ripetute.",
          ],
          variant: "bullet",
        },
        {
          title: "Sensore massa aria (MAF) difettoso",
          items: [
            "Misura la quantità d'aria aspirata dal motore, utilizzata dalla centralina per dosare il carburante. Sporcizia o guasti possono causare irregolarità di funzionamento.",
          ],
          variant: "bullet",
        },
        {
          title: "Anomalia del sistema EVAP",
          items: [
            "Il sistema EVAP trattiene i vapori di carburante. Piccole perdite nel circuito, incluso il tappo del serbatoio, possono generare codici guasto senza sintomi evidenti durante la guida.",
          ],
          variant: "bullet",
        },
        {
          title: "Candele o bobine di accensione usurate",
          items: [
            "Possono causare mancate accensioni. I codici relativi ai cilindri aiutano a orientare i controlli, ma non dimostrano da soli quale pezzo sia guasto.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Quali informazioni della manutenzione possono aiutare" },
    {
      type: "list",
      variant: "check",
      items: [
        "Cambi di **candele e componenti dell'accensione** già eseguiti.",
        "Sostituzioni del **filtro aria motore e del filtro carburante**.",
        "Storico dei cambi d'olio, soprattutto se la manutenzione è stata trascurata.",
        "Eventuali codici avaria precedenti e riparazioni correlate.",
        "Interventi recenti vicino a sensori, cablaggi o componenti dello scarico.",
      ],
    },
    { type: "heading", text: "Come registrare diagnosi e riparazioni della spia motore" },
    { type: "paragraph", text: "Dopo che l'anomalia è stata diagnosticata e risolta, annota **codice guasto, causa individuata, pezzi sostituiti o regolati, data e chilometraggio**. In CarCare Diary puoi aggiungere note dettagliate a ogni intervento e conservare una cronologia dei problemi e delle riparazioni. L'app **non è uno scanner OBD-II** e non legge automaticamente i codici del veicolo." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare le candele", href: "/it/blog/quando-cambiare-candele-auto" },
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Quando cambiare il filtro aria motore", href: "/it/blog/quando-cambiare-filtro-aria-motore" },
        { label: "App per lo storico manutenzione", href: "/it/app-storico-manutenzione-auto" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "spia-motore-accesa-cosa-significa",
  cta: {
    kind: "symptom",
    headline: "Tieni traccia di diagnosi e riparazioni",
    endHeadline: "Conserva uno storico di tutte le riparazioni",
    image: "log",
    subtitle: "Registra codici, interventi e chilometraggio in un unico storico.",
    endSubtitle: "Consulta facilmente i codici e le manutenzioni precedenti quando ti servono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Spia motore accesa: cause e cosa fare | CarCare Diary",
    description: "Scopri cosa significa la spia avaria motore, la differenza tra luce fissa e lampeggiante, come leggere i codici OBD-II e registrare gli interventi.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/what-does-check-engine-light-mean" },
      { hreflang: "fr", path: "/fr/blog/voyant-moteur-allume-signification" },
      { hreflang: "de", path: "/de/blog/motorkontrollleuchte-leuchtet-ursachen" },
      { hreflang: "es", path: "/es/blog/testigo-motor-encendido-causas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/what-does-check-engine-light-mean" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whatDoesCheckEngineLightMeanIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
