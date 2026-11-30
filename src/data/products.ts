export type SectorFilter =
  | "tous"
  | "restauration"
  | "retail"
  | "pme"
  | "createurs-saas";

export interface ProductSolution {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  categoryBadge: string;
  sectors: SectorFilter[];
  iconName: "UtensilsCrossed" | "Star" | "Layers" | "Cpu";
  accentColor: "blue" | "emerald" | "indigo" | "violet";
  description: string;
  problemSolved: string;
  roiHighlight: string;
  features: string[];
  deliverables: string[];
  useCaseExample: {
    actor: string;
    before: string;
    after: string;
    metric: string;
  };
}

export interface CustomVenturePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  deliverableBadge: string;
}

export const sectorFilters: { id: SectorFilter; label: string }[] = [
  { id: "tous", label: "Toutes les solutions" },
  { id: "restauration", label: "Restauration & Food" },
  { id: "retail", label: "Commerces & Retail" },
  { id: "pme", label: "PME, Artisans & Services" },
  { id: "createurs-saas", label: "Créateurs de SaaS & Startups" },
];

export const products: ProductSolution[] = [
  {
    id: "food-retail",
    slug: "deale-food-retail",
    title: "Deale Food & Retail",
    shortTitle: "Food & Retail",
    tagline:
      "Site vitrine haute conversion, Click & Collect sans commission, gestion de caisse/commandes et suivi des stocks en temps réel.",
    categoryBadge: "Restauration & Commerces",
    sectors: ["tous", "restauration", "retail"],
    iconName: "UtensilsCrossed",
    accentColor: "blue",
    description:
      "Libérez votre établissement des plateformes qui ponctionnent 30 % de vos marges. Deale Food & Retail réunit votre vitrine digitale, votre système de commande en ligne Click & Collect, un écran cuisine/comptoir fluide et une gestion de stock synchronisée.",
    problemSolved:
      "Supprime les erreurs de prise de commande au téléphone, les files d'attente interminables aux heures de pointe et les commissions sur vos clients réguliers.",
    roiHighlight: "+28 % de marge nette sur les commandes à emporter dès le 1er mois",
    features: [
      "Catalogue & Menu digital ultra-rapide sur mobile (commande en moins de 45 secondes)",
      "Click & Collect 0 % commission avec paiement en ligne sécurisé ou au comptoir",
      "Interface Caisse & Écran Cuisine (KDS) temps réel avec alertes sonores et tickets",
      "Synchronisation automatique des stocks et rupture d'articles en un clic",
      "Gestion des créneaux de retrait intelligents pour lisser les coups de feu",
    ],
    deliverables: [
      "Application web & mobile-first à votre nom de domaine",
      "Tablette / interface de réception des commandes configurée",
      "Connexion Stripe / Terminal de paiement sans frais cachés",
    ],
    useCaseExample: {
      actor: "Restaurant rapide & Burger artisanal (Essonne - 91)",
      before:
        "Dépendance à UberEats (30 % de frais), téléphone qui sonne pendant le service, ruptures de stock non communiquées.",
      after:
        "65 % des commandes habituées basculées sur le Click & Collect Deale en 6 semaines, zéro erreur de préparation.",
      metric: "1 450 € de commissions économisées / mois",
    },
  },
  {
    id: "reviews-fidelite",
    slug: "deale-reviews-fidelite",
    title: "Deale Reviews & Fidélité",
    shortTitle: "Reviews & Fidélité",
    tagline:
      "Collecte d'avis Google par QR Code & puces NFC, capture d'emails/SMS VIP et mini-jeux promotionnels activables.",
    categoryBadge: "Croissance & Réputation Locale",
    sectors: ["tous", "restauration", "retail", "pme"],
    iconName: "Star",
    accentColor: "emerald",
    description:
      "Transformez chaque client de passage en ambassadeur sur Google Maps et en client récurrent. Grâce à nos plaques NFC/QR posées sur vos tables ou comptoirs, vos clients laissent un avis 5 étoiles et rejoignent votre club VIP en 10 secondes.",
    problemSolved:
      "Résout le manque de visibilité locale sur Google face aux concurrents et l'impossibilité de recontacter les clients venus une première fois.",
    roiHighlight: "x4 sur le volume d'avis Google vérifiés en 60 jours",
    features: [
      "Tunnel intelligent de collecte d'avis Google via sans-contact NFC et QR Code",
      "Roue de la fortune & mini-jeux cadeaux configurables (probabilités maîtrisées 100 %)",
      "Capture automatique d'emails et numéros VIP conformes RGPD avant déblocage du gain",
      "Filtre de satisfaction : remontée privée des remarques constructives au gérant",
      "Relances automatiques des clients inactifs avec offres ciblées heures creuses",
    ],
    deliverables: [
      "Plaques comptoir & stickers de table NFC / QR personnalisés",
      "Dashboard de suivi des avis, taux de conversion et base clients VIP",
      "Validateur de cadeaux en caisse anti-fraude par code unique",
    ],
    useCaseExample: {
      actor: "Boulangerie-Pâtisserie & Salon de coiffure (Île-de-France)",
      before:
        "Seulement 34 avis Google accumulés en 3 ans (note 4.1★) et aucune base client pour annoncer les offres.",
      after:
        "+210 nouveaux avis positifs (passage à 4.8★) et 1 180 contacts VIP inscrits en moins de 3 mois.",
      metric: "+38 % de nouveaux clients issus de Google Maps",
    },
  },
  {
    id: "ops-gestion",
    slug: "deale-ops-gestion",
    title: "Deale Ops & Gestion",
    shortTitle: "Ops & Gestion",
    tagline:
      "Outils internes sur mesure, gestion des rôles (gérant/employés), rapports imprimables automatisés et CRM simplifié.",
    categoryBadge: "Pilotage & Productivité PME",
    sectors: ["tous", "pme", "retail", "restauration"],
    iconName: "Layers",
    accentColor: "indigo",
    description:
      "Remplacez vos dizaines de fichiers Excel dispersés, carnets papier et groupes WhatsApp chaotiques par un cockpit unique. Deale Ops structure vos opérations quotidiennes avec des accès adaptés pour le dirigeant et les équipes terrain.",
    problemSolved:
      "Élimine les ressaisies comptables du week-end, les pertes d'informations entre équipes et le manque de visibilité sur la rentabilité réelle.",
    roiHighlight: "6h à 12h d'administratif économisées chaque semaine",
    features: [
      "Gestion multi-rôles sécurisée (Vue Direction complète vs Vue Employé simplifiée)",
      "Suivi des interventions, pointages, checklists d'ouverture/fermeture et traçabilité",
      "Génération en 1 clic de rapports PDF / Excel propres prêts pour l'expert-comptable",
      "CRM métier épuré : suivi des devis, relances clients et historique des prestations",
      "Alertes automatiques en cas d'anomalie de caisse, stock bas ou tâche non validée",
    ],
    deliverables: [
      "Plateforme intranet/extranet sécurisée accessible sur mobile, tablette et PC",
      "Comptes utilisateurs illimités ou calibrés selon vos équipes",
      "Exports comptables et rapports PDF personnalisés à votre en-tête",
    ],
    useCaseExample: {
      actor: "PME de services & Artisan multi-équipes (12 collaborateurs)",
      before:
        "Feuilles d'heures papier perdues, oublis de facturation d'options et 8 heures passées chaque dimanche sur Excel.",
      after:
        "Validation terrain sur smartphone en 30 secondes par les équipes et rapports mensuels générés automatiquement.",
      metric: "420 heures de gestion gagnées par an",
    },
  },
  {
    id: "creation-ia",
    slug: "deale-creation-ia",
    title: "Deale Création & IA",
    shortTitle: "Création SaaS & IA",
    tagline:
      "Création de SaaS sur mesure pour entrepreneurs, agents IA métiers et automatisation des tâches répétitives.",
    categoryBadge: "Sur Mesure & Nouvelles Entreprises",
    sectors: ["tous", "createurs-saas", "pme"],
    iconName: "Cpu",
    accentColor: "violet",
    description:
      "Vous lancez une nouvelle entreprise digitale ou souhaitez transformer votre savoir-faire métier en logiciel SaaS commercialisable ? Notre studio conçoit votre architecture complète, intègre des agents IA utiles et automatise vos flux de bout en bout.",
    problemSolved:
      "Évite aux fondateurs non-techniques ou pressés de dépenser 50 000 € en agence traditionnelle ou de s'enliser avec des outils no-code limités.",
    roiHighlight: "MVP SaaS prêt à encaisser vos premiers abonnements en 4 à 6 semaines",
    features: [
      "Conception & développement complet de SaaS B2B/B2C (Next.js, bases de données temps réel, Auth)",
      "Intégration de paiements récurrents Stripe (abonnements, facturation automatique, portail client)",
      "Agents IA métiers connectés à vos documents, emails, catalogues ou bases de connaissances",
      "Automatisations inter-logiciels sur mesure (API, webhooks, traitement automatique de PDF/factures)",
      "Architecture évolutive, code propriétaire documenté et accompagnement CTO externe",
    ],
    deliverables: [
      "Produit SaaS complet déployé en production avec gestion des abonnements",
      "Propriété intellectuelle du code source et documentation d'architecture",
      "Accompagnement technique & infogérance évolutive post-lancement",
    ],
    useCaseExample: {
      actor: "Fondateur de SaaS vertical métier (Île-de-France)",
      before:
        "Concept validé auprès de 15 clients potentiels, mais blocage technique pour livrer une plateforme fiable et facturer.",
      after:
        "Livraison du SaaS V1 en 5 semaines avec espace client, facturation Stripe et génération automatique de livrables par IA.",
      metric: "22 clients abonnés dès le 2e mois post-lancement",
    },
  },
];

