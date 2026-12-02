import type { LucideIcon } from "lucide-react";
import {
  Smartphone,
  ClipboardCheck,
  Bell,
  Share2,
  Car,
  Wrench,
  History,
  TrendingUp,
  ShieldCheck,
  FolderOpen,
  Building2,
  BarChart3,
  Gauge,
} from "lucide-react";

export type LandingLocale = "en" | "fr" | "de" | "es" | "it";

export type LandingFaqItem = { question: string; answer: string };

type FeatureCard = { icon: LucideIcon; title: string; description: string };

type ShowcaseRow = {
  title: string;
  description: string;
  alt: string;
};

type HowStep = {
  number: string;
  title: string;
  description: string;
};

type ValueCard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type LandingStrings = {
  seoJsonLd: {
    softwareAppDescription: string;
  };
  hero: {
    eyebrow: string;
    titleLine: string;
    titleAccent: string;
    body: string;
    subline: string;
    heroImageAlt: string;
  };
  trustBar: {
    signals: readonly { icon: LucideIcon; text: string }[];
  };
  features: {
    eyebrow: string;
    headingLine: string;
    headingAccent: string;
    intro: string;
    items: readonly FeatureCard[];
    footerPrefix: string;
    linkTracker: string;
    linkGuides: string;
  };
  appShowcase: {
    eyebrow: string;
    headingLine: string;
    headingAccent: string;
    intro: string;
    rows: readonly ShowcaseRow[];
  };
  howItWorks: {
    eyebrow: string;
    headingLine: string;
    headingAccent: string;
    intro: string;
    steps: readonly HowStep[];
    stepLabel: (n: string) => string;
  };
  valueSection: {
    eyebrow: string;
    headingLine: string;
    headingAccent: string;
    intro: string;
    values: readonly ValueCard[];
  };
  businessSection: {
    eyebrow: string;
    heading: string;
    body: string;
    points: readonly { icon: LucideIcon; text: string }[];
    ctaLabel: string;
    ctaTo: string;
  };
  landingFaq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly LandingFaqItem[];
  };
  downloadCta: {
    eyebrow: string;
    headingLine: string;
    headingAccent: string;
    body: string;
    link1: { label: string; to: string };
    link2: { label: string; to: string };
    link3: { label: string; to: string };
  };
};

const trustIcons = [Smartphone, ClipboardCheck, Bell, Share2, Car] as const;

