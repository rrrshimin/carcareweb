import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-filtro-abitacolo";

const faqs = [
  {
    question: "Ogni quanto si cambia il filtro abitacolo?",
    answer: "Una volta all'anno o circa ogni **19.000-24.000 km (12.000-15.000 miglia)** è un intervallo comune in condizioni normali, ma non universale. Molto polline, polvere, fumo o traffico urbano possono richiedere un cambio prima. Segui il programma indicato dal costruttore e controlla le condizioni del filtro.",
  },
  {
    question: "Quali segnali indicano che il filtro antipolline è da sostituire?",
    answer: "Meno aria dalle bocchette, soprattutto con ventola al massimo, odore di umido o polvere con il clima acceso, più polvere nell'abitacolo e vetri più lenti a disappannarsi possono indicare un filtro ostruito. Poiché gli stessi sintomi possono dipendere anche da altri problemi, ispezionare il filtro è un buon primo controllo.",
  },
  {
    question: "Dove si trova il filtro abitacolo?",
    answer: "Spesso **dietro il cassetto portaoggetti**, sotto la plancia oppure vicino alla base del parabrezza dal lato del vano motore. La posizione cambia a seconda del modello: consulta il manuale o le istruzioni specifiche per marca e versione prima di smontare i pannelli.",
  },
  {
    question: "Un filtro abitacolo sporco può influire sul climatizzatore?",
    answer: "Sì. Se il filtro è molto intasato, l'aria circola con più difficoltà e riscaldamento e aria condizionata possono raffreddare o scaldare l'abitacolo meno efficacemente. Sostituire il filtro può migliorare sensibilmente il flusso d'aria, anche se non risolve eventuali altri guasti del climatizzatore.",
  },
  {
    question: "Il filtro abitacolo è uguale al filtro aria motore?",
    answer: "No. Sono due elementi distinti. Il **filtro aria motore** protegge l'aspirazione dai contaminanti, mentre il **filtro abitacolo** pulisce l'aria che arriva ai passeggeri tramite l'impianto di ventilazione. Si trovano in posizioni diverse e possono avere scadenze differenti.",
  },
  {
    question: "Come registro il cambio del filtro abitacolo?",
    answer: "Salva data e chilometraggio. Poiché spesso viene cambiato ogni anno o insieme a un tagliando, conoscere la data è particolarmente utile. CarCare Diary permette di registrare la sostituzione con note e di impostare promemoria a tempo o chilometraggio.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare il filtro abitacolo",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando cambiare il filtro abitacolo?",
    lede: "Il **filtro abitacolo**, chiamato anche *filtro antipolline*, trattiene particelle presenti nell'aria che entra nell'auto attraverso riscaldamento, ventilazione e climatizzazione. Per molte auto, in condizioni normali, una sostituzione **una volta all'anno oppure ogni 19.000-24.000 km** (circa **12.000-15.000 miglia**) è un punto di riferimento comune. Polline intenso, strade polverose, traffico urbano e fumo possono richiedere un cambio anticipato.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Considera **un anno o circa 19.000-24.000 km (12.000-15.000 miglia)**, ma verifica sempre il programma del costruttore. Se viaggi spesso in zone con molto polline, polvere, incendi o inquinamento, controlla il filtro più frequentemente e sostituiscilo prima se necessario.",
    footnote: "Non esiste un intervallo valido per ogni veicolo: adatta la frequenza all'ambiente in cui guidi.",
  },
  blocks: [
    { type: "primaryCta" },
    { type: "heading", text: "A cosa serve il filtro abitacolo" },
    { type: "paragraph", text: "Il filtro si trova nel circuito di ventilazione e climatizzazione. L'aria che arriva nell'abitacolo attraverso le bocchette, sia calda sia fredda, attraversa il filtro prima di raggiungere gli occupanti." },
    { type: "paragraph", text: "Trattiene polline, polvere, alcune spore di muffa, particelle presenti nell'aria e residui legati al traffico. A seconda del tipo può contribuire a trattenere diversi contaminanti. **Non è lo stesso filtro dell'aria motore**: quest'ultimo protegge il sistema di aspirazione, mentre il filtro abitacolo è destinato soprattutto al comfort e alla qualità dell'aria respirata dagli occupanti." },
    { type: "heading", text: "Intervalli di sostituzione più comuni" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Uso normale su strade asfaltate",
          badge: "1 anno · 19.000-24.000 km · 12.000-15.000 miglia",
          items: [
            "**Circa una volta all'anno o ogni 19.000-24.000 km (12.000-15.000 miglia)** per molti veicoli. Punto di partenza per percorsi su strade asfaltate con polvere e inquinamento moderati. Consulta sempre il manuale.",
          ],
          variant: "bullet",
        },
        {
          title: "Zone con molto polline",
          badge: "Ispezione a fine stagione",
          items: [
            "In primavera e in estate, in aree boschive o rurali, il filtro può caricarsi di polline più rapidamente. Valuta un'ispezione alla fine della stagione e una sostituzione se necessario.",
          ],
          variant: "bullet",
        },
        {
          title: "Strade sterrate, cantieri, fumo",
          badge: "Controllo più frequente",
          items: [
            "Polvere, lavori stradali, incendi e combustioni controllate aumentano la quantità di particolato. **Ispeziona il filtro più spesso** e non aspettare la scadenza se appare molto sporco.",
          ],
          variant: "bullet",
        },
        {
          title: "Traffico urbano intenso",
          badge: "Sostituzione anticipata",
          items: [
            "Frequenti code con concentrazioni elevate di particelle legate agli scarichi possono intasare il filtro prima rispetto a percorsi meno trafficati.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Segnali che il filtro abitacolo è da controllare" },
    { type: "paragraph", text: "Questi sintomi possono avere anche altre cause nel circuito di ventilazione: controllare il filtro è un primo passo semplice, non una diagnosi definitiva." },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Meno aria dalle bocchette",
          items: [
            "Un filtro intasato limita il passaggio d'aria. Se il flusso è nettamente più debole, soprattutto con la ventola al massimo, il filtro è uno dei primi elementi da ispezionare.",
          ],
          variant: "bullet",
        },
        {
          title: "Odore di umido o polvere dalla ventilazione",
          items: [
            "Un filtro molto sporco può trattenere umidità e favorire odori sgradevoli associati a muffe o contaminazione microbica. La sostituzione spesso migliora la situazione, ma a volte serve pulire anche i condotti.",
          ],
          variant: "bullet",
        },
        {
          title: "Più polvere nell'abitacolo",
          items: [
            "Se sul cruscotto si deposita sensibilmente più polvere del normale, vale la pena verificare le condizioni del filtro.",
          ],
          variant: "bullet",
        },
        {
          title: "Vetri più lenti a disappannarsi o sbrinarsi",
          items: [
            "Il disappannamento dipende anche dal volume d'aria del sistema. Un filtro ostruito può rallentare la rimozione di umidità dal parabrezza.",
          ],
          variant: "bullet",
        },
        {
          title: "Maggiore fastidio per chi soffre di allergie",
          items: [
            "Un filtro che ha superato la propria vita utile trattiene meno efficacemente alcune particelle e il polline. La differenza può essere più percepibile nei periodi di alta concentrazione di allergeni.",
          ],
          variant: "bullet",
        },
      ],
    },
    { type: "heading", text: "Cosa succede se non lo sostituisci" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il passaggio dell'aria diminuisce progressivamente mentre il filtro si ostruisce.",
        "La qualità dell'aria nell'abitacolo può peggiorare.",
        "Il motorino della ventola deve lavorare contro una resistenza maggiore e, col tempo, potrebbe usurarsi più rapidamente.",
        "In condizioni umide possono accumularsi muffe o batteri nel filtro e nei condotti.",
        "Con il flusso ridotto, il disappannamento può essere meno efficace nei mesi freddi.",
      ],
    },
    { type: "paragraph", text: "I filtri abitacolo sono relativamente economici e su molte auto raggiungibili in pochi minuti. Seguire il programma di sostituzione contribuisce al comfort e alla qualità dell'aria." },
    { type: "heading", text: "Come registrare il cambio del filtro antipolline" },
    { type: "paragraph", text: "In CarCare Diary puoi registrare la sostituzione con data e chilometraggio e impostare un promemoria per il controllo successivo. Annota:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data e chilometraggio della sostituzione.",
        "Marca o tipo di filtro: standard antiparticolato oppure, per esempio, ai carboni attivi.",
        "Condizioni del vecchio filtro e presenza di polvere o residui.",
      ],
    },
    { type: "paragraph", text: "Poiché spesso viene cambiato annualmente, conservare la data è particolarmente utile. Puoi impostare un promemoria per data o chilometraggio, magari in occasione del tagliando o dopo la stagione dei pollini." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare il filtro aria motore", href: "/it/blog/quando-cambiare-filtro-aria-motore" },
        { label: "Quando cambiare l'olio motore", href: "/it/blog/quando-cambiare-olio-motore" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-filtro-abitacolo",
  cta: {
    kind: "replacement",
    headline: "Ricorda il prossimo cambio del filtro abitacolo",
    endHeadline: "La cronologia del filtro antipolline sul telefono",
    image: "log",
    subtitle: "Registra il cambio e imposta la prossima scadenza.",
    endSubtitle: "Registra ogni sostituzione e consulta lo storico in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare il filtro abitacolo auto | CarCare Diary",
    description: "Scopri ogni quanto cambiare il filtro antipolline dell'auto, i segnali di intasamento e come ricordare la prossima sostituzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-replace-cabin-air-filter" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-filtre-habitacle" },
      { hreflang: "de", path: "/de/blog/wann-innenraumfilter-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-filtro-habitaculo" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-replace-cabin-air-filter" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToReplaceCabinAirFilterIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};