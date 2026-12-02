import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/cosa-inserire-storico-manutenzione-auto";

const faqs = [
  {
    question: "Cosa deve contenere lo storico manutenzione di un'auto?",
    answer: "Tipo di intervento, data, chilometri, ricambi e liquidi utilizzati con le relative specifiche, note e controlli successivi. Maggiore è il dettaglio, più utile diventa lo storico negli anni.",
  },
  {
    question: "Devo registrare i chilometri per ogni manutenzione?",
    answer: "Sì, è uno dei dati più importanti. Consente di calcolare le successive scadenze per chilometraggio e di vedere quanti chilometri sono trascorsi tra due interventi. La sola data crea una cronologia, ma non un programma completo.",
  },
  {
    question: "Conviene annotare anche ricambi e liquidi usati?",
    answer: "Sì. Aggiungere gradazione dell'olio, codice filtro o marca degli pneumatici richiede poco tempo e ti evita di ricostruire le informazioni quando lo stesso lavoro sarà necessario di nuovo.",
  },
  {
    question: "Posso tenere uno storico manutenzione digitale?",
    answer: "Sì. CarCare Diary permette di registrare interventi sul telefono con tipo, data, chilometri e note su ricambi, fluidi e osservazioni. Le voci formano una cronologia ordinata per categoria e condivisibile nei limiti dei dati pubblici disponibili.",
  },
  {
    question: "Lo storico aiuta quando vendo l'auto?",
    answer: "Sì. Una manutenzione documentata può rassicurare un acquirente e ridurre i dubbi su ciò che è stato fatto. CarCare Diary permette di condividere tramite un link le informazioni di manutenzione rese disponibili nella pagina pubblica.",
  },
  {
    question: "CarCare Diary è gratuito?",
    answer: "Puoi scaricarlo gratuitamente e usare il piano Free per un veicolo, con registro manutenzione e chilometraggio. Base permette fino a tre veicoli e altri piani offrono capacità e funzioni aggiuntive. La condivisione segue i campi previsti dalla relativa pagina, mentre alcune analisi sono a pagamento.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Cosa inserire nello storico manutenzione",
  hero: {
    category: "Guide",
    readTime: "5 min di lettura",
    title: "Cosa inserire nello storico manutenzione auto",
    lede: "Ogni registrazione di manutenzione dovrebbe contenere tipo di intervento, data, chilometraggio, ricambi sostituiti, fluidi utilizzati, osservazioni del meccanico, autore del lavoro e controlli da effettuare in seguito. Qui trovi ciascun dato spiegato, con esempi pratici e i dettagli che si dimenticano più spesso.",
  },
  blocks: [
    { type: "heading", text: "Perché uno storico manutenzione completo è importante" },
    { type: "paragraph", text: "Uno storico ben tenuto documenta che cosa è stato fatto all'auto, quando e con quanti chilometri. Sono proprio le informazioni che chiederanno un'officina, un compratore o tu stesso in futuro. La differenza tra uno storico scarno e uno preciso emerge quando un tagliando potrebbe essere in ritardo, devi recuperare la gradazione dell'olio o qualcuno vuole sapere come è stata mantenuta l'auto." },
    { type: "paragraph", text: "Molti annotano qualcosa, ma pochi registrano abbastanza dettagli. Le sezioni seguenti mostrano quali campi conviene conservare per ogni intervento e che cosa viene spesso tralasciato." },
    { type: "primaryCta" },
    { type: "heading", text: "Cosa annotare per ogni intervento" },
    { type: "paragraph", text: "Questi otto dati formano una registrazione utile. Non sono tutti necessari per un semplice controllo della pressione delle gomme, ma per lavori importanti costituiscono una buona base." },
    { type: "subheading", text: "Tipo di intervento" },
    { type: "paragraph", text: "Scrivi precisamente che cosa è stato fatto. \"Cambio olio\" è un inizio; \"Cambio olio 0W-30 completamente sintetico e filtro Bosch\" permette di recuperare informazioni davvero utili." },
    { type: "subheading", text: "Data" },
    { type: "paragraph", text: "Conserva il giorno esatto in cui è stato completato il lavoro. Indicazioni come \"primavera\" o \"l'anno scorso\" diventano presto poco utili; la data precisa serve per calcolare gli intervalli e leggere lo storico in ordine." },
    { type: "subheading", text: "Chilometraggio / contachilometri" },
    { type: "paragraph", text: "Registra i chilometri al momento del lavoro. Senza questo dato hai una cronologia degli interventi, ma è molto più difficile stabilire la prossima scadenza in base alla distanza percorsa." },
    { type: "subheading", text: "Ricambi sostituiti" },
    { type: "paragraph", text: "Quando possibile annota componente, codice e marca: riferimento del filtro, modello pastiglie, caratteristiche della batteria, marca e misura degli pneumatici. È utile quando dovrai rifare lo stesso intervento." },
    { type: "subheading", text: "Liquidi utilizzati" },
    { type: "paragraph", text: "Riporta gradazione dell'olio, tipo di refrigerante, specifica del liquido freni e del fluido della trasmissione. La compatibilità è importante: conoscere il prodotto usato evita rabbocchi sbagliati." },
    { type: "subheading", text: "Note e osservazioni" },
    { type: "paragraph", text: "Scrivi quello che ha segnalato l'officina, quello che hai notato e i controlli futuri. Esempi: pastiglie al 40%, leggero gioco in un giunto omocinetico, pneumatici da ruotare fra 5.000 km. Le note conservano informazioni che i campi standard non possono descrivere." },
    { type: "subheading", text: "Chi ha eseguito il lavoro" },
    { type: "paragraph", text: "Indica nome dell'officina oppure \"fai da te\". È utile per garanzie, verifiche successive e tracciabilità quando vendi il veicolo." },
    { type: "subheading", text: "Interventi da fare in seguito" },
    { type: "paragraph", text: "Se il meccanico segnala una cinghia usurata, un controllo ai freni o un liquido da sostituire a breve, aggiungilo alla registrazione per non dimenticarlo." },
    { type: "heading", text: "Sei esempi di registrazioni ben fatte" },
    { type: "paragraph", text: "Ecco come potrebbero apparire sei interventi comuni: esempi realistici, non modelli obbligatori." },
    {
      type: "cardGrid",
      cols: 2,
      cards: [
        {
          title: "Cambio olio",
          items: [
            "**Intervento:** sostituzione olio motore e filtro.",
            "**Data:** 14 marzo 2025.",
            "**Chilometraggio:** 62.400 km.",
            "**Olio:** 0W-30 completamente sintetico, 5 l.",
            "**Filtro:** Bosch 3323.",
            "**Nota:** prossimo intervento a 70.000 km oppure entro 12 mesi.",
          ],
        },
        {
          title: "Pastiglie anteriori",
          items: [
            "**Intervento:** sostituzione pastiglie freni anteriori.",
            "**Data:** 8 novembre 2024.",
            "**Chilometraggio:** 59.800 km.",
            "**Ricambi:** Brembo P50037 su entrambi i lati.",
            "**Nota:** pastiglie posteriori circa al 40%, da ricontrollare al prossimo tagliando.",
          ],
        },
        {
          title: "Filtro aria",
          items: [
            "**Intervento:** sostituzione filtro aria motore.",
            "**Data:** 22 luglio 2024.",
            "**Chilometraggio:** 57.100 km.",
            "**Filtro:** Mann C2594.",
            "**Nota:** sostituito anche il filtro abitacolo durante lo stesso intervento.",
          ],
        },
        {
          title: "Revisione annuale / controllo periodico",
          items: [
            "**Intervento:** revisione o ispezione periodica del veicolo.",
            "**Data:** 15 gennaio 2025.",
            "**Chilometraggio:** 61.500 km.",
            "**Esito:** superato.",
            "**Segnalazione:** spazzole tergicristallo usurate, sostituite lo stesso giorno.",
            "**Nota:** pneumatici consumati in modo uniforme; nessuna segnalazione sulle sospensioni.",
          ],
        },
        {
          title: "Lavaggio circuito refrigerante",
          items: [
            "**Intervento:** lavaggio e riempimento impianto di raffreddamento.",
            "**Data:** 3 aprile 2024.",
            "**Chilometraggio:** 55.200 km.",
            "**Liquido:** refrigerante OAT, miscela 50/50, 6 l.",
            "**Nota:** prova di pressione completata, nessuna perdita rilevata.",
          ],
        },
        {
          title: "Rotazione pneumatici",
          items: [
            "**Intervento:** rotazione pneumatici, con schema anteriore-posteriore incrociato.",
            "**Data:** 22 luglio 2024.",
            "**Chilometraggio:** 57.100 km.",
            "**Nota:** usura regolare; battistrada anteriore 5 mm, posteriore 6 mm.",
            "**Nota:** pressione regolata a circa 2,2 bar (32 psi) su tutte le ruote; il valore corretto dipende dal veicolo.",
          ],
        },
      ],
    },
    { type: "heading", text: "Dettagli che spesso vengono dimenticati" },
    { type: "subheading", text: "Chilometraggio preciso" },
    { type: "paragraph", text: "Molti annotano il lavoro ma non la lettura del contachilometri. Senza chilometri non puoi calcolare bene le prossime scadenze. Anche una stima è meglio di nessun valore." },
    { type: "subheading", text: "Specifiche di olio e liquidi" },
    { type: "paragraph", text: "Scrivere soltanto \"cambio olio\" obbliga il prossimo meccanico a cercare di nuovo la gradazione. La specifica del liquido è importante per la compatibilità e richiede pochi secondi per essere annotata." },
    { type: "subheading", text: "Marca o codice del ricambio" },
    { type: "paragraph", text: "Una sostituzione delle pastiglie senza marca o riferimento lascia una lacuna utile da evitare. Al prossimo intervento potrai vedere subito il prodotto montato in precedenza." },
    { type: "subheading", text: "Osservazioni e raccomandazioni" },
    { type: "paragraph", text: "Durante un tagliando un meccanico può segnalare una cinghia consumata, una gomma leggermente sgonfia o un controllo da ripetere. Se non lo scrivi, questa informazione si perde. Le note raccontano il contesto del lavoro." },
    { type: "subheading", text: "Chi ha fatto l'intervento" },
    { type: "paragraph", text: "Concessionaria, officina indipendente o lavoro in autonomia: conoscere chi ha eseguito la manutenzione aiuta a ricostruire lo storico, chiarire dubbi sulle garanzie e preparare eventuali verifiche." },
    { type: "heading", text: "Come CarCare Diary organizza lo storico" },
    { type: "paragraph", text: "In CarCare Diary puoi registrare per ogni veicolo tipo di manutenzione, data, chilometri e dettagli sui ricambi, sui liquidi e sulle osservazioni nelle note. Le voci sono organizzate per categoria e creano una cronologia consultabile." },
    { type: "paragraph", text: "Quando vuoi mostrare lo storico a un'officina o a un possibile acquirente, puoi creare un link pubblico in sola lettura. **La pagina condivisa mostra soltanto i campi previsti dalla funzione di condivisione, non necessariamente tutti i dati privati o finanziari presenti nell'app.** Chi possiede il link può consultare le informazioni visibili senza creare un account." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Come tenere traccia della manutenzione auto", href: "/it/blog/come-registrare-manutenzione-auto" },
        { label: "Come organizzare i registri di manutenzione", href: "/it/blog/organizzare-storico-manutenzione-auto" },
        { label: "Storico manutenzione auto", href: "/it/storico-manutenzione-auto" },
        { label: "Registro manutenzione", href: "/it/registro-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "cosa-inserire-storico-manutenzione-auto",
  cta: {
    kind: "records",
    headline: "Costruisci uno storico manutenzione intervento dopo intervento",
    endHeadline: "Lo storico manutenzione sempre pronto da mostrare",
    image: "log",
    subtitle: "Registra lavori e chilometri e condividi con un link le informazioni disponibili dello storico.",
    endSubtitle: "Registra la manutenzione, aggiorna i chilometri e conserva la cronologia dell'auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Storico manutenzione auto: quali dati inserire | CarCare Diary",
    description: "Scopri cosa annotare nello storico manutenzione: tagliandi, date, chilometri, ricambi, liquidi, note dell'officina ed esempi di registrazioni complete.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/what-to-include-in-a-car-service-history" },
      { hreflang: "fr", path: "/fr/blog/que-contient-historique-entretien-voiture" },
      { hreflang: "de", path: "/de/blog/was-gehoert-in-auto-servicehistorie" },
      { hreflang: "es", path: "/es/blog/que-incluir-historial-mantenimiento-coche" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/what-to-include-in-a-car-service-history" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whatToIncludeInACarServiceHistoryIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
