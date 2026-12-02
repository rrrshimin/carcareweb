import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/perche-la-macchina-non-parte";

const faqs = [
  {
    question: "Se sento dei clic all'avvio, la colpa è sempre della batteria?",
    answer: "No. Clic rapidi sono spesso segno di batteria scarica o debole: il motorino non riceve corrente sufficiente. Un singolo clic forte può indicare un motorino guasto o, raramente, un motore bloccato. Se la batteria è carica, controlla anche morsetti, massa e motorino.",
  },
  {
    question: "Un alternatore difettoso può impedire l'avviamento?",
    answer: "Sì, indirettamente. L'alternatore ricarica la batteria durante la marcia. Se funziona male, la batteria si scarica progressivamente e può non avere più energia per avviare il motore. Se si scarica ripetutamente anche dopo la ricarica, controlla l'impianto di ricarica.",
  },
  {
    question: "Le candele rovinate possono impedire al motore di partire?",
    answer: "Sì. Candele usurate o imbrattate possono non produrre una scintilla affidabile. Più spesso causano partenze difficili, soprattutto a freddo, o minimo irregolare, ma in condizioni gravi possono impedire completamente l'avviamento.",
  },
  {
    question: "Che cosa significa se l'auto parte e si spegne subito?",
    answer: "Le cause possibili includono corpo farfallato, regolazione del minimo, perdita di vuoto, pressione carburante insufficiente o immobilizer che interrompe l'alimentazione. Se il problema si ripete, un controllo dei codici guasto con uno strumento OBD da parte di un tecnico può aiutare.",
  },
  {
    question: "La chiave o l'immobilizer possono bloccare l'avviamento?",
    answer: "Sì. Nelle auto moderne un transponder presente nella chiave viene riconosciuto dall'immobilizer. Un chip difettoso, la batteria del telecomando scarica in alcuni sistemi o un lettore guasto possono impedire l'accensione. Può comparire una spia antifurto mentre il motore gira senza avviarsi.",
  },
  {
    question: "Come posso tenere traccia delle riparazioni legate all'avviamento?",
    answer: "Registra data, chilometraggio, sintomi, diagnosi e riparazione effettuata. Annota anche ogni sostituzione della batteria, perché conoscerne l'età aiuta in caso di nuovi problemi. CarCare Diary consente di organizzare queste informazioni nelle note di ogni veicolo.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Perché la macchina non parte",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché la macchina non parte?",
    lede: "Quando un'auto non si avvia, il comportamento che noti girando la chiave o premendo il pulsante di accensione è spesso l'indizio più utile. Il silenzio assoluto può indicare batteria, fusibili o interruttore di accensione. Una serie rapida di clic fa pensare a una batteria debole. Se il motore gira ma non si avvia, possono esserci problemi di carburante, scintilla o immobilizer. Ogni sintomo orienta verso controlli diversi.",
  },
  prefaceCallout: {
    title: "Importante",
    body: "Questa guida illustra cause frequenti, **non offre una diagnosi certa**. Molti problemi di mancato avviamento richiedono strumenti e un'ispezione diretta. Se ci sono rischi per la sicurezza o la causa non è chiara, fai controllare l'auto da un meccanico qualificato.",
  },
  shortAnswer: {
    label: "In breve",
    body: "**Cosa succede quando provi ad avviare?** Nessuna luce e nessun suono: batteria scarica o collegamento interrotto. Clic ripetuti: batteria debole o morsetti ossidati. Un solo clic: possibile guasto al motorino d'avviamento. Il motore gira ma non parte: alimentazione, accensione o immobilizer. Parte e si spegne subito: minimo, pressione del carburante o sistema antifurto.",
  },
  blocks: [
    { type: "heading", text: "Cause comuni in base al sintomo" },
    { type: "subheading", text: "Nessuna luce e nessun rumore" },
    { type: "subheading", text: "Batteria completamente scarica", level: 4 },
    { type: "paragraph", text: "Non arriva corrente ai sistemi di bordo. La batteria può essersi scaricata da sola o a causa di un assorbimento anomalo. Si può tentare un avviamento con cavi o booster, seguendo le istruzioni del veicolo; se parte, fai controllare batteria e impianto di ricarica." },
    { type: "subheading", text: "Fusibile principale o collegamento fusibile interrotto", level: 4 },
    { type: "paragraph", text: "Può togliere alimentazione a tutta l'auto. È meno comune, ma può succedere dopo un guasto elettrico." },
    { type: "subheading", text: "Cavo batteria scollegato o morsetto difettoso", level: 4 },
    { type: "paragraph", text: "Un collegamento lento, corroso o staccato impedisce alla corrente di raggiungere i sistemi. I morsetti della batteria sono fra i primi elementi da controllare." },
    { type: "subheading", text: "Clic ripetuti, senza avviamento" },
    { type: "subheading", text: "Batteria debole o scarica", level: 4 },
    { type: "paragraph", text: "È la causa più comune dei clic rapidi: il motorino riceve un po' di corrente, ma non abbastanza per funzionare. Il solenoide scatta ripetutamente. Verifica la batteria e valuta una ricarica o un avviamento assistito." },
    { type: "subheading", text: "Morsetti della batteria ossidati", level: 4 },
    { type: "paragraph", text: "La corrosione può aumentare la resistenza elettrica al punto da impedire l'avviamento anche quando la batteria contiene ancora energia. Occorre ripristinare i collegamenti in sicurezza." },
    { type: "subheading", text: "Un clic forte, ma il motore non gira" },
    { type: "subheading", text: "Guasto al motorino d'avviamento", level: 4 },
    { type: "paragraph", text: "Il solenoide può attivarsi mentre il motorino non gira, perché difettoso o bloccato." },
    { type: "subheading", text: "Motore bloccato meccanicamente", level: 4 },
    { type: "paragraph", text: "È raro, ma un danno grave da mancanza d'olio o surriscaldamento può impedire la rotazione del motore. Il clic proviene dal tentativo di azionare il motorino contro un motore bloccato." },
    { type: "subheading", text: "Il motore gira, ma non si accende" },
    { type: "subheading", text: "Problema di alimentazione del carburante", level: 4 },
    { type: "paragraph", text: "Potrebbero esserci serbatoio vuoto, pompa guasta o filtro carburante fortemente ostruito, dove presente. In alcune auto si sente un breve ronzio della pompa all'accensione del quadro prima dell'avviamento." },
    { type: "subheading", text: "Mancanza di scintilla: candele usurate o bobina guasta", level: 4 },
    { type: "paragraph", text: "Se il carburante arriva ma il motore non si accende, va controllato il sistema di accensione. I codici guasto possono aiutare a individuare il componente o il cilindro interessato." },
    { type: "subheading", text: "Problema all'immobilizer", level: 4 },
    { type: "paragraph", text: "L'antifurto elettronico può impedire l'avviamento anche se il motorino gira. Controlla la spia sul quadro e verifica di usare la chiave corretta; provare la chiave di riserva può essere utile." },
    { type: "subheading", text: "Motore ingolfato (veicoli a benzina)", level: 4 },
    { type: "paragraph", text: "Tentativi ripetuti di avvio possono bagnare le candele con carburante in eccesso. Lascialo evaporare; su alcuni modelli la procedura prevede di tenere l'acceleratore premuto durante l'avviamento, ma va seguita solo se indicata dal costruttore. In caso contrario, richiedi un controllo." },
    { type: "subheading", text: "Si accende e si spegne immediatamente" },
    { type: "subheading", text: "Corpo farfallato o regolazione del minimo", level: 4 },
    { type: "paragraph", text: "Un motore che non riesce a mantenere il minimo può spegnersi subito. Possibili cause: corpo farfallato sporco, valvola del minimo difettosa o perdita di vuoto." },
    { type: "subheading", text: "Immobilizer che interrompe l'alimentazione", level: 4 },
    { type: "paragraph", text: "Alcuni sistemi consentono un avvio di uno o due secondi prima di spegnere il motore, se la chiave non viene riconosciuta." },
    { type: "subheading", text: "Pressione del carburante che cala dopo l'avvio", level: 4 },
    { type: "paragraph", text: "Pompa in difficoltà o regolatore di pressione difettoso possono permettere l'avvio con la pressione residua ma causare lo spegnimento subito dopo." },
    { type: "primaryCta" },
    { type: "heading", text: "Quali informazioni dello storico possono aiutare" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Quando è stata sostituita l'ultima volta la batteria: dopo 3-5 anni è una causa più frequente di problemi all'avvio.",
        "Quando sono state sostituite le candele: usura importante può creare difficoltà di accensione.",
        "Problemi simili già verificatisi e relative diagnosi.",
        "Interventi elettrici recenti o scollegamenti della batteria.",
        "Storico dei cambi d'olio: trascuratezza grave della lubrificazione può contribuire a guasti meccanici.",
      ],
    },
    { type: "heading", text: "Come registrare i problemi di avviamento e le riparazioni" },
    { type: "paragraph", text: "In CarCare Diary puoi annotare sostituzioni della batteria, lavori sulle candele e episodi in cui l'auto non partiva, con data, chilometri e note. Sapere da quanti anni è in uso la batteria è particolarmente utile quando devi capire da dove iniziare una diagnosi." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando sostituire la batteria dell'auto", href: "/it/blog/quando-cambiare-batteria-auto" },
        { label: "Quando sostituire le candele", href: "/it/blog/quando-cambiare-candele-auto" },
        { label: "Quando cambiare il filtro carburante", href: "/it/blog/quando-cambiare-filtro-carburante" },
        { label: "Che cosa significa la spia del motore", href: "/it/blog/spia-motore-accesa-cosa-significa" },
        { label: "App manutenzione auto", href: "/it/app-manutenzione-auto" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "perche-la-macchina-non-parte",
  cta: {
    kind: "symptom",
    headline: "Registra problemi di avviamento e riparazioni",
    endHeadline: "Uno storico per ogni riparazione",
    image: "log",
    subtitle: "Conserva riparazioni, ricambi, chilometri e note in un unico posto per averli pronti alla prossima visita in officina.",
    endSubtitle: "Registra gli interventi, aggiorna i chilometri e conserva la storia della tua auto.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Auto che non parte: cause comuni e cosa controllare | CarCare Diary",
    description: "La macchina non parte? Scopri cosa possono significare batteria scarica, clic all'avvio, motorino d'avviamento e problemi di carburante o accensione.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-wont-my-car-start" },
      { hreflang: "fr", path: "/fr/blog/voiture-ne-demarre-pas-causes" },
      { hreflang: "de", path: "/de/blog/auto-springt-nicht-an-ursachen" },
      { hreflang: "es", path: "/es/blog/por-que-mi-coche-no-arranca" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-wont-my-car-start" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyWontMyCarStartIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
