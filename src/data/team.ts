/**
 * FICHIER DE CONFIGURATION DE L'ÉQUIPE & DES RECRUTEMENTS DEALE
 * -------------------------------------------------------------
 * Note pour le fondateur :
 * - Pour modifier les membres affichés sur `/a-propos`, éditez le tableau `teamMembers` ci-dessous.
 * - Vous pourrez remplacer les initiales par un chemin d'image `avatarUrl: "/images/team/prenom.jpg"` dès que vos photos seront prêtes.
 * - Pour ouvrir ou fermer un poste sur `/nous-rejoindre`, modifiez simplement le tableau `jobOpenings`.
 */

export interface TeamMember {
  id: string;
  name: string; // Remplacer par le Prénom & Nom réel quand souhaité
  role: string;
  initials: string;
  avatarUrl?: string; // Optionnel : URL de la photo si disponible plus tard
  bio: string;
  skills: string[];
  location: string;
}

export interface JobOpening {
  id: string;
  title: string;
  contractType: string;
  location: string;
  compensation: string;
  badge: string;
  summary: string;
  missions: string[];
  profileWanted: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: "direction-produit",
    // TODO Fondateur : Remplacer le titre générique ou ajouter votre Prénom & Nom ici
    name: "Direction & Architecture Produit",
    role: "Fondateur • Stratégie SaaS & Conception UI/UX",
    initials: "DP",
    bio: "Pilote la vision produit de Deale à Évry-Courcouronnes. Transforme les problématiques terrain des commerçants et entrepreneurs en interfaces simples, rapides et immédiatement rentables.",
    skills: ["Architecture Produit", "UI/UX Design", "Stratégie ROI", "Accompagnement Fondateurs"],
    location: "Évry-Courcouronnes (91)",
  },
  {
    id: "ingenierie-saas",
    // TODO Fondateur : Remplacer par le Prénom & Nom du Lead Dev / Ingénieur
    name: "Ingénierie SaaS & Automatisation",
    role: "Lead Full-Stack • Next.js, Cloud & Agents IA",
    initials: "IS",
    bio: "Conçoit l'infrastructure technique haute fiabilité des solutions Deale : caisses temps réel, tunnels de commande sans latence, sécurité RGPD et intégration d'agents IA métiers.",
    skills: ["Next.js / TypeScript", "Systèmes Temps Réel", "Automatisation & IA", "Sécurité & Cloud"],
    location: "Île-de-France",
  },
  {
    id: "deploiement-client",
    // TODO Fondateur : Remplacer par le Prénom & Nom du responsable déploiement
    name: "Déploiement Terrain & Relation Client",
    role: "Opérations • Installation NFC/QR, Formation & Support 6j/7",
    initials: "DR",
    bio: "Accompagne chaque établissement sur le terrain lors de la mise en route. Paramètre les menus, installe les supports physiques NFC/QR et forme les équipes jusqu'à l'autonomie complète.",
    skills: ["Formation Terrain", "Configuration Caisse & NFC", "Support Réactif", "Suivi de Croissance"],
    location: "Évry-Courcouronnes & Île-de-France",
  },
];

export const cultureValues = [
  {
    title: "Impact terrain immédiat",
    description:
      "Nous ne construisons pas des présentations PowerPoint de 80 pages. Nous livrons des logiciels qui font gagner du temps et du chiffre d'affaires dès la première semaine d'utilisation.",
  },
  {
    title: "Exigence & Simplicité radicale",
    description:
      "Un bon logiciel métier ne nécessite pas de manuel d'utilisation. Nous obsédons sur la clarté de chaque bouton pour qu'un restaurateur en plein service gagne de précieuses secondes.",
  },
  {
    title: "Autonomie & Responsabilité",
    description:
      "Pas de micro-management ni de réunions inutiles. Chaque membre de l'équipe est propriétaire de ses livrables et dialogue directement avec les clients.",
  },
  {
    title: "Ancrage local & Ambition nationale",
    description:
      "Fiers d'être nés à Évry-Courcouronnes (91), nous prouvons qu'un studio tech local peut offrir une qualité logicielle digne des meilleurs standards internationaux aux PME françaises.",
  },
];

