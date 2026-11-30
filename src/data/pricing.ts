export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  subtitle: string;
  targetAudience: string;
  setupFee: {
    standardPrice: string;
    launchOfferPrice?: string;
    launchLabel?: string;
    description: string;
  };
  monthlyFee: {
    price: string;
    period: string;
    description: string;
  };
  nfcHardwareNote: string;
  highlights: string[];
  includedModules: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ComparisonRow {
  category: string;
  feature: string;
  essentiel: string | boolean;
  business: string | boolean;
  surMesure: string | boolean;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export interface BillingRule {
  title: string;
  description: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "essentiel",
    name: "Pack Essentiel",
    badge: "Offre Lancement",
    popular: false,
    subtitle: "Idéal pour digitaliser votre vitrine, booster vos avis Google et fidéliser vos clients.",
    targetAudience: "Commerces de proximité, artisans, salons, indépendants",
    setupFee: {
      standardPrice: "290 €",
      launchOfferPrice: "190 €",
      launchLabel: "Offre lancement (-100 €)",
      description: "Frais d'installation & configuration clé en main (paiement unique)",
    },
    monthlyFee: {
      price: "49 €",
      period: "/ mois",
      description: "Hébergement haute vitesse, maintenance, sécurité & support continu",
    },
    nfcHardwareNote: "Supports physiques (plaques QR / puces NFC) fournis au prix coûtant (~15 € / unité).",
    highlights: [
      "Site vitrine professionnel moderne & ultra-rapide (SEO local optimisé)",
      "Système de collecte d'avis Google par QR Code & NFC",
      "Mini-jeu promotionnel & capture d'emails/SMS clients VIP",
      "Tableau de bord de suivi des visites, avis et contacts collectés",
      "Mise en ligne en 7 jours ouvrés avec formation incluse",
    ],
    includedModules: [
      "Nom de domaine & Certificat SSL sécurisé inclus",
      "Hébergement managé & sauvegardes automatiques",
      "Export CSV/Excel de votre fichier client à tout moment (100 % RGPD)",
      "Support humain direct par téléphone & WhatsApp (Lun–Sam)",
    ],
    ctaLabel: "Choisir le Pack Essentiel",
    ctaHref: "/contact?need=Pack%20Essentiel",
  },
  {
    id: "business",
    name: "Pack Business",
    badge: "Le plus choisi • Offre Pilote",
    popular: true,
    subtitle: "L'écosystème complet : Click & Collect 0 % commission, caisse, stocks, avis Google et gestion d'équipe.",
    targetAudience: "Restaurants, fast-foods, boulangeries, boutiques à fort flux & PME",
    setupFee: {
      standardPrice: "590 €",
      launchOfferPrice: "Dès 190 €",
      launchLabel: "Offre pilote partenaires",
      description: "Déploiement complet sur site ou à distance + paramétrage catalogue & caisse",
    },
    monthlyFee: {
      price: "97 €",
      period: "/ mois",
      description: "Maintenance intégrale, mises à jour illimitées, serveurs temps réel & support prioritaire",
    },
    nfcHardwareNote: "3 supports NFC/QR inclus dans l'installation (supports supplémentaires au prix coûtant).",
    highlights: [
      "Tout le Pack Essentiel inclus (Vitrine + Avis Google NFC/QR + Fidélité VIP)",
      "Click & Collect 0 % commission avec paiement en ligne ou au comptoir",
      "Interface Caisse / Écran Cuisine en temps réel & suivi des stocks",
      "Gestion des rôles (accès Gérant complet vs accès Employés sécurisé)",
      "Rapports de ventes & synthèses imprimables en 1 clic pour la comptabilité",
    ],
    includedModules: [
      "Paramétrage intégral de votre menu ou catalogue produits (jusqu'à 150 références)",
      "Formation de votre équipe sur place (Île-de-France) ou en visio",
      "Mises à jour de prix ou d'horaires autonomes + assistance express Deale",
      "Support prioritaire 6j/7 avec interlocuteur dédié",
    ],
    ctaLabel: "Demander le Pack Business",
    ctaHref: "/contact?need=Pack%20Business",
  },
  {
    id: "sur-mesure",
    name: "Pack Sur Mesure & SaaS",
    badge: "Création SaaS & IA",
    popular: false,
    subtitle: "Développement de votre propre logiciel SaaS, outil métier complexe ou automatisation IA de bout en bout.",
    targetAudience: "Créateurs de SaaS, PME multi-sites, réseaux de franchises & porteurs de projets",
    setupFee: {
      standardPrice: "Sur devis",
      launchOfferPrice: "Dès 1 200 €",
      launchLabel: "Selon périmètre fonctionnel",
      description: "Cadrage, architecture, design UI/UX et développement Full-Stack sur mesure",
    },
    monthlyFee: {
      price: "300 € à 800 €",
      period: "/ mois",
      description: "Infogérance dédiée, évolutions fonctionnelles mensuelles, monitoring IA & SLA garanti",
    },
    nfcHardwareNote: "Déploiement matériel, flottes de tablettes ou puces NFC sur mesure selon cahier des charges.",
    highlights: [
      "Création complète de votre SaaS commercialisable (Auth, Stripe, Dashboard multi-tenants)",
      "Développement d'outils internes sur mesure (ERP léger, CRM métier, portail client)",
      "Intégration d'agents IA métiers et automatisation de flux complexes (API, webhooks)",
      "Propriété intellectuelle complète du code source et de la base de données",
      "Accompagnement stratégique & CTO externe à vos côtés",
    ],
    includedModules: [
      "Ateliers de cadrage produit & maquettes interactives avant développement",
      "Environnements de test (Staging) et production haute disponibilité",
      "Heures d'évolution fonctionnelle incluses chaque mois",
      "Ligne directe avec l'architecte référent du projet",
    ],
    ctaLabel: "Chiffrer mon projet Sur Mesure",
    ctaHref: "/contact?need=Cr%C3%A9ation%20de%20SaaS%20%2F%20Sur%20mesure",
  },
];

