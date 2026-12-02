import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/organizzare-storico-manutenzione-auto";

const faqs = [
  {
    question: "Che cosa devo conservare nello storico di manutenzione dell'auto?",
    answer: "Per ogni intervento conserva almeno **tipo di lavoro, data e chilometri**. Se disponibili, aggiungi ricambi, specifiche dei liquidi, indicazioni del meccanico, costo e fattura: insieme danno un quadro più affidabile di quanto sia stato fatto.",
  },
  {
    question: "Devo annotare i chilometri a ogni intervento?",
    answer: "Sì, quando possibile. Molte sostituzioni dipendono sia dal tempo sia dalla percorrenza. Senza chilometri puoi conoscere la data di un tagliando, ma non quanto l'auto abbia percorso da allora.",
  },
  {
    question: "È sufficiente conservare soltanto le fatture dell'officina?",
    answer: "Non sempre. Le fatture sono importanti, ma potrebbero essere incomplete, andare perse o non coprire lavori fai-da-te. Un registro cronologico consente di consultare più rapidamente date, chilometri e interventi, **mantenendo le fatture come prova**.",
  },
  {
    question: "Posso organizzare digitalmente la manutenzione dell'auto?",
    answer: "Sì. Un'app o un foglio elettronico permette di riunire le informazioni in un solo posto. Con CarCare Diary puoi registrare lavori, chilometri e note e consultarli dal telefono.",
  },
  {
    question: "Uno storico ordinato aiuta quando vendo la macchina?",
    answer: "Può aiutare un potenziale acquirente a valutare il modo in cui il veicolo è stato mantenuto. Lo storico **non sostituisce un'ispezione indipendente**, ma offre informazioni verificabili sui lavori passati.",
  },
  {
    question: "CarCare Diary è gratuito?",
    answer: "Il piano Free permette di tenere lo storico di un veicolo. I piani a pagamento aggiungono la gestione di più auto e altre funzionalità. I dati visibili tramite condivisione dipendono dalla vista pubblica, che può escludere informazioni riservate o finanziarie.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Organizzare lo storico di manutenzione",
  hero: {
    category: "Guide",
    readTime: "5 min di lettura",
    title: "Come organizzare lo storico di manutenzione dell'auto?",
    lede: "Per tenere in ordine la documentazione dell'auto, **conserva ogni intervento in un unico archivio e associa sempre data, chilometraggio, lavoro eseguito e dettagli dei ricambi**. Tieni le fatture come documenti di supporto, ma non affidarti a una pila di ricevute per ricostruire cronologicamente le manutenzioni.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Riunisci ogni intervento in **un solo registro**, con data, chilometri, lavoro eseguito e dettagli dei ricambi. Conserva le fatture come prova a supporto, non come unica cronologia. Aggiorna il registro subito dopo ogni lavoro e tieni separato lo storico di ciascuna auto.",
  },
  blocks: [
    { type: "heading", text: "Perché uno storico ordinato fa la differenza" },
    { type: "paragraph", text: "Uno storico comprensibile permette di rispondere velocemente a domande come «Quando ho cambiato le pastiglie?», «Che olio è stato usato?» o «Quante volte ho riparato questo componente?». Aiuta anche il meccanico a riconoscere lavori già svolti ed evita sostituzioni ripetute perché non ricordi cosa sia stato fatto." },
    { type: "paragraph", text: "In fase di vendita, poter mostrare interventi documentati è più utile di una generica dichiarazione che l'auto è sempre stata tagliandata. Una registrazione digitale affiancata alle fatture rende più facile trovare informazioni precise." },
    { type: "primaryCta" },
    { type: "heading", text: "Quali documenti e dati conservare" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Tagliandi programmati:** olio, filtri, controlli e ispezioni periodiche, con data e chilometraggio.",
        "**Riparazioni:** componente sostituito, motivo del lavoro, diagnosi e osservazioni dell'officina.",
        "**Freni e pneumatici:** pastiglie, dischi, sostituzioni, inversioni, equilibratura e convergenza.",
        "**Liquidi:** olio motore, refrigerante, liquido freni, trasmissione e altri fluidi previsti dal veicolo.",
        "**Ricambi:** marca, modello, codice articolo, specifiche e, quando disponibile, garanzia.",
        "**Fatture e ricevute:** conservate in formato cartaceo o digitale, associate all'intervento corrispondente.",
        "**Note e raccomandazioni:** anomalie da tenere d'occhio, controlli consigliati e prossime scadenze.",
      ],
    },
    { type: "paragraph", text: "Le ricevute costituiscono un supporto utile, ma anche interventi eseguiti personalmente o piccoli controlli meritano una registrazione." },
    { type: "heading", text: "Un metodo semplice in cinque passi" },
    {
      type: "list",
      variant: "steps",
      items: [
        "**Raccogli i documenti che hai già.** Riunisci fatture, email, vecchi libretti, fotografie di ricevute e annotazioni; non aspettare di possedere uno storico perfetto.",
        "**Ordina gli interventi per data e chilometri.** Inserisci le informazioni in una cronologia unica. Se un dato non è noto, non inventarlo; segnala che manca.",
        "**Usa categorie chiare.** Separa manutenzione ordinaria, riparazioni, pneumatici, freni e controlli; mantieni la terminologia coerente.",
        "**Aggiungi dettagli identificativi.** Specifiche dei liquidi, codici ricambi e note rendono il registro più utile della semplice dicitura «manutenzione effettuata».",
        "**Aggiorna il registro subito dopo ogni lavoro.** Controlla periodicamente cosa è previsto dal costruttore e continua a conservare le fatture collegate.",
      ],
    },
    { type: "heading", text: "Cinque abitudini che rendono disordinato il registro" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Lasciare fatture senza contesto:** un documento senza data, chilometri o voce nel registro è difficile da interpretare anni dopo.",
        "**Mescolare i dati di più veicoli:** la cronologia deve restare separata per ogni auto.",
        "**Annotare soltanto il nome generico dell'intervento:** non permette di ricordare quale specifica o ricambio sia stato impiegato.",
        "**Posticipare continuamente l'inserimento:** le informazioni vengono dimenticate o ricostruite in modo approssimativo.",
        "**Affidarsi esclusivamente alla memoria:** dopo diverse riparazioni è facile confondere date e lavori.",
      ],
    },
    { type: "heading", text: "Come CarCare Diary aiuta a tenere tutto insieme" },
    { type: "paragraph", text: "CarCare Diary offre un registro per gli interventi con data, chilometraggio, tipo di lavoro e note. Puoi consultare le manutenzioni precedenti, mantenere aggiornata la percorrenza e condividere tramite link pubblico i campi inclusi nella vista di sola lettura." },
    { type: "paragraph", text: "Le fatture restano documenti di supporto: conservale a parte quando serve e associale alle voci dello storico. L'app non archivia automaticamente tutte le ricevute. La pagina pubblica mostra solo i campi previsti dalla condivisione, non necessariamente costi o dati privati." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Come registrare la manutenzione", href: "/it/blog/come-registrare-manutenzione-auto" },
        { label: "Che cosa includere nello storico auto", href: "/it/blog/cosa-inserire-storico-manutenzione-auto" },
        { label: "Storico manutenzione auto", href: "/it/storico-manutenzione-auto" },
        { label: "Registro manutenzione veicolo", href: "/it/registro-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "organizzare-storico-manutenzione-auto",
  cta: {
    kind: "records",
    headline: "Metti in ordine la manutenzione della tua auto",
    endHeadline: "Tutto lo storico degli interventi, più semplice da ritrovare",
    image: "log",
    subtitle: "Conserva tagliandi e riparazioni in un registro consultabile.",
    endSubtitle: "Conserva ogni intervento con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Organizzare lo storico manutenzione auto | CarCare Diary",
    description: "Come ordinare fatture, tagliandi, ricambi e chilometri in uno storico di manutenzione facile da consultare e utile per l'officina o la vendita.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/how-to-keep-car-service-records-organized" },
      { hreflang: "fr", path: "/fr/blog/organiser-historique-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/auto-serviceunterlagen-organisieren" },
      { hreflang: "es", path: "/es/blog/organizar-historial-mantenimiento-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/how-to-keep-car-service-records-organized" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const howToKeepCarServiceRecordsOrganizedIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
