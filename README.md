# Deale — Site Vitrine Officiel & Catalogue SaaS

Site officiel de **Deale** (`deale.fr`), studio de création de SaaS métiers, d'outils d'automatisation et de solutions digitales clés en main basé à **Évry-Courcouronnes (91000), Île-de-France**.

---

## 1. Stack Technique

- **Framework** : [Next.js 15](https://nextjs.org/) (App Router)
- **Langage** : TypeScript (Mode `strict: true`)
- **Styles & UI** : [Tailwind CSS 3.4](https://tailwindcss.com/) + Polices Google (`Plus Jakarta Sans` & `Inter`)
- **Animations** : [Framer Motion](https://www.framer.com/motion/)
- **Icônes** : [Lucide React](https://lucide.dev/)
- **API Routes** : Next.js Route Handlers (`/api/contact` & `/api/careers`) avec validation stricte, protection anti-spam Honeypot et structure prête pour **Resend**.

---

## 2. Prérequis & Installation Rapide (Onboarding Collaborateur)

### Prérequis
- **Node.js** `>= 18.18.0` (ou Node 20/22 LTS recommandé)
- **npm** `>= 9.x`

### Étapes de lancement en local

1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/Andy-max55/deale-website.git
   cd deale-website
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement (optionnel en local)** :
   ```bash
   cp .env.example .env.local
   ```

4. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
   > Par défaut, le script `npm run dev` lance le serveur sur **[http://localhost:3004](http://localhost:3004)** (pour éviter les conflits avec d'autres services locaux sur les ports 3000/3003).

5. **Vérifier le build de production** :
   ```bash
   npm run build
   ```

---

## 3. Architecture du Projet

Toutes les données métier sont découplées de l'interface dans `src/data/` afin de faciliter les mises à jour (textes, tarifs, offres, membres de l'équipe, postes ouverts) sans modifier la logique des composants :

```text
├── src/
│   ├── data/                        # SOURCE DE VÉRITÉ MÉTIER (Modulaire & Typée)
│   │   ├── siteConfig.ts            # Coordonnées, téléphone, navigation, 5 règles d'or, méthode 4 étapes
│   │   ├── products.ts              # Les 4 SaaS métiers, filtres secteurs, pôle Création SaaS & étude de cas
│   │   ├── pricing.ts               # Les 3 Packs (Essentiel, Business, Sur Mesure), comparatif & FAQ
│   │   └── team.ts                  # Équipe (avec emplacements photos/noms) & 3 offres de recrutement
│   │
│   ├── components/                  # COMPOSANTS UI RÉUTILISABLES
│   │   ├── Navbar.tsx               # Navigation fixe glassmorphism + menu mobile animé
│   │   ├── Footer.tsx               # Pied de page complet + statut studio & liens légaux
│   │   ├── MockupDashboard.tsx      # Mockup interactif du cockpit Deale (3 onglets temps réel)
│   │   ├── PricingCards.tsx         # Cartes de prix (séparation Installation unique vs Mensuel)
│   │   ├── SolutionsCatalog.tsx     # Catalogue filtrable par secteur d'activité
│   │   ├── FaqAccordion.tsx         # Accordéon FAQ animé
│   │   ├── ContactForm.tsx          # Formulaire de contact/audit qualifié
│   │   ├── CareerForm.tsx           # Formulaire de candidature
│   │   └── CareersInteractive.tsx   # Liste des postes ouverts connectée au formulaire
│   │
│   └── app/                         # ROUTES NEXT.JS APP ROUTER
│       ├── layout.tsx               # Layout racine, polices & métadonnées SEO globales
│       ├── page.tsx                 # Page d'accueil (/)
│       ├── solutions/page.tsx       # Page Solutions (/solutions)
│       ├── tarifs/page.tsx          # Page Tarifs & Comparatif (/tarifs)
│       ├── a-propos/page.tsx        # Page À propos & Équipe (/a-propos)
│       ├── nous-rejoindre/page.tsx  # Page Carrières & Partenariats (/nous-rejoindre)
│       ├── contact/page.tsx         # Page Contact & Audit gratuit (/contact)
│       ├── mentions-legales/        # Mentions légales (/mentions-legales)
│       ├── politique-confidentialite/ # Politique RGPD (/politique-confidentialite)
│       └── api/
│           ├── contact/route.ts     # Endpoint POST formulaire contact/audit
│           └── careers/route.ts     # Endpoint POST formulaire recrutement
├── .env.example                     # Modèle des variables d'environnement
├── tailwind.config.ts               # Configuration Tailwind CSS
└── tsconfig.json                    # Configuration TypeScript stricte
```

---

## 4. Guide de Contribution (Workflow Git)

Pour collaborer proprement sur ce dépôt :

1. **Récupérer la dernière version de `main`** :
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Créer une branche dédiée par fonctionnalité ou correctif** :
   ```bash
   git checkout -b feat/nom-de-la-fonctionnalite
   # ou
   git checkout -b fix/nom-du-correctif
   ```
3. **Tester la compilation avant tout commit** :
   ```bash
   npm run build
   ```
4. **Commit & Push** :
   ```bash
   git add .
   git commit -m "feat: description claire de la modification"
   git push -u origin feat/nom-de-la-fonctionnalite
   ```
5. Ouvrir une **Pull Request** vers `main`.