export const hardwarePolicyBanner = {
  title: "Transparence totale sur les supports physiques (Plaques QR Code & Puces NFC)",
  description:
    "Contrairement aux agences qui revendent des plaques plastiques 80 € l'unité avec abonnement forcé, Deale vous fournit vos supports NFC/QR personnalisés au prix coûtant fabricant (ou inclus dans le Pack Business). Vous restez 100 % propriétaire de votre matériel.",
  items: [
    "Encodage NFC + QR Code dynamique pré-configuré",
    "Design personnalisé avec votre logo et vos couleurs",
    "Remplacement au prix coûtant en cas d'usure ou de casse",
  ],
};

export const comparisonRows: ComparisonRow[] = [
  // Vitrine & Présence Locale
  {
    category: "Vitrine & Visibilité Locale",
    feature: "Site web moderne haute conversion (Mobile-first & SEO local)",
    essentiel: true,
    business: true,
    surMesure: "Sur mesure complet",
  },
  {
    category: "Vitrine & Visibilité Locale",
    feature: "Nom de domaine (.fr / .com), SSL & Hébergement haute vitesse",
    essentiel: true,
    business: true,
    surMesure: true,
  },
  {
    category: "Vitrine & Visibilité Locale",
    feature: "Tunnel d'avis Google par QR Code & Sans-contact NFC",
    essentiel: true,
    business: true,
    surMesure: true,
  },
  {
    category: "Vitrine & Visibilité Locale",
    feature: "Mini-jeux fidélité (Roue cadeaux) & Capture d'emails/SMS VIP",
    essentiel: true,
    business: true,
    surMesure: "Personnalisable",
  },
  {
    category: "Vitrine & Visibilité Locale",
    feature: "Supports physiques NFC / QR fournis",
    essentiel: "Au prix coûtant",
    business: "3 inclus (puis prix coûtant)",
    surMesure: "Flotte sur mesure",
  },

  // Commandes, Caisse & Opérations
  {
    category: "Commandes, Caisse & Stocks",
    feature: "Système Click & Collect 0 % de commission",
    essentiel: false,
    business: true,
    surMesure: true,
  },
  {
    category: "Commandes, Caisse & Stocks",
    feature: "Paiement en ligne Stripe ou paiement au comptoir",
    essentiel: false,
    business: true,
    surMesure: "Multi-devises / Abonnements",
  },
  {
    category: "Commandes, Caisse & Stocks",
    feature: "Interface Caisse / Écran Cuisine temps réel",
    essentiel: false,
    business: true,
    surMesure: true,
  },
  {
    category: "Commandes, Caisse & Stocks",
    feature: "Suivi des stocks & mise en rupture en 1 clic",
    essentiel: false,
    business: true,
    surMesure: "ERP / Multi-dépôts",
  },

  // Gestion d'équipe, IA & Sur Mesure
  {
    category: "Pilotage, Équipe & Sur Mesure",
    feature: "Gestion des rôles (Gérant vs Employés)",
    essentiel: "1 accès gérant",
    business: "Multi-rôles inclus",
    surMesure: "Rôles & permissions avancés",
  },
  {
    category: "Pilotage, Équipe & Sur Mesure",
    feature: "Rapports PDF / Excel imprimables pour la comptabilité",
    essentiel: "Export contacts CSV",
    business: "Rapports ventes & caisse complets",
    surMesure: "Reporting BI & API comptable",
  },
  {
    category: "Pilotage, Équipe & Sur Mesure",
    feature: "Développement de fonctionnalités SaaS exclusives & Agents IA",
    essentiel: false,
    business: "Modules additionnels",
    surMesure: "Développement dédié 100 %",
  },
  {
    category: "Pilotage, Équipe & Sur Mesure",
    feature: "Délai moyen de mise en service",
    essentiel: "5 à 7 jours ouvrés",
    business: "7 à 14 jours ouvrés",
    surMesure: "3 à 6 semaines (MVP)",
  },
  {
    category: "Pilotage, Équipe & Sur Mesure",
    feature: "Support & Accompagnement",
    essentiel: "Direct 6j/7 (Tél & WhatsApp)",
    business: "Prioritaire 6j/7 + Formation terrain",
    surMesure: "Architecte dédié & SLA garanti",
  },
];