export const customVenturePillars: CustomVenturePillar[] = [
  {
    id: "cadrage-architecture",
    title: "1. Cadrage Produit & Architecture Rentable",
    subtitle: "Ne codez que ce qui génère de la valeur immédiate",
    description:
      "Nous découpons votre vision en un périmètre fonctionnel chirurgical. Pas de fonctionnalités gadgets : nous priorisons le cœur métier qui fera payer vos premiers clients dès le premier mois.",
    bullets: [
      "Ateliers de modélisation des parcours utilisateurs et règles métier",
      "Maquettage UI/UX haute fidélité inspiré des meilleurs standards SaaS",
      "Choix d'une architecture moderne, rapide et économique en coûts serveurs",
    ],
    deliverableBadge: "Cahier d'architecture & Prototype cliquable",
  },
  {
    id: "developpement-fullstack",
    title: "2. Développement SaaS Clé en Main & Paiements",
    subtitle: "Un produit robuste, sécurisé et prêt à encaisser",
    description:
      "Nous développons votre plateforme avec les technologies les plus fiables du marché (Next.js, TypeScript, PostgreSQL, Stripe). Tout est pensé pour la rapidité et la sécurité.",
    bullets: [
      "Authentification multi-utilisateurs, gestion des rôles et espaces clients",
      "Intégration native des abonnements Stripe, factures PDF et relances",
      "Tableaux de bord d'administration pour piloter vos utilisateurs et revenus (MRR)",
    ],
    deliverableBadge: "SaaS en production 100 % fonctionnel",
  },
  {
    id: "ia-automatisation",
    title: "3. Agents IA Métiers & Automatisation des Opérations",
    subtitle: "Démultipliez votre capacité opérationnelle sans recruter",
    description:
      "Nous connectons l'intelligence artificielle là où elle rapporte vraiment : extraction automatique de données, réponses assistées, qualification de dossiers et synchronisation CRM.",
    bullets: [
      "Agents IA entraînés sur vos propres règles et documents d'entreprise",
      "Connexion API avec vos outils existants (comptabilité, emails, téléphonie, ERP)",
      "Monitoring, garde-fous de sécurité et maîtrise totale des coûts API",
    ],
    deliverableBadge: "Pipelines automatisés & Agents IA actifs",
  },
];

