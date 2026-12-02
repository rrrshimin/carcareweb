import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-fare-convergenza-auto";

const faqs = [
  {
    question: "Ogni quanto bisogna fare la convergenza?",
    answer: "Non esiste una scadenza universale come per alcuni tagliandi. Di solito si controlla quando l'auto tira da un lato, gli pneumatici si consumano in modo irregolare o il volante resta inclinato. Alcuni costruttori e meccanici suggeriscono anche un controllo annuale o quando si montano gomme nuove. Dopo interventi importanti a sospensioni, sterzo o ruote è generalmente consigliata una verifica.",
  },
  {
    question: "Che cos'è la convergenza delle ruote?",
    answer: "Nel linguaggio comune «convergenza» indica spesso l'intera geometria di allineamento delle ruote. I principali parametri sono convergenza/divergenza (toe), cioè l'orientamento delle ruote viste dall'alto; campanatura (camber), cioè la loro inclinazione vista frontalmente; e incidenza (caster), relativa all'asse dello sterzo visto di lato. Questi angoli influenzano usura, tenuta e capacità di procedere diritto. Vanno regolati ai valori previsti dal costruttore.",
  },
  {
    question: "La convergenza influisce sull'usura degli pneumatici?",
    answer: "Sì, anche un piccolo disallineamento può far «strisciare» lo pneumatico sull'asfalto invece di farlo rotolare correttamente. Un errore di convergenza può produrre usura a piuma, mentre una campanatura fuori specifica può consumare il bordo interno o esterno. Se il problema non viene corretto, un treno di gomme può durare molto meno del previsto.",
  },
  {
    question: "Convergenza ed equilibratura sono la stessa cosa?",
    answer: "No. La convergenza e la geometria riguardano gli angoli delle ruote rispetto al veicolo e alla strada. L'equilibratura corregge la distribuzione delle masse nel complesso ruota-pneumatico: uno squilibrio provoca spesso vibrazioni a determinate velocità. Sono interventi distinti, entrambi importanti per il comfort e l'usura degli pneumatici. L'equilibratura viene di solito eseguita quando si montano o si ruotano le gomme.",
  },
  {
    question: "Serve controllare la convergenza dopo una buca o un marciapiede?",
    answer: "Un impatto forte, per esempio contro il bordo di una buca profonda ad alta velocità, può spostare o danneggiare componenti delle sospensioni. Non ogni piccolo urto rende necessaria una verifica, ma se dopo l'evento l'auto tira, il volante è disassato o le gomme iniziano a consumarsi male, è consigliabile un controllo.",
  },
  {
    question: "Come registro un intervento di convergenza?",
    answer: "Salva data, chilometraggio, motivo del controllo, componenti regolati ed eventuali osservazioni dell'officina. Con CarCare Diary puoi registrare qualsiasi intervento con data, chilometri e note, anche se la verifica conferma che l'allineamento è già corretto.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando fare la convergenza dell'auto",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando fare la convergenza dell'auto?",
    lede: "La geometria delle ruote va controllata quando compaiono sintomi di disallineamento, dopo lavori alle sospensioni o allo sterzo, dopo aver colpito una buca profonda o un marciapiede e, in alcune situazioni, quando monti pneumatici nuovi. Alcuni automobilisti effettuano anche una verifica **una volta all'anno** per precauzione. Un allineamento scorretto può consumare gli pneumatici rapidamente e peggiorare il comportamento dell'auto.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Richiedi un controllo se l'auto **tira a destra o a sinistra**, il volante è storto quando procedi diritto oppure il battistrada si consuma in modo irregolare. È utile farlo anche dopo un urto importante o interventi su sterzo e sospensioni. Il controllo annuale è facoltativo e non sostituisce una verifica tempestiva quando compaiono anomalie.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se l'auto devia vistosamente, diventa **instabile** o è difficile da controllare, **fermati** in un luogo sicuro e fai controllare anche pneumatici, sospensioni e impianto frenante. Non dare per scontato che basti la convergenza.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Quando controllare l'allineamento delle ruote" },
    {
      type: "paragraph",
      text: "A differenza del cambio dell'olio, non esiste un intervallo chilometrico universale per la geometria delle ruote. I casi principali sono:",
    },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Quando compaiono sintomi",
          items: [
            "È il motivo più importante: auto che tira da un lato, volante disassato oppure usura non uniforme sono segnali da verificare indipendentemente dai chilometri percorsi.",
          ],
          variant: "bullet",
        },
        {
          title: "Dopo una buca profonda o un urto contro il marciapiede",
          items: [
            "Un impatto forte può modificare la posizione dei componenti delle sospensioni. Non serve controllare la convergenza dopo ogni piccola irregolarità dell'asfalto, ma è opportuno farlo dopo un urto significativo, soprattutto se da quel momento il comportamento dell'auto è cambiato.",
          ],
          variant: "bullet",
        },
        {
          title: "Dopo lavori a sospensioni, sterzo o ruote",
          items: [
            "Sostituire ammortizzatori e montanti, bracci oscillanti, testine e tiranti dello sterzo, scatola guida o cuscinetti ruota può influire sulla geometria. La verifica dell'allineamento è spesso prevista come parte dell'intervento.",
          ],
          variant: "bullet",
        },
        {
          title: "Quando monti pneumatici nuovi",
          items: [
            "Verificare l'assetto geometrico può evitare che un disallineamento già presente inizi subito a consumare in modo anomalo il nuovo treno di gomme.",
          ],
          variant: "bullet",
        },
        {
          title: "Controllo annuale facoltativo",
          items: [
            "Alcune officine consigliano una verifica annuale anche senza sintomi, perché piccoli cambiamenti possono accumularsi nel tempo e diventare evidenti solo quando gli pneumatici sono già usurati.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Segnali che la convergenza o la geometria potrebbero essere errate" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "L'auto tira da un lato su una strada diritta",
          items: [
            "Su un tratto piano e sicuro un'auto in buone condizioni tende a seguire la traiettoria senza continue correzioni. Una deviazione può indicare disallineamento o pressioni diverse tra gli pneumatici: controlla prima le pressioni secondo il costruttore. Anche freni e sospensioni possono essere coinvolti.",
          ],
          variant: "bullet",
        },
        {
          title: "Il volante è storto quando procedi diritto",
          items: [
            "Se il volante rimane visibilmente inclinato pur viaggiando in linea retta, l'allineamento potrebbe essere fuori specifica.",
          ],
          variant: "bullet",
        },
        {
          title: "Il battistrada si consuma in modo irregolare",
          items: [
            "Un errore di convergenza può produrre una tipica usura «a piuma» trasversale; un errore di campanatura può consumare soprattutto il bordo interno o esterno dello pneumatico.",
          ],
          variant: "bullet",
        },
        {
          title: "La guida sembra imprecisa o l'auto tende a vagare",
          items: [
            "Se servono correzioni continue o il veicolo sembra instabile in curva, verifica geometria e condizioni delle sospensioni, senza escludere altre cause.",
          ],
          variant: "bullet",
        },
        {
          title: "Vibrazioni al volante",
          items: [
            "Il disallineamento può contribuire alle vibrazioni, ma la causa più comune è una ruota non equilibrata. Se la vibrazione resta anche dopo l'equilibratura, è opportuno controllare geometria e componenti dell'assetto.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Perché non conviene ignorare un allineamento errato" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Usura accelerata e irregolare degli pneumatici, che potrebbero dover essere sostituiti molto prima del previsto.",
        "Possibile aumento del consumo di carburante per maggiore resistenza al rotolamento.",
        "Necessità di correggere continuamente la traiettoria, con maggiore affaticamento durante la guida.",
        "Possibile usura aggiuntiva di alcuni componenti delle sospensioni.",
      ],
    },
    { type: "heading", text: "Come registrare una verifica della convergenza" },
    { type: "paragraph", text: "Con CarCare Diary puoi conservare controlli e regolazioni con data e chilometraggio. È utile annotare:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data della revisione o convergenza.",
        "Chilometraggio in quel momento.",
        "Se sono state effettuate regolazioni o esito entro i valori prescritti.",
        "Motivo del controllo: sintomi, sostituzione pneumatici, urto o lavoro sulle sospensioni.",
        "Eventuali schemi di usura osservati sui pneumatici.",
      ],
    },
    {
      type: "paragraph",
      text: "Registrando convergenza, rotazione pneumatici e pressioni nello stesso storico puoi ricostruire in modo chiaro la manutenzione delle ruote nel tempo.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Quando controllare la pressione degli pneumatici", href: "/it/blog/quando-controllare-pressione-pneumatici" },
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Quando invertire gli pneumatici", href: "/it/blog/ogni-quanti-chilometri-invertire-pneumatici" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-fare-convergenza-auto",
  cta: {
    kind: "interval",
    headline: "Registra i controlli della convergenza",
    endHeadline: "Conserva lo storico della geometria delle ruote",
    image: "log",
    subtitle: "Tieni insieme verifiche dell'assetto e manutenzione degli pneumatici.",
    endSubtitle: "Registra ogni controllo con data e chilometraggio in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando fare la convergenza dell'auto | CarCare Diary",
    description: "Scopri quando controllare l'allineamento delle ruote, i segnali di convergenza errata e come evitare l'usura irregolare degli pneumatici.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-get-wheel-alignment" },
      { hreflang: "fr", path: "/fr/blog/quand-faire-geometrie-roues" },
      { hreflang: "de", path: "/de/blog/wann-achsvermessung-spureinstellung" },
      { hreflang: "es", path: "/es/blog/cuando-hacer-alineacion-ruedas" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-get-wheel-alignment" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToGetWheelAlignmentIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};