export const jobOpenings: JobOpening[] = [
  {
    id: "dev-fullstack-nextjs-python",
    title: "Développeur Full-Stack (Next.js / Python)",
    contractType: "Freelance ou Alternance",
    location: "Évry-Courcouronnes (91) / Hybride Île-de-France",
    compensation: "Selon profil & expérience",
    badge: "Tech & Produit",
    summary:
      "Participez au développement de nos briques SaaS métiers (Click & Collect, dashboards temps réel, outils internes PME) et des projets SaaS sur mesure de nos clients.",
    missions: [
      "Développer des interfaces web et mobiles ultra-fluides avec Next.js (App Router), TypeScript et Tailwind CSS",
      "Concevoir des API robustes, gérer les bases de données (PostgreSQL / Supabase / Prisma) et les webhooks Stripe",
      "Participer à l'amélioration continue de nos produits internes Deale Food, Reviews et Ops",
    ],
    profileWanted: [
      "Maîtrise solide de React / Next.js et TypeScript (la connaissance de Python est un vrai plus)",
      "Sensibilité forte pour le design UI/UX propre (style Linear / Stripe) et la performance",
      "Esprit pragmatique, orienté résolution de problèmes concrets plutôt que sur-ingénierie",
    ],
  },
  {
    id: "specialiste-automatisation-ia",
    title: "Spécialiste Automatisation & IA",
    contractType: "Mission Freelance / Partenariat",
    location: "Télétravail & Rencontres en Île-de-France",
    compensation: "Forfait par projet ou revenu partagé",
    badge: "IA & Workflows",
    summary:
      "Concevez et déployez des pipelines d'automatisation et des agents IA sur mesure pour supprimer les tâches administratives répétitives de nos clients PME.",
    missions: [
      "Créer des workflows d'automatisation fiables (API REST, Python, n8n/Make, webhooks personnalisés)",
      "Intégrer des LLM et agents IA connectés aux données métier (extraction documentaire, qualification, génération de rapports)",
      "Monitorer la fiabilité des flux et documenter simplement les outils livrés aux clients",
    ],
    profileWanted: [
      "Expérience concrète en intégration d'API, scripts Python/Node.js et orchestration de flux de données",
      "Capacité à concevoir des systèmes IA déterministes, sécurisés (RGPD) et économes en tokens",
      "Pédagogie et clarté pour traduire un besoin métier manuel en flux automatisé",
    ],
  },
  {
    id: "business-developer-idf",
    title: "Business Developer / Apporteur d'affaires (Île-de-France)",
    contractType: "Commission attractive / Partenariat commercial",
    location: "Évry-Courcouronnes (91) & toute l'Île-de-France",
    compensation: "Commission récurrente + prime à la signature",
    badge: "Commercial & Terrain",
    summary:
      "Vous connaissez le tissu local des restaurateurs, commerçants ou dirigeants de PME en Île-de-France ? Proposez-leur des solutions concrètes qui réduisent leurs coûts dès le premier mois.",
    missions: [
      "Identifier et rencontrer les commerces, restaurants et PME qui fonctionnent encore manuellement ou subissent de fortes commissions",
      "Présenter les démonstrations Deale (Avis Google NFC, Click & Collect 0 %, Outils de gestion) et qualifier les audits gratuits",
      "Travailler en binôme direct avec l'équipe technique pour closer les dossiers rapidement",
    ],
    profileWanted: [
      "Excellent relationnel terrain, écoute active et honnêteté commerciale totale (zéro promesse irréaliste)",
      "Connaissance du secteur CHR (Cafés, Hôtels, Restaurants), du retail ou des services B2B en Île-de-France",
      "Envie de bâtir un portefeuille récurrent avec un produit facile à démontrer en 5 minutes sur smartphone",
    ],
  },
];