export const billingRules: BillingRule[] = [
  {
    title: "Séparation claire : Installation unique vs Maintenance mensuelle",
    description:
      "Vous payez une seule fois la mise en place initiale (configuration, design, paramétrage et formation). Ensuite, le forfait mensuel couvre l'hébergement, la sécurité, les sauvegardes et notre disponibilité technique.",
  },
  {
    title: "Zéro frais cachés, zéro commission sur votre chiffre d'affaires",
    description:
      "Que vous réalisiez 2 000 € ou 50 000 € de ventes via nos outils Click & Collect, le tarif mensuel reste strictement identique. Seuls les frais bancaires standards de votre terminal ou de Stripe (~1,5 %) s'appliquent si vous encaissez en ligne.",
  },
  {
    title: "Sans engagement piège & Propriété garantie",
    description:
      "Pas de contrat de location financière sur 48 mois comme les caisses traditionnelles. Vous pouvez résilier ou faire évoluer votre forfait avec un simple préavis de 30 jours, et vous récupérez l'intégralité de vos données clients.",
  },
];

export const pricingFaq: PricingFaqItem[] = [
  {
    question: "Y a-t-il un engagement de durée sur la maintenance mensuelle ?",
    answer:
      "Non. Nous refusons les contrats verrouillés sur 36 ou 48 mois. Nos forfaits de maintenance (49 €/mois ou 97 €/mois) sont sans engagement de durée longue : vous restez chez Deale parce que l'outil vous rapporte chaque semaine, et vous pouvez arrêter avec un simple préavis de 30 jours.",
  },
  {
    question: "Que comprend exactement le forfait de maintenance mensuelle ?",
    answer:
      "Il couvre 4 piliers essentiels : 1) L'hébergement cloud haute vitesse et le renouvellement de votre nom de domaine / sécurité SSL. 2) Les sauvegardes quotidiennes automatisées de vos données et commandes. 3) Les mises à jour fonctionnelles et de sécurité. 4) Le support humain direct (téléphone, WhatsApp, email) basé à Évry-Courcouronnes pour vous aider ou ajuster un paramètre.",
  },
  {
    question: "À qui appartiennent les données clients collectées (emails, téléphones, commandes) ?",
    answer:
      "À vous, et uniquement à vous (100 % conforme RGPD). Contrairement aux plateformes de livraison qui gardent jalousement le fichier client, votre tableau de bord Deale vous permet de consulter et d'exporter l'intégralité de votre base VIP en un clic au format CSV ou Excel.",
  },
  {
    question: "Quels sont les délais réels de livraison et d'installation ?",
    answer:
      "Pour le Pack Essentiel, comptez 5 à 7 jours ouvrés après validation de vos éléments (logo, horaires, offres). Pour le Pack Business (avec Click & Collect et caisse), le déploiement complet prend entre 7 et 14 jours ouvrés, formation de votre équipe incluse. Pour un SaaS sur mesure, nous livrons un premier prototype testable dès la 2e semaine.",
  },
  {
    question: "Comment fonctionne l'Offre Pilote sur le Pack Business (dès 190 € au lieu de 590 €) ?",
    answer:
      "Chaque mois, nous sélectionnons des commerces et restaurants partenaires en Île-de-France souhaitant moderniser leurs opérations et accepter de partager un retour d'expérience (témoignage ou étude de cas). Si votre établissement est éligible lors de l'audit gratuit, vos frais d'installation sont réduits dès 190 €.",
  },
  {
    question: "Je n'y connais rien en informatique, est-ce compliqué à utiliser au quotidien ?",
    answer:
      "C'est précisément notre raison d'être : zéro jargon technique. Nos écrans sont pensés pour être utilisés en plein coup de feu par vous ou vos employés en moins de 5 minutes de formation. Si vous savez utiliser WhatsApp sur votre téléphone, vous saurez piloter votre outil Deale.",
  },
];
