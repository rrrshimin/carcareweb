import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-liquido-freni";

const faqs = [
  {
    question: "Ogni quanto va cambiato il liquido dei freni?",
    answer: "Molti produttori raccomandano la sostituzione **ogni 2 anni**, anche percorrendo pochi chilometri. Altri prevedono intervalli differenti. Segui sempre il programma della tua auto e la specifica prescritta per il liquido, che può essere DOT 3, DOT 4, DOT 5.1 o DOT 5, a seconda dell'impianto.",
  },
  {
    question: "Perché è necessario sostituire il liquido dei freni?",
    answer: "I liquidi più comuni, DOT 3, DOT 4 e DOT 5.1, assorbono umidità. Quando l'acqua aumenta, il punto di ebollizione si abbassa. Durante frenate molto intense il fluido può vaporizzare, rendendo il pedale spugnoso e riducendo l'efficacia. Liquido in buone condizioni contribuisce a mantenere una frenata più costante.",
  },
  {
    question: "Quali segnali indicano che il liquido potrebbe essere degradato?",
    answer: "Pedale morbido, corsa aumentata, spia dei freni accesa, fluido molto scuro o cambiamenti nella risposta della frenata sono segnali da verificare. Non indicano necessariamente solo un problema al liquido. Se la frenata è incerta o il pedale va a fondo, fermati e chiedi assistenza.",
  },
  {
    question: "Posso controllare personalmente il liquido freni?",
    answer: "Puoi osservare livello e colore attraverso il serbatoio, generalmente traslucido nel vano motore. Il livello dovrebbe essere nell'intervallo indicato. Il fluido molto scuro può suggerire contaminazione, ma **il colore non consente di misurare con precisione l'umidità**: occorre un test adeguato o l'attrezzatura di un'officina.",
  },
  {
    question: "È sicuro circolare con liquido freni vecchio?",
    answer: "Un liquido degradato aumenta i rischi, soprattutto durante frenate frequenti e impegnative, discese ripide o traino. In uso leggero potresti non notare problemi, ma il fluido può raggiungere più facilmente l'ebollizione quando viene sollecitato. Non rimandare a lungo un servizio previsto per la sicurezza.",
  },
  {
    question: "Come posso tenere traccia dei cambi del liquido freni?",
    answer: "Registra data, specifica utilizzata e note sull'intervento. Con un servizio principalmente basato sul tempo, un promemoria alla successiva scadenza è utile. CarCare Diary permette di salvare la manutenzione dei freni e impostare promemoria per i controlli futuri.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare il liquido dei freni",
  hero: {
    category: "Manutenzione",
    readTime: "5 min di lettura",
    title: "Quando cambiare il liquido dei freni?",
    lede: "Il liquido freni è fondamentale per la sicurezza. In molte auto si sostituisce **in base al tempo, non ai chilometri**, perché la maggior parte delle formulazioni assorbe umidità anche se il veicolo viene usato poco. Con l'aumentare dell'acqua diminuisce il punto di ebollizione, con possibili problemi durante frenate intense o prolungate. Molti costruttori prevedono una sostituzione **ogni 2 anni**, ma la scadenza corretta è quella indicata per il tuo veicolo.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Un intervallo frequente è **ogni due anni**, indipendentemente dal chilometraggio; non è però una regola universale. Controlla il libretto di manutenzione e la specifica richiesta per l'impianto. Se il pedale diventa spugnoso, scende troppo, compare un avviso dei freni o l'auto frena peggio del solito, serve una valutazione immediata.",
  },
  blocks: [
    { type: "callout", tone: "danger", title: "Sicurezza", body: "Se il pedale va quasi a fondo corsa, la frenata è molto ridotta o percepisci un evidente malfunzionamento dell'impianto, **non continuare a guidare**. Ferma il veicolo in sicurezza e richiedi assistenza. Una sostituzione programmata del liquido non risolve necessariamente guasti, perdite o aria nel circuito." },
    { type: "primaryCta" },
    { type: "heading", text: "Perché il liquido freni si cambia in base al tempo" },
    { type: "paragraph", text: "I liquidi freni a base glicolica, come **DOT 3, DOT 4 e DOT 5.1**, sono igroscopici: assorbono gradualmente umidità dall'aria attraverso le piccole permeazioni di tubi e guarnizioni. Il processo continua anche quando l'auto resta parcheggiata per mesi." },
    { type: "paragraph", text: "Più acqua contiene il liquido, più si abbassa il punto di ebollizione. Durante un uso leggero può non esserci alcun sintomo. In una lunga discesa di montagna, con traino o frenate ripetute, il liquido può surriscaldarsi e formare vapore. Il vapore è comprimibile: il pedale può diventare morbido e la frenata perdere efficacia, fenomeno spesso descritto come *brake fade*." },
    { type: "heading", text: "Intervalli di sostituzione più comuni" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Programmi previsti da molti costruttori",
          badge: "Ogni 2 anni",
          variant: "bullet",
          items: [
            "È una scadenza diffusa su numerose auto europee e giapponesi, indipendente dai chilometri. Alcuni costruttori indicano tempi differenti o non prevedono lo stesso intervallo: verifica il tuo manuale. Il calendario del costruttore prevale.",
          ],
        },
        {
          title: "Uso sportivo, alte temperature o carichi elevati",
          badge: "Annuale o più breve",
          variant: "bullet",
          items: [
            "Pista, discese lunghe, traino frequente e lavoro intenso possono aumentare lo stress termico. Alcuni conducenti che usano l'auto in pista sostituiscono il liquido prima di sessioni impegnative.",
          ],
        },
        {
          title: "Formulazioni speciali e DOT 5 al silicone",
          badge: "Secondo le specifiche",
          variant: "bullet",
          items: [
            "Il DOT 5 a base siliconica non è igroscopico come le formulazioni glicoliche e ha proprietà diverse. **Non è intercambiabile automaticamente** con DOT 3, DOT 4 o DOT 5.1. Usa esclusivamente il fluido previsto per l'impianto.",
          ],
        },
      ],
    },
    { type: "heading", text: "Segnali che richiedono un controllo anticipato" },
    {
      type: "cardGrid",
      cols: 1,
      cards: [
        {
          title: "Pedale morbido o spugnoso",
          variant: "bullet",
          items: [
            "Può diventare evidente dopo frenate prolungate o intense. Un pedale meno consistente del solito può indicare aria o vapori nel circuito, ma anche altri problemi.",
          ],
        },
        {
          title: "Corsa del pedale aumentata",
          variant: "bullet",
          items: [
            "Se devi premere molto più a fondo prima di ottenere una frenata efficace, fai controllare l'impianto. Il problema può essere collegato a liquido, usura delle pastiglie o guasti idraulici.",
          ],
        },
        {
          title: "Spia dei freni o dell'ABS accesa",
          variant: "bullet",
          items: [
            "Può segnalare un livello troppo basso o un'anomalia del sistema. Se cambia anche la risposta del pedale, evita di proseguire fino alla verifica della sicurezza del veicolo.",
          ],
        },
        {
          title: "Liquido marrone molto scuro o quasi nero",
          variant: "bullet",
          items: [
            "Un liquido nuovo è generalmente trasparente o giallo tenue. Un forte scurimento può indicare contaminazione e manutenzione in ritardo, anche se il colore da solo **non misura il contenuto d'acqua**: per una verifica precisa serve uno strumento adeguato.",
          ],
        },
        {
          title: "Frenata meno pronta del solito",
          variant: "bullet",
          items: [
            "Minore efficacia, spazi d'arresto percepiti più lunghi o resistenza insolita del pedale meritano attenzione, senza aspettare la scadenza programmata.",
          ],
        },
      ],
    },
    { type: "heading", text: "Cosa può succedere se rimandi troppo il cambio" },
    { type: "paragraph", text: "Le conseguenze riguardano soprattutto la sicurezza, anche se l'umidità può danneggiare i componenti:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Perdita di efficacia a caldo:** il pedale può ammorbidirsi durante frenate ripetute.",
        "Minore affidabilità durante una frenata d'emergenza.",
        "Maggiore corrosione di pinze, pompa freni e altri componenti interni, favorita dall'umidità.",
        "Possibili anomalie del gruppo idraulico ABS in presenza di fluido degradato.",
        "Nei casi estremi, grave perdita della capacità frenante sotto forte sollecitazione termica.",
      ],
    },
    { type: "paragraph", text: "Il cambio liquido è spesso un intervento relativamente economico rispetto ai rischi. È manutenzione di sicurezza, non soltanto una questione di comfort." },
    { type: "heading", text: "Come registrare la sostituzione del liquido freni" },
    { type: "paragraph", text: "Annota:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "**Data** della sostituzione o dello spurgo completo.",
        "**Specifica del liquido** utilizzato, per esempio DOT 3, DOT 4 o DOT 5.1, secondo il veicolo.",
        "Eventuali osservazioni sulla risposta del pedale o sullo stato dell'impianto.",
      ],
    },
    { type: "paragraph", text: "La data è particolarmente utile perché il servizio è spesso regolato dal tempo. In CarCare Diary puoi registrare l'intervento nella categoria freni e impostare un promemoria basato sulla scadenza prevista, ad esempio due anni dopo se il costruttore lo richiede." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "Promemoria manutenzione", href: "/it/promemoria-manutenzione-auto" },
        { label: "Quando cambiare le pastiglie dei freni", href: "/it/blog/quando-cambiare-pastiglie-freni" },
        { label: "Quando cambiare il liquido refrigerante", href: "/it/blog/quando-cambiare-liquido-refrigerante" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-liquido-freni",
  cta: {
    kind: "interval",
    headline: "Registra quando cambi il liquido freni",
    endHeadline: "Tutte le informazioni sui freni, organizzate",
    image: "log",
    subtitle: "Conserva la data e prepara il prossimo promemoria.",
    endSubtitle: "Salva date, tipi di liquido e controlli in un unico storico.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare il liquido freni: tempi e segnali | CarCare Diary",
    description: "Scopri ogni quanto cambiare il liquido dei freni, perché assorbe umidità, i segnali di rischio e come tenere traccia della sostituzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-brake-fluid" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-liquide-de-frein" },
      { hreflang: "de", path: "/de/blog/wann-bremsfluessigkeit-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-liquido-frenos" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-brake-fluid" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToChangeBrakeFluidIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
