import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = "/it/blog/auto-tira-da-un-lato-cause";

const faqs = [
  {
    question: "È pericoloso se l'auto tira da un lato?",
    answer: "Dipende dalla causa e dall'intensità. Una leggera tendenza per pressione o assetto può essere meno urgente, ma va corretta. Se la deviazione è marcata, improvvisa o compare in frenata, potrebbe esserci un guasto a freni o sterzo: fermati in sicurezza e fai controllare la macchina.",
  },
  {
    question: "La pressione delle gomme può far tirare l'auto da un lato?",
    answer: "Sì. Pressioni molto diverse tra destra e sinistra dello stesso asse modificano la resistenza al rotolamento. L'auto può tendere verso la ruota meno gonfia. Controllare e regolare la pressione è un primo passo semplice.",
  },
  {
    question: "Che cos'è la convergenza e perché può far deviare l'auto?",
    answer: "La regolazione dell'assetto imposta gli angoli delle ruote rispetto alla vettura e alla strada. Se gli angoli non rispettano le specifiche, soprattutto la convergenza, possono comparire deviazioni e usura irregolare. Urti, buche e giochi nelle sospensioni possono modificare la geometria.",
  },
  {
    question: "Una pinza freno bloccata può causare la deviazione?",
    answer: "Sì. Una pinza che non rilascia bene le pastiglie può aumentare la resistenza di una ruota, creando una tendenza da quel lato e causando calore o odore insolito. È necessario un controllo professionale dei freni.",
  },
  {
    question: "Perché l'auto tira solo quando freno?",
    answer: "È possibile che una ruota freni più dell'altra per una pinza, pastiglie, dischi o un guasto idraulico. Possono contribuire gomme e sospensioni. Poiché la frenata è coinvolta, il controllo è urgente rispetto a una lieve deviazione in marcia.",
  },
  {
    question: "La pendenza della strada può far tirare l'auto?",
    answer: "Sì. La carreggiata spesso ha una lieve pendenza laterale per smaltire l'acqua. Può indurre una tendenza modesta verso il bordo, ma non spiega una forte deviazione o un'auto che tira durante la frenata su strade differenti.",
  },
  {
    question: "Come registro convergenze e controlli degli pneumatici?",
    answer: "Segna data, chilometraggio, cambi o inversioni delle gomme, convergenza effettuata, componenti sostituiti e momento in cui è comparsa la deviazione. CarCare Diary consente di associare note agli interventi nello storico di ogni auto.",
  },
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: "Auto che tira da un lato",
  hero: {
    category: "Problemi e diagnosi",
    readTime: "5 min di lettura",
    title: "Perché l'auto tira da un lato?",
    lede: "Se l'auto tende a spostarsi da un lato anche quando cerchi di mantenere una traiettoria rettilinea, le cause possibili includono pressione diversa tra le gomme, convergenza fuori specifica, usura irregolare o problemi a freni e sospensioni. **Conta molto quando succede:** una deviazione evidente durante la frenata può essere più pericolosa di una lieve tendenza durante la marcia.",
  },
  shortAnswer: {
    label: "In breve",
    body: "Tra i motivi più comuni ci sono **pressione non uniforme, assetto ruote scorretto, consumo differente degli pneumatici, pinza freno bloccata o danni a ruota e sospensioni**. Inizia dal controllo della pressione a freddo. Se l'auto tira con forza quando freni, fai controllare il veicolo con urgenza.",
  },
  blocks: [
    {
      type: "callout",
      tone: "danger",
      title: "Sicurezza",
      body: "Questa guida descrive possibili cause, **non una diagnosi**. Se la deviazione è **improvvisa, forte, peggiora** o interferisce con frenata e sterzo, **fermati dove è sicuro e non proseguire senza una verifica**. Una **deviazione marcata durante la frenata** è un problema di sicurezza: non continuare a usare l'auto normalmente. CarCare Diary registra gli interventi, non diagnostica i guasti.",
    },
    { type: "heading", text: "Quando la deviazione richiede un controllo urgente" },
    { type: "paragraph", text: "Non continuare a utilizzare normalmente l'auto e richiedi un'ispezione tempestiva se noti:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Deviazione **improvvisa, forte o in peggioramento** durante la marcia.",
        "L'auto tira a destra o a sinistra **quando premi il freno**.",
        "Sterzo instabile, meno preciso o che richiede correzioni continue e faticose.",
        "Odore di surriscaldamento, ruota molto calda o rumori anomali in frenata.",
        "Spia dei freni accesa o pedale con consistenza diversa dal solito.",
      ],
    },
    { type: "primaryCta" },
    { type: "heading", text: "Se l'auto tira da un lato mentre procede, senza frenare" },
    { type: "subheading", text: "Pressione differente sullo stesso asse" },
    { type: "paragraph", text: "Una gomma molto meno gonfia offre maggiore resistenza al rotolamento e l'auto può tendere da quel lato. Misura la pressione a freddo in base all'etichetta del veicolo." },
    { type: "subheading", text: "Convergenza o assetto fuori tolleranza" },
    { type: "paragraph", text: "Gli angoli di convergenza e campanatura possono modificarsi dopo urti contro buche o marciapiedi e per l'usura dei componenti. Spesso compaiono anche usure anomale." },
    { type: "subheading", text: "Battistrada consumato in modo diverso" },
    { type: "paragraph", text: "Gomme con usura o caratteristiche molto differenti possono rendere meno uniforme il comportamento direzionale." },
    { type: "subheading", text: "Pneumatico o cerchio danneggiato" },
    { type: "paragraph", text: "Deformazioni, rigonfiamenti o danni interni possono causare deriva e vibrazioni." },
    { type: "subheading", text: "Giunti o componenti sterzo/sospensione usurati" },
    { type: "paragraph", text: "Testine, boccole, bracci e altre parti con gioco possono rendere la traiettoria instabile." },
    { type: "subheading", text: "Pendenza trasversale della strada" },
    { type: "paragraph", text: "Molte carreggiate sono inclinate per far defluire l'acqua. Una lieve tendenza verso la pendenza non prova da sola un guasto. Non eseguire prove pericolose nel traffico e non lasciare il volante per «verificare» la deriva." },
    { type: "heading", text: "Se l'auto tira da un lato quando freni" },
    { type: "subheading", text: "Pinza freno bloccata" },
    { type: "paragraph", text: "Può mantenere la pastiglia in contatto con il disco o applicare una forza diversa su una ruota. Talvolta si sente odore di surriscaldamento." },
    { type: "subheading", text: "Forza frenante non uniforme" },
    { type: "paragraph", text: "Problemi a pastiglie, dischi, tubazioni o impianto idraulico possono far frenare di più una ruota." },
    { type: "subheading", text: "Pneumatici o sospensioni difettosi" },
    { type: "paragraph", text: "Differenze di aderenza o giochi possono emergere soprattutto in frenata." },
    { type: "paragraph", text: "**Una deviazione marcata durante la frenata è un problema di sicurezza.** Non continuare a usarla normalmente: richiedi un'ispezione." },
    { type: "heading", text: "Cosa controllare per prima cosa" },
    {
      type: "list",
      variant: "steps",
      items: [
        "Misura la pressione di tutte e quattro le gomme **a freddo**.",
        "Osserva differenze di usura, tagli, deformazioni o rigonfiamenti.",
        "Ricorda se il problema è comparso dopo una buca, un urto o il cambio gomme.",
        "Annota se tira durante la marcia, in accelerazione o solo frenando. Non fare test rischiosi nel traffico.",
        "Verifica quando è stata fatta l'ultima convergenza e se sono stati sostituiti freni o componenti delle sospensioni.",
      ],
    },
    { type: "heading", text: "Cosa può rivelare lo storico di manutenzione" },
    { type: "paragraph", text: "Prima di andare in officina, verifica:" },
    {
      type: "list",
      variant: "bullet",
      items: [
        "Date e chilometri delle convergenze.",
        "Inversioni e sostituzioni delle gomme.",
        "Lavori ai freni.",
        "Interventi alle sospensioni.",
        "Urti documentati.",
      ],
    },
    { type: "paragraph", text: "Se il difetto nasce poco dopo una riparazione, questa informazione può aiutare il controllo." },
    { type: "heading", text: "Come registrare convergenza e lavori alle ruote" },
    { type: "paragraph", text: "In CarCare Diary puoi annotare convergenza, sostituzione gomme, lavori ai freni e riparazioni delle sospensioni con data, chilometraggio e note sui sintomi. Puoi così riferire al meccanico da quando l'auto si comporta diversamente." },
    {
      type: "links",
      intro: "Guide correlate:",
      links: [
        { label: "Quando fare la convergenza", href: "/it/blog/quando-fare-convergenza-auto" },
        { label: "Usura irregolare degli pneumatici", href: "/it/blog/usura-irregolare-pneumatici-cause" },
        { label: "Quando controllare la pressione", href: "/it/blog/quando-controllare-pressione-pneumatici" },
        { label: "Perché vibra il volante", href: "/it/blog/perche-volante-auto-vibra" },
      ],
    },
  ],
  faqHeading: "Domande frequenti",
  faqs: [...faqs],
  ctaSlug: "auto-tira-da-un-lato-cause",
  cta: {
    kind: "symptom",
    headline: "Tieni traccia di convergenza e controlli alle gomme",
    endHeadline: "Storico di sterzo, freni e sospensioni sempre disponibile",
    image: "log",
    subtitle: "Conserva pressione, convergenza e anomalie di sterzo.",
    endSubtitle: "Registra ogni controllo con data, chilometraggio e note in CarCare Diary.",
    imageAlt: "Schermata CarCare Diary per aggiungere un intervento di manutenzione",
  },
  seo: {
    title: "Auto che tira da un lato: le cause | CarCare Diary",
    description: "Se l'auto tira a destra o a sinistra, scopri le possibili cause: pressione gomme, convergenza, usura, freni e sospensioni.",
    path: PATH,
    ogType: "article",
    lang: "it",
    ogLocale: "it_IT",
    alternates: [
      { hreflang: "en", path: "/blog/why-is-my-car-pulling-to-one-side" },
      { hreflang: "fr", path: "/fr/blog/voiture-tire-droite-gauche-causes" },
      { hreflang: "de", path: "/de/blog/auto-zieht-zur-seite-ursachen" },
      { hreflang: "es", path: "/es/blog/coche-se-desvia-hacia-un-lado" },
      { hreflang: "it", path: PATH },
      { hreflang: "x-default", path: "/blog/why-is-my-car-pulling-to-one-side" },
    ],
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
  },
};

export const whyIsMyCarPullingToOneSideIt: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, `${SITE_URL}${PATH}`),
  },
};
