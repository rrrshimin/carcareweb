import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/quando-cambiare-liquido-servosterzo";

const faqs = [
  {
    question: "La mia auto utilizza il liquido del servosterzo?",
    answer: "Solo i veicoli con servosterzo **idraulico** usano questo fluido. Molte auto recenti impiegano il servosterzo **elettrico (EPS)**, assistito da un motore e privo di liquido. Per verificarlo, controlla nel vano motore la presenza del serbatoio specifico oppure consulta il manuale. Se non trovi un serbatoio e il libretto non cita il liquido del servosterzo, è probabile che il sistema sia elettrico.",
  },
  {
    question: "Ogni quanto va cambiato il liquido del servosterzo?",
    answer: "Non esiste un intervallo valido per tutte le auto. Molti costruttori non prescrivono una sostituzione periodica e prevedono soltanto controlli e rabbocchi quando necessari. Alcuni meccanici propongono per prudenza circa **48.000-80.000 km (30.000-50.000 miglia)**, soprattutto sui veicoli più datati. Se il manuale non fissa una scadenza, verifica periodicamente il fluido e valuta la sostituzione quando è scuro o contaminato.",
  },
  {
    question: "Quali segnali indicano che il liquido del servosterzo va controllato?",
    answer: "Fischi o lamenti quando sterzi, volante molto più duro, liquido scuro o con odore di bruciato, schiuma nel serbatoio e perdite vicino a pompa o scatola guida sono possibili segnali. Non dimostrano però che sia sufficiente cambiare il fluido: possono indicare problemi a pompa, guarnizioni o tubazioni e richiedono un controllo meccanico.",
  },
  {
    question: "Posso rabboccare invece di sostituire completamente il liquido?",
    answer: "Un rabbocco con il fluido **della specifica corretta** può essere appropriato per una lieve diminuzione del livello, ma non risolve una perdita. Se il liquido è molto scuro, contaminato o deteriorato, può essere più adatta una sostituzione completa o un lavaggio del circuito. Se devi rabboccare frequentemente, fai cercare la perdita.",
  },
  {
    question: "Cosa succede se il livello del liquido del servosterzo è molto basso?",
    answer: "La pompa potrebbe non ricevere lubrificazione sufficiente, con maggiore usura o rischio di guasto. Il volante può diventare più pesante e meno reattivo. Se il serbatoio è molto vuoto, indaga la causa, spesso una perdita progressiva, invece di continuare ad aggiungere liquido senza riparare il problema.",
  },
  {
    question: "Come posso tenere traccia della manutenzione del servosterzo?",
    answer: "Registra data, chilometraggio, condizioni del liquido e tipo utilizzato, se previsto. In CarCare Diary puoi salvare controlli e interventi con note dettagliate, così da consultare lo storico anche quando non era necessaria una sostituzione.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Quando cambiare il liquido del servosterzo",
  hero: {
    category: "Manutenzione",
    readTime: "4 min di lettura",
    title: "Quando cambiare il liquido del servosterzo?",
    lede: "Gli intervalli di sostituzione del liquido del servosterzo variano molto da un'auto all'altra. Alcuni costruttori prevedono una scadenza precisa; altri richiedono soltanto controlli periodici o la manutenzione quando compaiono sintomi o il liquido si deteriora. **Prima di cercare un intervallo, verifica che la tua auto abbia un servosterzo idraulico:** molti modelli recenti usano un servosterzo elettrico e non hanno alcun liquido da cambiare.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Se la tua auto ha il **servosterzo elettrico (EPS)**, non necessita di liquido del servosterzo. Se invece usa un impianto **idraulico**, spesso non esiste un intervallo fisso: controlla livello e condizioni del fluido e attieniti al libretto d'uso. Rumori, sterzo più duro, perdite o liquido contaminato richiedono una verifica, non semplicemente un rabbocco.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Se lo **sterzo** diventa improvvisamente molto duro, risponde male o perde assistenza, rallenta e **fermati** in sicurezza. Fai controllare il sistema prima di riprendere la guida; un cambio di liquido da solo potrebbe non risolvere il guasto.",
    },
    { type: "primaryCta" },
    { type: "heading", text: "Servosterzo idraulico o elettrico: qual è la differenza?" },
    { type: "paragraph", text: "Prima di valutare gli intervalli, è utile sapere quale sistema monta la tua auto." },
    { type: "subheading", text: "Servosterzo idraulico (HPS)" },
    {
      type: "paragraph",
      text: "Una pompa azionata dal motore utilizza un fluido in pressione per assistere la sterzata. Nel vano motore è presente un serbatoio dedicato. Sono necessari controlli del livello e, quando previsto, interventi sul fluido. È meno comune sulle auto di recente produzione.",
    },
    { type: "subheading", text: "Servosterzo elettrico (EPS)" },
    {
      type: "paragraph",
      text: "Un motore elettrico fornisce l'assistenza alla sterzata. **Non ci sono pompa idraulica, serbatoio né liquido del servosterzo.** È diffuso in molte auto prodotte dagli anni 2010 in poi. Controlla il manuale o cerca il serbatoio previsto dal costruttore, senza confonderlo con quello del liquido freni.",
    },
    { type: "heading", text: "Ogni quanto cambiare il liquido del servosterzo?" },
    { type: "paragraph", text: "Per un impianto idraulico non esiste una scadenza valida per tutti. I casi più comuni sono:" },
    { type: "subheading", text: "Nessun intervallo programmato" },
    {
      type: "paragraph",
      text: "È una situazione frequente: il costruttore prescrive di **controllare periodicamente livello e condizioni** e di rabboccare se necessario, anziché sostituire il fluido a una determinata percorrenza. Il liquido del servosterzo non si degrada necessariamente alla stessa velocità dell'olio motore.",
    },
    { type: "subheading", text: "Sostituzione in base alle condizioni" },
    {
      type: "paragraph",
      text: "Un fluido molto scuro, che odora di bruciato o contiene contaminanti può richiedere una sostituzione o un lavaggio del circuito indipendentemente dai chilometri. Un liquido deteriorato può favorire l'usura di pompa e guarnizioni.",
    },
    {
      type: "subheading",
      text: "Consiglio preventivo di alcune officine: circa 48.000-80.000 km (30.000-50.000 miglia)",
    },
    {
      type: "paragraph",
      text: "Alcuni meccanici suggeriscono una sostituzione cautelativa a **48.000-80.000 km (circa 30.000-50.000 miglia)**, soprattutto su auto più vecchie o molto usate. **Non è un intervallo universale del costruttore**: la decisione va presa in base al modello, alle condizioni del sistema e al manuale.",
    },
    { type: "heading", text: "Segnali che il liquido o il sistema richiedono attenzione" },
    { type: "paragraph", text: "I sintomi seguenti possono derivare dal fluido ma anche da guasti a pompa, guarnizioni o scatola guida. È importante individuare la causa." },
    { type: "subheading", text: "Fischio o lamento quando giri il volante" },
    {
      type: "paragraph",
      text: "Un fischio acuto o un rumore di lamento proveniente dal vano motore, soprattutto a sterzo completamente girato, può indicare poco liquido, aria nel circuito oppure una pompa difettosa.",
    },
    { type: "subheading", text: "Sterzo più duro del solito" },
    {
      type: "paragraph",
      text: "Se il volante richiede molta più forza, le possibili cause comprendono un livello insufficiente, una pompa che non funziona correttamente o un fluido non più adatto a garantire la pressione richiesta.",
    },
    { type: "subheading", text: "Liquido molto scuro o con odore di bruciato" },
    {
      type: "paragraph",
      text: "Il fluido può essere trasparente, ambrato o rosso chiaro, a seconda della specifica. Se diventa marrone molto scuro o ha un odore intenso di bruciato, richiede una verifica delle sue condizioni.",
    },
    { type: "subheading", text: "Schiuma o bolle nel serbatoio" },
    {
      type: "paragraph",
      text: "La presenza di bolle suggerisce aria nel circuito, per esempio perché la pompa aspira aria quando il livello è basso. Serve diagnosticare il motivo, non solo sostituire il liquido.",
    },
    { type: "subheading", text: "Perdite di fluido" },
    {
      type: "paragraph",
      text: "Macchie oleose sotto la parte anteriore dell'auto o zone umide attorno a pompa, tubi, serbatoio e scatola guida possono indicare una perdita da un tubo o da una guarnizione. Va individuata e riparata l'origine della perdita.",
    },
    { type: "heading", text: "Cosa succede se trascuri il liquido del servosterzo?" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Il fluido degradato può accelerare l'usura della pompa e delle guarnizioni della scatola guida.",
        "Se il livello scende continuamente per una perdita, la pompa può funzionare con lubrificazione insufficiente e danneggiarsi.",
        "Sostituire una pompa del servosterzo può essere costoso.",
        "Uno sterzo duro o poco reattivo può compromettere il controllo del veicolo nelle manovre d'emergenza.",
      ],
    },
    { type: "paragraph", text: "Se lo sterzo diventa improvvisamente molto pesante o il veicolo risulta difficile da controllare, fermati in sicurezza e richiedi assistenza professionale." },
    { type: "heading", text: "Come registrare il controllo o il cambio del liquido" },
    { type: "paragraph", text: "Conserva queste informazioni:" },
    {
      type: "list",
      variant: "check",
      items: [
        "Data del controllo o della sostituzione.",
        "Livello e condizioni osservate: colore, odore, eventuali contaminazioni.",
        "Tipo e specifica del liquido utilizzato, quando previsti dal costruttore.",
        "Rumori, anomalie o altri lavori eseguiti nello stesso intervento.",
      ],
    },
    {
      type: "paragraph",
      text: "Con CarCare Diary puoi registrare data, chilometraggio e note anche per un semplice controllo, senza aspettare necessariamente un cambio. La cronologia sarà utile per distinguere un'anomalia isolata da un problema ricorrente.",
    },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando cambiare l'olio del cambio", href: "/it/blog/quando-cambiare-olio-cambio" },
        { label: "Quando cambiare il liquido dei freni", href: "/it/blog/quando-cambiare-liquido-freni" },
        { label: "Quando cambiare il liquido refrigerante", href: "/it/blog/quando-cambiare-liquido-refrigerante" },
        { label: "Manutenzione auto per chilometraggio", href: "/it/blog/manutenzione-auto-per-chilometraggio" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
        { label: "App per lo storico manutenzione", href: "/it/app-storico-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "quando-cambiare-liquido-servosterzo",
  cta: {
    kind: "interval",
    headline: "Registra i controlli del servosterzo",
    endHeadline: "Conserva lo storico del servosterzo in un unico posto",
    image: "log",
    subtitle: "Tieni traccia di fluido, chilometri e interventi in un unico posto.",
    endSubtitle: "Registra gli interventi, tieni aggiornati i chilometri e conserva lo storico dell'auto sul telefono.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Quando cambiare il liquido del servosterzo | CarCare Diary",
    description:
      "Scopri quando controllare e cambiare il liquido del servosterzo, i sintomi da riconoscere e come registrare la manutenzione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/when-to-change-power-steering-fluid" },
      { hreflang: "fr", path: "/fr/blog/quand-changer-liquide-direction-assistee" },
      { hreflang: "de", path: "/de/blog/wann-servolenkungsoel-wechseln" },
      { hreflang: "es", path: "/es/blog/cuando-cambiar-liquido-direccion-asistida" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/when-to-change-power-steering-fluid" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whenToChangePowerSteeringFluidIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};