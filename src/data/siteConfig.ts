export interface NavItem {
  label: string;
  href: string;
}

export interface GoldenRule {
  id: string;
  title: string;
  description: string;
  badge: string;
  iconName: "Percent" | "Zap" | "ShieldCheck" | "MessageSquareText" | "Headphones";
}

export interface DeploymentStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export const siteConfig = {
  name: "Deale",
  legalName: "Deale Studio",
  tagline: "Transformez vos opérations manuelles en systèmes automatisés.",
  description:
    "Deale conçoit, installe et maintient des logiciels SaaS sur mesure pour les commerces, restaurants et PME. Gagnez du temps, supprimez les commissions abusives et pilotez votre croissance.",
  url: "https://deale.fr",
  contact: {
    phoneDisplay: "07 46 44 09 01",
    phoneHref: "tel:+33746440901",
    email: "contact@deale.fr",
    emailHref: "mailto:contact@deale.fr",
    city: "Évry-Courcouronnes",
    postalCode: "91000",
    region: "Île-de-France",
    country: "France",
    fullAddress: "Évry-Courcouronnes (91000), Île-de-France, France",
    availability: "Lundi – Samedi, 9h00 – 19h00",
    responseGuarantee: "Réponse garantie sous 24h ouvrées",
  },
  social: {
    linkedin: "https://linkedin.com/company/deale-fr",
    github: "https://github.com/deale-studio",
  },
  navigation: [
    { label: "Solutions", href: "/solutions" },
    { label: "Tarifs", href: "/tarifs" },
    { label: "À propos", href: "/a-propos" },
    { label: "Nous rejoindre", href: "/nous-rejoindre" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  goldenRules: [
    {
      id: "zero-commission",
      title: "0 % de commission sur vos ventes",
      description:
        "Contrairement aux plateformes qui prélèvent jusqu'à 30 % sur vos commandes, chaque euro généré via votre système Deale vous revient intégralement.",
      badge: "100 % de marge conservée",
      iconName: "Percent",
    },
    {
      id: "fast-deploy",
      title: "Déploiement ultra-rapide",
      description:
        "Pas d'effet tunnel de 6 mois. Vos outils sont configurés, testés et installés sur le terrain en quelques jours avec une formation immédiate de vos équipes.",
      badge: "Opérationnel en 7 à 14 jours",
      iconName: "Zap",
    },
    {
      id: "data-ownership",
      title: "Propriété totale de vos données (RGPD)",
      description:
        "Votre fichier client, vos emails VIP, votre historique de caisse et vos statistiques vous appartiennent à 100 %. Exportables à tout instant en un clic.",
      badge: "Conformité RGPD & Souveraineté",
      iconName: "ShieldCheck",
    },
    {
      id: "zero-jargon",
      title: "Zéro jargon technique inutile",
      description:
        "Nous parlons votre langue : chiffre d'affaires, panier moyen, rotation de stock, avis clients et heures économisées. Nos interfaces sont pensées pour être comprises en 5 minutes.",
      badge: "Prise en main immédiate",
      iconName: "MessageSquareText",
    },
    {
      id: "human-support",
      title: "Support humain direct en France",
      description:
        "Basés à Évry-Courcouronnes (91), nous restons joignables par téléphone ou WhatsApp pro. Aucun ticket perdu chez un sous-traitant à l'autre bout du monde.",
      badge: "Équipe basée en Île-de-France",
      iconName: "Headphones",
    },
  ] satisfies GoldenRule[],
  deploymentSteps: [
    {
      step: "01",
      title: "Audit offert (30 min)",
      duration: "Jour 1",
      description:
        "Analyse sur place ou par téléphone de vos pertes de temps actuelles (commandes, caisse, avis Google, Excel) et chiffrage immédiat du gain potentiel.",
    },
    {
      step: "02",
      title: "Prototype rapide",
      duration: "Jours 2 à 5",
      description:
        "Configuration d'une première version fonctionnelle à vos couleurs avec vos vrais produits ou processus métier pour valider l'ergonomie.",
    },
    {
      step: "03",
      title: "Installation & Formation",
      duration: "Jours 6 à 10",
      description:
        "Mise en production, livraison des supports NFC/QR Code si inclus, connexion à vos outils et prise en main complète avec vous et vos employés.",
    },
    {
      step: "04",
      title: "Maintenance continue",
      duration: "Toute l'année",
      description:
        "Hébergement haute disponibilité, sauvegardes quotidiennes, mises à jour de sécurité et évolutions régulières sans jamais interrompre votre activité.",
    },
  ] satisfies DeploymentStep[],
};