export const restaurantCaseStudy = {
  badge: "Étude de cas concrète — Restauration Rapide Locale (91)",
  title: "Comment un restaurant indépendant a supprimé 1 400 €/mois de commissions et triplé ses avis Google",
  clientProfile: "Enseigne de restauration rapide artisanale • 28 places assises + vente à emporter • Évry-Courcouronnes",
  deploymentDuration: "Déployé en 9 jours ouvrés",
  packChosen: "Pack Business (Offre Pilote)",
  context:
    "Avant Deale, le gérant prenait les commandes par téléphone sur des carnets papier pendant le rush, payait 30 % de commission sur les plateformes de livraison même pour ses clients de quartier qui venaient chercher leur repas, et stagnait à 4.2★ sur Google avec très peu de nouveaux avis.",
  interventions: [
    {
      title: "Mise en place du Click & Collect 0 % commission",
      detail:
        "Création d'un menu digital ultra-fluide accessible via Google Maps, Instagram et QR Code sur les sacs à emporter.",
    },
    {
      title: "Tunnel d'avis Google NFC + Roue de la Fidélité",
      detail:
        "Pose de 8 plaques NFC/QR sur les tables et au comptoir : un avis laissé donne accès à un tirage au sort pour gagner un dessert ou une boisson à la prochaine visite.",
    },
    {
      title: "Écran Caisse / Cuisine & Base Clients VIP",
      detail:
        "Réception instantanée des commandes sur tablette au comptoir avec suivi automatique des stocks et collecte de 940 contacts VIP relancés les mardis et mercredis calmes.",
    },
  ],
  results: [
    {
      value: "0 %",
      label: "Commission sur les commandes directes",
      sub: "Économie moyenne de 1 420 € / mois",
    },
    {
      value: "4.8 ★",
      label: "Note Google Maps (+185 avis)",
      sub: "N°1 local sur sa spécialité en 8 semaines",
    },
    {
      value: "+940",
      label: "Clients VIP inscrits (Email / SMS)",
      sub: "Base 100 % propriétaire & RGPD",
    },
    {
      value: "-7h",
      label: "De gestion manuelle par semaine",
      sub: "Fini les erreurs de caisse et de stock",
    },
  ],
};