export const landingStrings: Record<LandingLocale, LandingStrings> = {
  en: {
    seoJsonLd: {
      softwareAppDescription:
        "Car maintenance tracker app. Log services, track mileage, get reminders, and share your vehicle's maintenance history.",
    },
    hero: {
      eyebrow: "Car Maintenance Tracker App",
      titleLine: "Track Car Maintenance And Service History",
      titleAccent: "In One App",
      body:
        "CarCare Diary is a free car maintenance tracker for iPhone and Android. Log every service, monitor your mileage, get reminders when maintenance is due, and share your vehicle's complete service history.",
      subline: "Free for iPhone & Android",
      heroImageAlt:
        "CarCare Diary car maintenance tracker app showing vehicle service log and mileage tracking",
    },
    trustBar: {
      signals: [
        { icon: trustIcons[0], text: "Built for iPhone & Android" },
        { icon: trustIcons[1], text: "Complete Service Log" },
        { icon: trustIcons[2], text: "Smart Reminders" },
        { icon: trustIcons[3], text: "Shareable Records" },
        { icon: trustIcons[4], text: "Multi-Vehicle Support" },
      ],
    },
    features: {
      eyebrow: "Features",
      headingLine: "Everything You Need To",
      headingAccent: "Track Car Maintenance",
      intro:
        "A complete vehicle maintenance log with service reminders, mileage tracking, and a shareable history - built for everyday car owners.",
      items: [
        {
          icon: Wrench,
          title: "Service Log",
          description:
            "Log oil changes, brake work, filter replacements, and every other service your car needs. Each entry captures date, mileage, and notes.",
        },
        {
          icon: Bell,
          title: "Service Reminders",
          description:
            "Get notified when maintenance is coming due. Reminders are calculated from your service log, current mileage, and recommended intervals.",
        },
        {
          icon: Gauge,
          title: "Mileage Tracker",
          description:
            "Keep your odometer up to date so service schedules and reminders stay accurate as you drive.",
        },
        {
          icon: Car,
          title: "Vehicle Profile",
          description:
            "Store your car's make, model, year, fuel type, and photo in one place. Your vehicle's identity at a glance.",
        },
        {
          icon: History,
          title: "Maintenance History",
          description:
            "Build a complete, organized record of every service your car has received. Filter by category and review anytime.",
        },
        {
          icon: Share2,
          title: "Shareable Records",
          description:
            "Generate a public link to your vehicle's full service history. Useful when selling your car or visiting a mechanic.",
        },
      ],
      footerPrefix: "Want to learn more?",
      linkTracker: "See how CarCare Diary works as a car maintenance tracker",
      linkGuides: "Browse the maintenance guides",
    },
    appShowcase: {
      eyebrow: "Inside The App",
      headingLine: "Your Car's Maintenance Diary,",
      headingAccent: "Always Up To Date",
      intro:
        "A clear, organized view of every service, reminder, and record - designed to make car maintenance simple.",
      rows: [
        {
          title: "Know Exactly What's Due",
          description:
            "See your vehicle's full maintenance status at a glance. Upcoming services, current mileage, spending summary, and every maintenance category - all in one view.",
          alt: "CarCare Diary vehicle dashboard showing maintenance status, mileage, and service categories",
        },
        {
          title: "Never Miss A Service Again",
          description:
            "Color-coded status shows what's due soon, what's coming up, and what's overdue. Stay ahead of every oil change, filter replacement, and scheduled inspection.",
          alt: "CarCare Diary service reminders showing due and overdue maintenance items",
        },
        {
          title: "Understand Your Maintenance Costs",
          description:
            "See how much you spend on car upkeep month by month. Track which categories cost the most and spot trends in your vehicle's maintenance spending.",
          alt: "CarCare Diary maintenance spending analytics with monthly chart and category breakdown",
        },
        {
          title: "Share Your Car's Full Service History",
          description:
            "When it's time to sell, generate a public link to your vehicle's complete maintenance record. Buyers can see every logged service, building trust and supporting your asking price.",
          alt: "CarCare Diary shareable vehicle service history page opened in a mobile browser",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How It Works",
      headingLine: "Start Tracking Maintenance",
      headingAccent: "In Minutes",
      intro:
        "Getting started is quick. Three steps and your car's maintenance diary is up and running.",
      stepLabel: (n) => `STEP ${n}`,
      steps: [
        {
          number: "01",
          title: "Add Your Car",
          description:
            "Set up your vehicle with a photo and basic details. Takes under a minute.",
        },
        {
          number: "02",
          title: "Log Each Service",
          description:
            "Record maintenance with date, mileage, and notes. Your car's service history builds over time.",
        },
        {
          number: "03",
          title: "Stay On Track",
          description:
            "Get reminders when services are due. Share your vehicle's record anytime with a single link.",
        },
      ],
    },
    valueSection: {
      eyebrow: "Why It Matters",
      headingLine: "What You Get From Keeping",
      headingAccent: "Proper Maintenance Records",
      intro:
        "A complete service log protects your car's resale value, keeps you ahead of maintenance, and gives you one reliable place for every record.",
      values: [
        {
          icon: TrendingUp,
          title: "Protect Your Resale Value",
          description:
            "A complete maintenance record shows buyers your car has been properly cared for. Documented vehicles sell faster and for more.",
        },
        {
          icon: ShieldCheck,
          title: "Never Forget A Service",
          description:
            "Missed maintenance leads to bigger problems. Reminders and a clear due status help you stay ahead of every oil change, filter, and inspection.",
        },
        {
          icon: FolderOpen,
          title: "All Your Records In One Place",
          description:
            "No more lost receipts or scattered notes. Every service is logged, organized by category, and always accessible from your phone.",
        },
      ],
    },
    businessSection: {
      eyebrow: "Multiple Vehicles?",
      heading: "Also Built For Households And Small Fleets",
      body:
        "Whether you have two cars in the driveway or a small business fleet, CarCare Diary supports multiple vehicles under a single account.",
      points: [
        { icon: Car, text: "Track maintenance for every vehicle under one account" },
        {
          icon: BarChart3,
          text: "Monitor spending across your entire fleet",
        },
        {
          icon: Building2,
          text: "Keep organized service records for each vehicle",
        },
      ],
      ctaLabel: "Learn more about CarCare Diary for Business",
      ctaTo: "/business",
    },
    landingFaq: {
      eyebrow: "FAQ",
      heading: "Frequently Asked Questions About CarCare Diary",
      intro: "Common questions about the CarCare Diary car maintenance tracker app.",
      items: [
        {
          question: "What Is CarCare Diary?",
          answer:
            "CarCare Diary is a car maintenance tracker app for iPhone and Android. It helps you log every service, track mileage, get reminders when maintenance is due, and keep a complete vehicle service history you can share.",
        },
        {
          question: "Is CarCare Diary Free To Use?",
          answer:
            "Yes. CarCare Diary is free for one vehicle with full access to the service log, mileage tracking, reminders, and shareable history. A Pro plan is available if you need to track multiple vehicles.",
        },
        {
          question: "What Kind Of Maintenance Can I Track?",
          answer:
            "You can log any type of car maintenance - oil changes, brake pads, filters, spark plugs, tire rotations, fluid changes, inspections, battery replacements, and more. Each entry includes date, mileage, specifications, and notes.",
        },
        {
          question: "How Do Service Reminders Work?",
          answer:
            "CarCare Diary calculates when services are coming due based on your maintenance log, current mileage, and recommended service intervals. You see a clear due status for each maintenance type and get notified when it's time to act.",
        },
        {
          question: "Can I Share My Car's Maintenance History?",
          answer:
            "Yes. You can generate a public link to your vehicle's full service record. This is especially useful when selling your car - buyers can review every logged service, which builds trust and supports your asking price.",
        },
        {
          question: "Does CarCare Diary Support Multiple Vehicles?",
          answer:
            "The free plan covers one vehicle. If you have more than one car - or manage a small fleet - the Pro plan lets you track multiple vehicles under a single account, each with its own service log and reminders.",
        },
        {
          question: "Is CarCare Diary Available For iPhone And Android?",
          answer:
            "CarCare Diary is available for both iPhone and Android. You can download it for free on the App Store and Google Play.",
        },
        {
          question: "How Does A Maintenance Log Help When Selling My Car?",
          answer:
            "A complete service history shows potential buyers that your vehicle has been regularly maintained. With CarCare Diary, you can share a public link to your car's full maintenance record, making the sale process more transparent and increasing buyer confidence.",
        },
      ],
    },
    downloadCta: {
      eyebrow: "Get The App",
      headingLine: "Start Tracking Your Car's Maintenance",
      headingAccent: "Today",
      body:
        "CarCare Diary is a free car maintenance tracker for iPhone and Android. Log services, track mileage, get reminders, and share your vehicle's complete service history.",
      link1: { label: "Car maintenance tracker", to: "/car-maintenance-tracker" },
      link2: { label: "Car service history", to: "/car-service-history" },
      link3: { label: "Vehicle maintenance log", to: "/vehicle-maintenance-log" },
    },
  },
  fr: {
    seoJsonLd: {
      softwareAppDescription:
        "Application de suivi d'entretien automobile avec carnet numérique, kilométrage, rappels et historique partageable.",
    },
    hero: {
      eyebrow: "Application de suivi d'entretien automobile",
      titleLine: "Suivez l'entretien et l'historique de votre voiture",
      titleAccent: "dans une seule application",
      body:
        "CarCare Diary est une application gratuite pour iPhone et Android qui vous aide à consigner les entretiens et réparations, suivre le kilométrage, consulter les prochaines échéances et partager l'historique d'entretien de votre véhicule.",
      subline: "Téléchargement gratuit sur iPhone et Android",
      heroImageAlt:
        "Application CarCare Diary affichant le carnet d'entretien et le suivi du kilométrage d'une voiture",
    },
    trustBar: {
      signals: [
        { icon: trustIcons[0], text: "Disponible sur iPhone et Android" },
        { icon: trustIcons[1], text: "Carnet d'entretien organisé" },
        { icon: trustIcons[2], text: "Rappels d'entretien" },
        { icon: trustIcons[3], text: "Historique partageable" },
        { icon: trustIcons[4], text: "Gestion de plusieurs véhicules" },
      ],
    },
    features: {
      eyebrow: "Fonctionnalités",
      headingLine: "Tout pour",
      headingAccent: "suivre l'entretien de votre voiture",
      intro:
        "Un carnet d'entretien numérique avec rappels, suivi du kilométrage et historique partageable, conçu pour les automobilistes au quotidien.",
      items: [
        {
          icon: Wrench,
          title: "Carnet d'entretien",
          description:
            "Consignez les vidanges, interventions sur les freins, changements de filtres et autres opérations. Ajoutez une date, le kilométrage et vos notes.",
        },
        {
          icon: Bell,
          title: "Rappels d'entretien",
          description:
            "Consultez les prochaines échéances calculées à partir de vos interventions, du kilométrage saisi et des intervalles d'entretien. Activez les notifications si vous souhaitez recevoir des alertes.",
        },
        {
          icon: Gauge,
          title: "Suivi du kilométrage",
          description:
            "Mettez régulièrement à jour le compteur kilométrique pour garder des échéances d'entretien pertinentes.",
        },
        {
          icon: Car,
          title: "Fiche du véhicule",
          description:
            "Retrouvez la marque, le modèle, l'année, la motorisation et la photo de votre voiture au même endroit.",
        },
        {
          icon: History,
          title: "Historique des interventions",
          description:
            "Constituez un historique organisé des entretiens que vous enregistrez. Parcourez-le par catégorie.",
        },
        {
          icon: Share2,
          title: "Historique partageable",
          description:
            "Créez un lien public en lecture seule vers les interventions enregistrées. Pratique pour une vente ou un rendez-vous au garage.",
        },
      ],
      footerPrefix: "Vous voulez en savoir plus ?",
      linkTracker: "Découvrir le suivi d'entretien CarCare Diary",
      linkGuides: "Consulter les guides d'entretien",
    },
    appShowcase: {
      eyebrow: "Dans l'application",
      headingLine: "Le carnet d'entretien de votre voiture,",
      headingAccent: "toujours à jour",
      intro:
        "Une vue claire des interventions, échéances et informations utiles, pour simplifier le suivi de votre véhicule.",
      rows: [
        {
          title: "Voyez les prochaines échéances",
          description:
            "Retrouvez l'état de l'entretien du véhicule, le kilométrage actuel et les catégories de maintenance en un coup d'œil. Des informations sur les dépenses sont disponibles selon votre abonnement.",
          alt: "Tableau de bord CarCare Diary avec les catégories d'entretien et le kilométrage",
        },
        {
          title: "Repérez les entretiens à prévoir",
          description:
            "Les statuts distinguent les échéances à venir, proches ou dépassées, selon les informations enregistrées.",
          alt: "Statuts des rappels d'entretien dans CarCare Diary",
        },
        {
          title: "Comprenez vos dépenses d'entretien",
          description:
            "Avec les fonctionnalités payantes correspondantes, consultez les dépenses par mois et par catégorie pour mieux suivre le budget automobile.",
          alt: "Analyses des dépenses d'entretien CarCare Diary",
        },
        {
          title: "Partagez l'historique du véhicule",
          description:
            "Au moment de vendre, transmettez un lien vers les interventions consignées. L'acheteur peut consulter les informations partagées dans son navigateur.",
          alt: "Historique d'entretien partagé dans un navigateur mobile",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Comment ça marche",
      headingLine: "Suivez les entretiens",
      headingAccent: "en quelques étapes",
      intro: "Ajoutez votre voiture, consignez vos interventions et consultez les prochaines échéances.",
      stepLabel: (n) => `ÉTAPE ${n}`,
      steps: [
        {
          number: "01",
          title: "Ajoutez votre voiture",
          description:
            "Créez la fiche du véhicule avec les informations de base et, si vous le souhaitez, une photo.",
        },
        {
          number: "02",
          title: "Enregistrez chaque entretien",
          description:
            "Ajoutez la date, le kilométrage quand il est pertinent, et vos notes. L'historique se construit au fil des interventions.",
        },
        {
          number: "03",
          title: "Gardez le cap",
          description:
            "Consultez les prochaines échéances et partagez l'historique du véhicule quand vous en avez besoin.",
        },
      ],
    },
    valueSection: {
      eyebrow: "Pourquoi c'est utile",
      headingLine: "Les avantages d'un",
      headingAccent: "historique d'entretien bien tenu",
      intro:
        "Conserver les informations d'entretien permet de mieux anticiper les interventions et de présenter un historique clair lors de la vente.",
      values: [
        {
          icon: TrendingUp,
          title: "Valorisez l'entretien de votre voiture",
          description:
            "Un historique documenté rassure les acheteurs potentiels et permet d'expliquer les travaux déjà effectués, sans garantir un prix de vente supérieur.",
        },
        {
          icon: ShieldCheck,
          title: "Évitez les oublis",
          description:
            "Les échéances et rappels vous aident à anticiper les vidanges, remplacements de filtres et contrôles réguliers.",
        },
        {
          icon: FolderOpen,
          title: "Regroupez vos informations",
          description:
            "Retrouvez les interventions et les notes par catégorie, sans chercher parmi différents messages et carnets.",
        },
      ],
    },
    businessSection: {
      eyebrow: "Plusieurs véhicules ?",
      heading: "Aussi adapté aux foyers et aux petites flottes",
      body:
        "Que vous ayez deux voitures à la maison ou quelques véhicules professionnels, CarCare Diary permet de suivre plusieurs véhicules depuis un même compte, selon votre abonnement.",
      points: [
        { icon: Car, text: "Suivez l'entretien de chaque véhicule depuis un seul compte." },
        {
          icon: BarChart3,
          text: "Consultez les dépenses de l'ensemble de votre flotte avec les fonctionnalités Pro correspondantes.",
        },
        { icon: Building2, text: "Conservez un historique d'entretien distinct pour chaque véhicule." },
      ],
      ctaLabel: "Découvrir CarCare Diary pour les professionnels",
      ctaTo: "/fr/gestion-entretien-flotte",
    },
    landingFaq: {
      eyebrow: "FAQ",
      heading: "Questions fréquentes sur CarCare Diary",
      intro: "Retrouvez les réponses aux questions les plus courantes sur l'application de suivi d'entretien.",
      items: [
        {
          question: "Qu'est-ce que CarCare Diary ?",
          answer:
            "CarCare Diary est une application pour iPhone et Android qui permet d'enregistrer les entretiens et réparations de votre voiture, de suivre son kilométrage, de consulter les échéances et de partager son historique d'entretien.",
        },
        {
          question: "CarCare Diary est-elle gratuite ?",
          answer:
            "Oui. La formule gratuite permet de suivre un véhicule avec un carnet d'entretien, le kilométrage, les rappels et le partage de l'historique des interventions. La formule Base permet de gérer jusqu'à trois véhicules ; Pro s'adresse notamment à ceux qui en ont davantage.",
        },
        {
          question: "Quels entretiens peut-on enregistrer ?",
          answer:
            "Vidanges, freins, filtres, bougies, permutation des pneus, liquides, contrôles, batterie et autres réparations. Vous pouvez préciser la date, le kilométrage quand il s'applique, les références et vos notes.",
        },
        {
          question: "Comment fonctionnent les rappels d'entretien ?",
          answer:
            "L'application calcule les échéances à partir des interventions consignées, du kilométrage que vous saisissez et des intervalles configurés. Vous pouvez consulter le statut de chaque entretien et recevoir des notifications si elles sont activées et autorisées.",
        },
        {
          question: "Peut-on partager l'historique d'entretien ?",
          answer:
            "Oui. Un lien public en lecture seule permet à un acheteur ou à un mécanicien de consulter les entretiens enregistrés et les informations partagées, sans compte CarCare Diary.",
        },
        {
          question: "Peut-on suivre plusieurs voitures ?",
          answer:
            "Oui. La formule gratuite couvre un véhicule, Base jusqu'à trois, et Pro davantage. Chaque voiture dispose de ses propres interventions, kilométrage et échéances.",
        },
        {
          question: "L'application existe-t-elle sur iPhone et Android ?",
          answer: "Oui. CarCare Diary est téléchargeable gratuitement sur l'App Store et Google Play.",
        },
        {
          question: "À quoi sert l'historique lors de la vente ?",
          answer:
            "Il permet de montrer les interventions consignées avec leurs dates et les kilométrages disponibles. Un lien partageable facilite les échanges avec les acheteurs et rend les informations plus transparentes.",
        },
      ],
    },
    downloadCta: {
      eyebrow: "Télécharger l'application",
      headingLine: "Commencez à suivre l'entretien de votre voiture",
      headingAccent: "dès aujourd'hui",
      body:
        "Téléchargez CarCare Diary sur iPhone ou Android pour consigner les interventions, suivre le kilométrage, anticiper les échéances et partager l'historique de votre véhicule.",
      link1: { label: "Suivi d'entretien", to: "/fr/suivi-entretien-voiture" },
      link2: { label: "Historique d'entretien", to: "/fr/historique-entretien-voiture" },
      link3: { label: "Carnet d'entretien numérique", to: "/fr/carnet-entretien-voiture" },
    },
  },
  de: {
    seoJsonLd: {
      softwareAppDescription:
        "App für Autowartung und Servicehistorie. Wartungen erfassen, Kilometerstand verfolgen, Erinnerungen erhalten und die Fahrzeughistorie teilen.",
    },
    hero: {
      eyebrow: "App für Autowartung",
      titleLine: "Autowartung und Servicehistorie",
      titleAccent: "in einer App verwalten",
      body:
        "CarCare Diary ist eine kostenlose Autowartung-App für iPhone und Android. Erfasse jede Wartung, behalte den Kilometerstand im Blick, lass dich an fällige Arbeiten erinnern und teile die Servicehistorie deines Fahrzeugs.",
      subline: "Kostenlos für iPhone und Android",
      heroImageAlt:
        "CarCare Diary Autowartung-App mit Serviceprotokoll und Kilometerstand",
    },
    trustBar: {
      signals: [
        { icon: trustIcons[0], text: "Für iPhone und Android" },
        { icon: trustIcons[1], text: "Vollständiges Serviceprotokoll" },
        { icon: trustIcons[2], text: "Intelligente Erinnerungen" },
        { icon: trustIcons[3], text: "Teilbare Fahrzeughistorie" },
        { icon: trustIcons[4], text: "Mehrere Fahrzeuge verwalten" },
      ],
    },
    features: {
      eyebrow: "Funktionen",
      headingLine: "Alles, was du für die",
      headingAccent: "Autowartung brauchst",
      intro:
        "Wartungseinträge, Erinnerungen, Kilometerstand und eine teilbare Fahrzeughistorie - übersichtlich an einem Ort. Für alle, die ihr Auto einfach im Blick behalten möchten.",
      items: [
        {
          icon: Wrench,
          title: "Serviceprotokoll",
          description:
            "Halte Ölwechsel, Bremsenarbeiten, Filterwechsel und alle weiteren Wartungen fest. Jeder Eintrag enthält Datum, Kilometerstand und Notizen.",
        },
        {
          icon: Bell,
          title: "Wartungserinnerungen",
          description:
            "Sieh, welche Arbeiten bald anstehen. CarCare Diary berechnet die Fälligkeit anhand deiner Einträge, des aktuellen Kilometerstands und der Wartungsintervalle.",
        },
        {
          icon: Gauge,
          title: "Kilometerstand",
          description:
            "Aktualisiere den Tachostand, damit Wartungspläne und Erinnerungen auch bei veränderter Fahrleistung stimmen.",
        },
        {
          icon: Car,
          title: "Fahrzeugprofil",
          description:
            "Speichere Marke, Modell, Baujahr, Kraftstoffart und Foto deines Autos an einem Ort.",
        },
        {
          icon: History,
          title: "Wartungshistorie",
          description:
            "Erstelle eine chronologische Übersicht aller Wartungen. Filtere nach Kategorien und sieh jederzeit nach, was erledigt wurde.",
        },
        {
          icon: Share2,
          title: "Teilbare Einträge",
          description:
            "Erstelle einen öffentlichen Link zur erfassten Servicehistorie deines Autos. Praktisch beim Verkauf oder beim Werkstatttermin.",
        },
      ],
      footerPrefix: "Mehr erfahren?",
      linkTracker: "So funktioniert die Autowartung-App",
      linkGuides: "Wartungsratgeber lesen",
    },
    appShowcase: {
      eyebrow: "Einblick in die App",
      headingLine: "Das Wartungstagebuch für dein Auto",
      headingAccent: "immer auf dem neuesten Stand",
      intro:
        "Alle Einträge, Erinnerungen und Fahrzeugdaten übersichtlich an einem Ort - damit Autowartung unkompliziert bleibt.",
      rows: [
        {
          title: "Auf einen Blick sehen, was ansteht",
          description:
            "Sieh den Wartungsstatus deines Autos auf einen Blick: bevorstehende Arbeiten, Kilometerstand, Ausgabenübersicht und alle Wartungskategorien.",
          alt: "Fahrzeugübersicht in CarCare Diary mit Wartungsstatus, Kilometerstand und Servicekategorien",
        },
        {
          title: "Keine Wartung mehr übersehen",
          description:
            "Farbliche Statusanzeigen zeigen, welche Arbeiten bald fällig oder bereits überfällig sind. So behältst du Ölwechsel, Filterwechsel und Inspektionen im Blick.",
          alt: "Wartungserinnerungen in CarCare Diary mit fälligen und überfälligen Arbeiten",
        },
        {
          title: "Wartungskosten besser verstehen",
          description:
            "Vergleiche deine Wartungsausgaben von Monat zu Monat. Erkenne, welche Kategorien besonders teuer sind und wie sich die Kosten entwickeln.",
          alt: "Ausgabenanalyse in CarCare Diary mit Monatsdiagramm und Kategorien",
        },
        {
          title: "Die gesamte Servicehistorie teilen",
          description:
            "Wenn du dein Auto verkaufen möchtest, kannst du einen öffentlichen Link zur erfassten Wartungshistorie erstellen. Interessenten sehen die dokumentierten Arbeiten und können sich leichter ein Bild machen.",
          alt: "Geteilte Fahrzeughistorie von CarCare Diary im mobilen Browser",
        },
      ],
    },
    howItWorks: {
      eyebrow: "So funktioniert's",
      headingLine: "In wenigen Minuten",
      headingAccent: "mit der Wartungsdokumentation starten",
      intro: "Drei einfache Schritte und dein digitales Wartungstagebuch ist eingerichtet.",
      stepLabel: (n) => `SCHRITT ${n}`,
      steps: [
        {
          number: "01",
          title: "Fahrzeug hinzufügen",
          description:
            "Erstelle ein Fahrzeugprofil mit Foto und den wichtigsten Angaben. Das dauert weniger als eine Minute.",
        },
        {
          number: "02",
          title: "Wartungen eintragen",
          description:
            "Erfasse durchgeführte Arbeiten mit Datum, Kilometerstand und Notizen. Mit jedem Eintrag wächst deine Servicehistorie.",
        },
        {
          number: "03",
          title: "Alles im Blick behalten",
          description:
            "Lass dich an fällige Wartungen erinnern und teile deine Fahrzeughistorie bei Bedarf über einen Link.",
        },
      ],
    },
    valueSection: {
      eyebrow: "Warum es sich lohnt",
      headingLine: "Was eine gut geführte",
      headingAccent: "Wartungshistorie bringt",
      intro:
        "Mit vollständigen Wartungseinträgen kannst du Serviceintervalle besser einhalten, Informationen schnell wiederfinden und den Zustand deines Autos nachvollziehbar dokumentieren.",
      values: [
        {
          icon: TrendingUp,
          title: "Vertrauen beim Wiederverkauf schaffen",
          description:
            "Eine nachvollziehbare Servicehistorie zeigt Interessenten, welche Wartungen dokumentiert wurden. Das kann beim Verkauf Vertrauen schaffen und Fragen reduzieren.",
        },
        {
          icon: ShieldCheck,
          title: "Keine Wartung vergessen",
          description:
            "Versäumte Inspektionen können später teuer werden. Erinnerungen und Fälligkeitsanzeigen helfen dir, rechtzeitig an Ölwechsel, Filter und Prüfungen zu denken.",
        },
        {
          icon: FolderOpen,
          title: "Alle Einträge an einem Ort",
          description:
            "Keine verstreuten Notizen oder verlorenen Zettel mehr: Deine erfassten Wartungen sind nach Kategorien sortiert und auf dem Smartphone verfügbar.",
        },
      ],
    },
    businessSection: {
      eyebrow: "Mehrere Fahrzeuge?",
      heading: "Auch für Familien und kleine Fuhrparks geeignet",
      body:
        "Ob zwei Autos vor der Haustür oder mehrere Firmenfahrzeuge: Mit CarCare Diary verwaltest du mehrere Fahrzeuge in einem Konto.",
      points: [
        { icon: Car, text: "Wartung für alle Fahrzeuge in einem Konto dokumentieren" },
        {
          icon: BarChart3,
          text: "Wartungsausgaben über den Fuhrpark hinweg im Blick behalten",
        },
        { icon: Building2, text: "Für jedes Fahrzeug eine übersichtliche Wartungshistorie führen" },
      ],
      ctaLabel: "Mehr über CarCare Diary für Unternehmen erfahren",
      ctaTo: "/de/fuhrparkmanagement-app",
    },
    landingFaq: {
      eyebrow: "FAQ",
      heading: "Häufige Fragen zu CarCare Diary",
      intro: "Antworten auf häufige Fragen zur Autowartung mit CarCare Diary.",
      items: [
        {
          question: "Was ist CarCare Diary?",
          answer:
            "CarCare Diary ist eine Autowartung-App für iPhone und Android. Du kannst Wartungen erfassen, den Kilometerstand im Blick behalten, Erinnerungen erhalten und eine Servicehistorie führen, die du mit anderen teilen kannst.",
        },
        {
          question: "Ist CarCare Diary kostenlos?",
          answer:
            "Ja. Mit dem kostenlosen Tarif kannst du ein Fahrzeug verwalten und Wartungen, Kilometerstände und Erinnerungen erfassen sowie die Servicehistorie teilen. Für mehrere Fahrzeuge und zusätzliche Funktionen gibt es kostenpflichtige Tarife.",
        },
        {
          question: "Welche Wartungsarbeiten kann ich erfassen?",
          answer:
            "Zum Beispiel Ölwechsel, Bremsbeläge, Filter, Zündkerzen, Reifenwechsel und -rotation, Flüssigkeitswechsel, Inspektionen oder Batteriewechsel. Zu jedem Eintrag kannst du Datum, Kilometerstand, technische Angaben und Notizen speichern.",
        },
        {
          question: "Wie funktionieren die Wartungserinnerungen?",
          answer:
            "CarCare Diary berechnet anstehende Wartungen anhand deiner bisherigen Serviceeinträge, des aktuellen Kilometerstands und der eingestellten Intervalle. Für jede Wartung siehst du den Fälligkeitsstatus und erhältst Erinnerungen, wenn du handeln solltest.",
        },
        {
          question: "Kann ich die Wartungshistorie meines Autos teilen?",
          answer:
            "Ja. Du kannst einen öffentlichen Link zu den freigegebenen Serviceeinträgen deines Fahrzeugs erstellen. Das ist beispielsweise beim Verkauf hilfreich, wenn Interessenten die dokumentierten Wartungen prüfen möchten.",
        },
        {
          question: "Kann ich mehrere Fahrzeuge verwalten?",
          answer:
            "Im kostenlosen Tarif ist ein Fahrzeug enthalten. Base unterstützt bis zu drei Fahrzeuge, Pro weitere Fahrzeuge gemäß den geltenden Tarifgrenzen. Jedes Fahrzeug hat eigene Wartungseinträge und Erinnerungen.",
        },
        {
          question: "Gibt es CarCare Diary für iPhone und Android?",
          answer: "Ja. Du kannst CarCare Diary kostenlos im App Store und bei Google Play herunterladen.",
        },
        {
          question: "Warum ist ein Wartungsprotokoll beim Autoverkauf nützlich?",
          answer:
            "Eine vollständige Dokumentation zeigt, welche Arbeiten am Fahrzeug erfasst wurden. Mit CarCare Diary kannst du die Historie per Link teilen und den Verkaufsprozess transparenter gestalten.",
        },
      ],
    },
    downloadCta: {
      eyebrow: "App herunterladen",
      headingLine: "Wartungen deines Autos",
      headingAccent: "ab heute im Blick behalten",
      body:
        "CarCare Diary ist eine kostenlose App für iPhone und Android. Erfasse Wartungen, aktualisiere den Kilometerstand, erhalte Erinnerungen und teile die Servicehistorie deines Fahrzeugs.",
      link1: { label: "Autowartung-App", to: "/de/autowartung-app" },
      link2: { label: "Wartungshistorie", to: "/de/wartungshistorie-auto" },
      link3: { label: "Wartungsprotokoll", to: "/de/wartungsprotokoll-auto" },
    },
  },
  es: {
    seoJsonLd: {
      softwareAppDescription:
        "Aplicación para registrar el mantenimiento del vehículo, controlar el kilometraje, recibir recordatorios y compartir el historial de revisiones.",
    },
    hero: {
      eyebrow: "App de mantenimiento del coche",
      titleLine: "Controla el mantenimiento y las revisiones de tu coche",
      titleAccent: "desde una sola app",
      body:
        "CarCare Diary es una app gratuita para iPhone y Android que te ayuda a registrar cada revisión, llevar al día el kilometraje, recibir avisos de mantenimiento y compartir el historial de tu vehículo.",
      subline: "Gratis para iPhone y Android",
      heroImageAlt:
        "App CarCare Diary con registro de mantenimiento y seguimiento del kilometraje del coche",
    },
    trustBar: {
      signals: [
        { icon: trustIcons[0], text: "Para iPhone y Android" },
        { icon: trustIcons[1], text: "Registro completo de mantenimiento" },
        { icon: trustIcons[2], text: "Recordatorios inteligentes" },
        { icon: trustIcons[3], text: "Historial para compartir" },
        { icon: trustIcons[4], text: "Gestión de varios vehículos" },
      ],
    },
    features: {
      eyebrow: "Funciones",
      headingLine: "Todo lo que necesitas para",
      headingAccent: "controlar el mantenimiento del coche",
      intro:
        "Un registro de revisiones con recordatorios, kilometraje e historial para compartir. Pensado para quienes quieren cuidar su vehículo sin complicaciones.",
      items: [
        {
          icon: Wrench,
          title: "Registro de mantenimiento",
          description:
            "Anota cambios de aceite, trabajos de frenos, sustituciones de filtros y cualquier otra intervención. Cada entrada incluye fecha, kilometraje y notas.",
        },
        {
          icon: Bell,
          title: "Recordatorios de revisión",
          description:
            "Consulta qué trabajos están próximos a vencer. Los avisos se calculan a partir de tus registros, el kilometraje actual y los intervalos configurados.",
        },
        {
          icon: Gauge,
          title: "Control del kilometraje",
          description:
            "Actualiza el cuentakilómetros para mantener al día los intervalos y avisos de mantenimiento conforme utilizas el coche.",
        },
        {
          icon: Car,
          title: "Ficha del vehículo",
          description:
            "Guarda marca, modelo, año, tipo de combustible y foto en un solo lugar.",
        },
        {
          icon: History,
          title: "Historial de mantenimiento",
          description:
            "Reúne las revisiones realizadas en un historial ordenado. Filtra por categoría y consulta los trabajos anteriores cuando quieras.",
        },
        {
          icon: Share2,
          title: "Historial para compartir",
          description:
            "Genera un enlace público al historial de mantenimiento registrado. Útil al vender el coche o visitar un taller.",
        },
      ],
      footerPrefix: "¿Quieres saber más?",
      linkTracker: "Descubre cómo funciona la app de mantenimiento",
      linkGuides: "Consulta las guías de mantenimiento",
    },
    appShowcase: {
      eyebrow: "Por dentro de la app",
      headingLine: "El diario de mantenimiento de tu coche,",
      headingAccent: "siempre al día",
      intro:
        "Revisiones, avisos e información del vehículo en una vista clara, diseñada para que organizar el mantenimiento sea fácil.",
      rows: [
        {
          title: "Comprueba qué mantenimiento toca",
          description:
            "Consulta de un vistazo el estado del vehículo: próximas revisiones, kilometraje actual, resumen de gastos y categorías de mantenimiento.",
          alt: "Panel de CarCare Diary con estado de mantenimiento, kilometraje y categorías de servicio",
        },
        {
          title: "No te olvides de la próxima revisión",
          description:
            "Los indicadores de colores muestran qué tareas se acercan y cuáles ya están vencidas. Mantén al día cambios de aceite, filtros e inspecciones.",
          alt: "Recordatorios de CarCare Diary con tareas próximas y vencidas",
        },
        {
          title: "Entiende cuánto cuesta mantener tu coche",
          description:
            "Revisa los gastos mes a mes, compara categorías y detecta tendencias de mantenimiento. La analítica de gastos depende del plan contratado.",
          alt: "Analítica de gastos de mantenimiento de CarCare Diary con gráfico mensual y categorías",
        },
        {
          title: "Comparte el historial de mantenimiento",
          description:
            "Cuando quieras vender tu coche, genera un enlace al historial registrado. Los compradores pueden consultar las revisiones documentadas antes de decidir.",
          alt: "Historial de mantenimiento compartido desde CarCare Diary en un navegador móvil",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Cómo funciona",
      headingLine: "Empieza a registrar el mantenimiento",
      headingAccent: "en pocos minutos",
      intro: "Comenzar es sencillo. Con tres pasos tendrás tu diario de mantenimiento listo.",
      stepLabel: (n) => `PASO ${n}`,
      steps: [
        {
          number: "01",
          title: "Añade tu coche",
          description:
            "Crea una ficha con una foto y los datos básicos del vehículo. Solo te llevará un momento.",
        },
        {
          number: "02",
          title: "Registra cada revisión",
          description:
            "Anota el trabajo realizado, la fecha, el kilometraje y las notas. Así irás construyendo tu historial.",
        },
        {
          number: "03",
          title: "Mantén todo al día",
          description:
            "Consulta los recordatorios cuando toque una revisión y comparte el historial mediante un enlace cuando lo necesites.",
        },
      ],
    },
    valueSection: {
      eyebrow: "Por qué importa",
      headingLine: "Ventajas de mantener",
      headingAccent: "un historial de revisiones ordenado",
      intro:
        "Un registro completo facilita el mantenimiento a tiempo, reúne la información en un solo lugar y puede ayudarte al vender el vehículo.",
      values: [
        {
          icon: TrendingUp,
          title: "Genera confianza al vender",
          description:
            "Un historial documentado permite mostrar qué trabajos se han realizado. Puede reducir dudas y ayudar a justificar el precio de venta.",
        },
        {
          icon: ShieldCheck,
          title: "No olvides las revisiones",
          description:
            "Dejar pasar un mantenimiento puede acabar en averías más costosas. Los recordatorios y estados de vencimiento te ayudan a anticiparte.",
        },
        {
          icon: FolderOpen,
          title: "Todos los registros en un sitio",
          description:
            "Olvídate de recibos perdidos y notas dispersas. Tus revisiones quedan organizadas por categoría y disponibles desde el móvil.",
        },
      ],
    },
    businessSection: {
      eyebrow: "¿Varios vehículos?",
      heading: "También para familias y pequeñas flotas",
      body:
        "Tanto si tienes dos coches en casa como varios vehículos de empresa, CarCare Diary permite organizar su mantenimiento desde una misma cuenta.",
      points: [
        { icon: Car, text: "Registra el mantenimiento de cada vehículo en una sola cuenta" },
        {
          icon: BarChart3,
          text: "Consulta los gastos de mantenimiento del conjunto de vehículos (según plan)",
        },
        { icon: Building2, text: "Mantén un historial independiente y ordenado de cada vehículo" },
      ],
      ctaLabel: "Descubre CarCare Diary para empresas",
      ctaTo: "/es/gestion-mantenimiento-flotas",
    },
    landingFaq: {
      eyebrow: "Preguntas frecuentes",
      heading: "Preguntas frecuentes sobre CarCare Diary",
      intro: "Todo lo que necesitas saber sobre la app de mantenimiento de vehículos.",
      items: [
        {
          question: "¿Qué es CarCare Diary?",
          answer:
            "CarCare Diary es una app para iPhone y Android que permite registrar el mantenimiento de tu coche, controlar el kilometraje, recibir avisos de revisiones y crear un historial de servicio que puedes compartir.",
        },
        {
          question: "¿CarCare Diary es gratis?",
          answer:
            "Sí. El plan gratuito permite gestionar un vehículo y utilizar el registro de mantenimiento, el control del kilometraje, los recordatorios y el enlace al historial. Hay planes de pago para varios vehículos y funciones adicionales.",
        },
        {
          question: "¿Qué trabajos de mantenimiento puedo registrar?",
          answer:
            "Cambios de aceite, pastillas de freno, filtros, bujías, rotación y sustitución de neumáticos, líquidos, inspecciones, baterías y mucho más. Cada registro puede incluir fecha, kilometraje, especificaciones y notas.",
        },
        {
          question: "¿Cómo funcionan los recordatorios de mantenimiento?",
          answer:
            "CarCare Diary calcula qué revisiones se aproximan a partir de tu historial, el kilometraje actual y los intervalos configurados. Puedes consultar el estado de cada trabajo y recibir avisos cuando corresponda.",
        },
        {
          question: "¿Puedo compartir el historial de mantenimiento de mi coche?",
          answer:
            "Sí. Puedes generar un enlace público al historial compartible de tu vehículo. Resulta especialmente útil al venderlo, ya que los compradores pueden consultar las revisiones registradas.",
        },
        {
          question: "¿Puedo gestionar varios vehículos?",
          answer:
            "El plan gratuito cubre un vehículo. Base permite hasta tres y Pro permite gestionar más, según el plan vigente. Cada uno tiene su propio registro y recordatorios.",
        },
        {
          question: "¿CarCare Diary está disponible para iPhone y Android?",
          answer: "Sí. Puedes descargar la app gratis desde App Store y Google Play.",
        },
        {
          question: "¿Por qué es útil tener un historial al vender el coche?",
          answer:
            "Un registro de revisiones documenta qué mantenimiento se ha realizado. Con CarCare Diary puedes compartirlo mediante un enlace para que los posibles compradores conozcan mejor el cuidado que ha recibido el vehículo.",
        },
      ],
    },
    downloadCta: {
      eyebrow: "Descarga la app",
      headingLine: "Empieza a controlar el mantenimiento de tu coche",
      headingAccent: "hoy mismo",
      body:
        "CarCare Diary es una app gratuita para iPhone y Android. Registra revisiones, actualiza el kilometraje, recibe recordatorios y comparte el historial de mantenimiento.",
      link1: { label: "App de mantenimiento", to: "/es/app-mantenimiento-coche" },
      link2: { label: "Historial de revisiones", to: "/es/historial-mantenimiento-coche" },
      link3: { label: "Registro de mantenimiento", to: "/es/registro-mantenimiento-vehiculo" },
    },
  },
  it: {
    seoJsonLd: {
      softwareAppDescription:
        "App per registrare la manutenzione dell'auto, aggiornare il chilometraggio, ricevere promemoria e condividere lo storico degli interventi.",
    },
    hero: {
      eyebrow: "App per la manutenzione auto",
      titleLine: "Tieni sotto controllo la manutenzione e i tagliandi della tua auto",
      titleAccent: "in un'unica app",
      body:
        "CarCare Diary è un'app gratuita per iPhone e Android con cui registrare tagliandi e riparazioni, aggiornare il chilometraggio, ricevere promemoria per gli interventi in scadenza e condividere lo storico della manutenzione del veicolo.",
      subline: "Gratis per iPhone e Android",
      heroImageAlt:
        "Schermate di CarCare Diary con registro manutenzione auto e monitoraggio del chilometraggio",
    },
    trustBar: {
      signals: [
        { icon: trustIcons[0], text: "Per iPhone e Android" },
        { icon: trustIcons[1], text: "Registro degli interventi" },
        { icon: trustIcons[2], text: "Promemoria intelligenti" },
        { icon: trustIcons[3], text: "Storico condivisibile" },
        { icon: trustIcons[4], text: "Gestione di più veicoli" },
      ],
    },
    features: {
      eyebrow: "Funzionalità",
      headingLine: "Tutto quello che serve per",
      headingAccent: "gestire la manutenzione auto",
      intro:
        "Un registro ordinato di tagliandi e riparazioni, con promemoria, chilometraggio e storico condivisibile. Pensato per chi vuole prendersi cura della propria auto senza complicazioni.",
      items: [
        {
          icon: Wrench,
          title: "Registro manutenzione",
          description:
            "Annota cambi d'olio, lavori ai freni, sostituzioni dei filtri e qualsiasi altro intervento. Ogni voce riporta data, chilometraggio e note.",
        },
        {
          icon: Bell,
          title: "Promemoria dei tagliandi",
          description:
            "Scopri quando si avvicina il prossimo intervento. I promemoria si basano sugli interventi registrati, sul chilometraggio attuale e sugli intervalli impostati.",
        },
        {
          icon: Gauge,
          title: "Monitoraggio chilometraggio",
          description:
            "Aggiorna il contachilometri per mantenere precisi gli intervalli di manutenzione mentre utilizzi l'auto.",
        },
        {
          icon: Car,
          title: "Scheda del veicolo",
          description:
            "Conserva marca, modello, anno, alimentazione e foto in un unico posto. Tutte le informazioni essenziali a colpo d'occhio.",
        },
        {
          icon: History,
          title: "Storico manutenzione",
          description:
            "Costruisci uno storico ordinato degli interventi effettuati. Filtra per categoria e consulta i lavori precedenti in qualsiasi momento.",
        },
        {
          icon: Share2,
          title: "Storico condivisibile",
          description:
            "Genera un link pubblico alla parte condivisibile dello storico. Utile prima di vendere l'auto o per mostrare i registri a un'officina.",
        },
      ],
      footerPrefix: "Vuoi saperne di più?",
      linkTracker: "Scopri come funziona l'app",
      linkGuides: "Consulta le guide alla manutenzione",
    },
    appShowcase: {
      eyebrow: "Dentro l'app",
      headingLine: "Il diario di manutenzione della tua auto,",
      headingAccent: "sempre aggiornato",
      intro:
        "Interventi, scadenze e informazioni del veicolo in una vista chiara e organizzata, per semplificare la manutenzione di tutti i giorni.",
      rows: [
        {
          title: "Sai sempre cosa controllare",
          description:
            "Consulta a colpo d'occhio lo stato della manutenzione: prossimi interventi, chilometraggio, riepilogo delle spese e categorie di manutenzione. Il riepilogo dei costi dipende dal piano.",
          alt: "Dashboard di CarCare Diary con stato manutenzione, chilometraggio e categorie degli interventi",
        },
        {
          title: "Non perdere il prossimo tagliando",
          description:
            "Gli indicatori colorati distinguono gli interventi in scadenza da quelli già scaduti. Organizza cambi d'olio, filtri e controlli periodici.",
          alt: "Promemoria di CarCare Diary con manutenzioni in scadenza e scadute",
        },
        {
          title: "Capisci quanto spendi per la manutenzione",
          description:
            "Consulta le spese mese per mese, confronta le categorie e individua le tendenze di costo. Le analisi delle spese sono disponibili nei piani che le includono.",
          alt: "Analisi delle spese di manutenzione in CarCare Diary con grafico mensile e categorie",
        },
        {
          title: "Condividi lo storico degli interventi",
          description:
            "Quando vuoi vendere l'auto, crea un link pubblico con gli interventi condivisibili. I potenziali acquirenti possono consultare la manutenzione documentata prima di decidere.",
          alt: "Pagina dello storico manutenzione condiviso di CarCare Diary in un browser mobile",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Come funziona",
      headingLine: "Inizia a registrare la manutenzione",
      headingAccent: "in pochi minuti",
      intro: "Bastano tre semplici passaggi per creare il diario della tua auto.",
      stepLabel: (n) => `PASSAGGIO ${n}`,
      steps: [
        {
          number: "01",
          title: "Aggiungi la tua auto",
          description:
            "Crea la scheda del veicolo con una foto e i dati principali. Richiede pochissimo tempo.",
        },
        {
          number: "02",
          title: "Registra gli interventi",
          description:
            "Inserisci il lavoro eseguito, la data, il chilometraggio e le note. Lo storico cresce con ogni nuova voce.",
        },
        {
          number: "03",
          title: "Rimani aggiornato",
          description:
            "Controlla i promemoria degli interventi in scadenza e condividi lo storico tramite un link quando ne hai bisogno.",
        },
      ],
    },
    valueSection: {
      eyebrow: "Perché è utile",
      headingLine: "I vantaggi di conservare",
      headingAccent: "uno storico manutenzione ordinato",
      intro:
        "Documentare gli interventi aiuta a rispettare le scadenze, ritrovare le informazioni e mostrare come è stata curata l'auto quando arriva il momento di venderla.",
      values: [
        {
          icon: TrendingUp,
          title: "Valorizza la tua auto quando la vendi",
          description:
            "Uno storico documentato mostra i lavori effettuati, può ridurre i dubbi di chi acquista e aiutarti a motivare il prezzo richiesto.",
        },
        {
          icon: ShieldCheck,
          title: "Non dimenticare un intervento",
          description:
            "Trascurare la manutenzione può portare a guasti più costosi. Promemoria e indicatori di scadenza ti aiutano a intervenire in tempo.",
        },
        {
          icon: FolderOpen,
          title: "Tutti i registri in un solo posto",
          description:
            "Niente più ricevute smarrite e appunti sparsi. Gli interventi sono suddivisi per categoria e consultabili dal telefono.",
        },
      ],
    },
    businessSection: {
      eyebrow: "Hai più veicoli?",
      heading: "Adatta anche a famiglie e piccole flotte",
      body:
        "Che tu abbia due auto in famiglia o diversi mezzi aziendali, CarCare Diary ti aiuta a organizzare la manutenzione da un unico account.",
      points: [
        { icon: Car, text: "Registra gli interventi di ogni veicolo nello stesso account" },
        {
          icon: BarChart3,
          text: "Consulta i costi di manutenzione dei veicoli (in base al piano)",
        },
        { icon: Building2, text: "Conserva uno storico separato e ordinato per ciascun mezzo" },
      ],
      ctaLabel: "Scopri CarCare Diary per le aziende",
      ctaTo: "/it/gestione-manutenzione-flotte",
    },
    landingFaq: {
      eyebrow: "Domande frequenti",
      heading: "Domande frequenti su CarCare Diary",
      intro: "Le risposte alle domande più comuni sull'app per la manutenzione auto.",
      items: [
        {
          question: "Che cos'è CarCare Diary?",
          answer:
            "È un'app per iPhone e Android con cui registrare tagliandi e riparazioni, controllare il chilometraggio, ricevere promemoria e creare uno storico della manutenzione da condividere.",
        },
        {
          question: "CarCare Diary è gratis?",
          answer:
            "Sì. Il piano gratuito permette di gestire un veicolo e utilizzare il registro manutenzione, il chilometraggio, i promemoria e lo storico condivisibile. Sono disponibili piani a pagamento per più veicoli e funzioni aggiuntive.",
        },
        {
          question: "Quali interventi posso registrare?",
          answer:
            "Cambi d'olio, pastiglie dei freni, filtri, candele, rotazione e sostituzione degli pneumatici, fluidi, controlli, batterie e molto altro. Ogni voce può contenere data, chilometraggio, specifiche e note.",
        },
        {
          question: "Come funzionano i promemoria?",
          answer:
            "L'app calcola gli interventi in scadenza in base allo storico, al chilometraggio attuale e agli intervalli configurati. Puoi controllare lo stato di ogni manutenzione e ricevere un avviso quando previsto.",
        },
        {
          question: "Posso condividere lo storico della mia auto?",
          answer:
            "Sì. Puoi generare un link pubblico allo storico condivisibile del veicolo. È utile quando vendi l'auto: gli interessati possono consultare gli interventi documentati.",
        },
        {
          question: "Posso gestire più veicoli?",
          answer:
            "Il piano gratuito include un veicolo, Base ne supporta fino a tre e Pro consente di gestirne di più secondo le condizioni del piano in vigore. Ogni mezzo ha il proprio registro e i propri promemoria.",
        },
        {
          question: "CarCare Diary è disponibile per iPhone e Android?",
          answer: "Sì. Puoi scaricarla gratuitamente dall'App Store e da Google Play.",
        },
        {
          question: "A cosa serve uno storico quando vendo l'auto?",
          answer:
            "Documenta quali interventi sono stati effettuati. Con CarCare Diary puoi condividerli mediante un link e dare ai potenziali acquirenti un quadro più chiaro della manutenzione del veicolo.",
        },
      ],
    },
    downloadCta: {
      eyebrow: "Scarica l'app",
      headingLine: "Inizia a tenere sotto controllo la manutenzione della tua auto",
      headingAccent: "da oggi",
      body:
        "CarCare Diary è gratuita per iPhone e Android. Registra gli interventi, aggiorna il chilometraggio, consulta i promemoria e condividi lo storico della manutenzione.",
      link1: { label: "App manutenzione auto", to: "/it/app-manutenzione-auto" },
      link2: { label: "Storico manutenzione", to: "/it/storico-manutenzione-auto" },
      link3: { label: "Registro manutenzione", to: "/it/registro-manutenzione-auto" },
    },
  },
};
