import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { products, restaurantCaseStudy } from "@/data/products";
import { MockupDashboard } from "@/components/MockupDashboard";
import { PricingCards } from "@/components/PricingCards";
import {
  ArrowRight,
  Phone,
  CheckCircle2,
  XCircle,
  UtensilsCrossed,
  Star,
  Layers,
  Cpu,
  Percent,
  Zap,
  ShieldCheck,
  MessageSquareText,
  Headphones,
  Sparkles,
  TrendingUp,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Deale — Studio SaaS, Automatisation & Solutions Digitales Clés en Main",
  description:
    "Deale conçoit, installe et maintient des logiciels SaaS sur mesure pour les commerces, restaurants et PME à Évry-Courcouronnes et en Île-de-France. 0 % commission.",
  openGraph: {
    title: "Deale — Transformez vos opérations manuelles en systèmes automatisés",
    description:
      "Click & Collect 0 % commission, Avis Google NFC/QR, Gestion PME et création de SaaS sur mesure. Découvrez nos packs dès 650,80 €.",
  },
};

function ProductIcon({ name }: { name: (typeof products)[number]["iconName"] }) {
  switch (name) {
    case "UtensilsCrossed":
      return <UtensilsCrossed className="w-6 h-6" />;
    case "Star":
      return <Star className="w-6 h-6" />;
    case "Layers":
      return <Layers className="w-6 h-6" />;
    case "Cpu":
      return <Cpu className="w-6 h-6" />;
  }
}

function RuleIcon({ name }: { name: (typeof siteConfig.goldenRules)[number]["iconName"] }) {
  switch (name) {
    case "Percent":
      return <Percent className="w-5 h-5" />;
    case "Zap":
      return <Zap className="w-5 h-5" />;
    case "ShieldCheck":
      return <ShieldCheck className="w-5 h-5" />;
    case "MessageSquareText":
      return <MessageSquareText className="w-5 h-5" />;
    case "Headphones":
      return <Headphones className="w-5 h-5" />;
  }
}

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 bg-grid-slate border-b border-slate-200/80">
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/80 to-white pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy (7 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-soft text-xs font-semibold text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Studio SaaS & Automatisation — Évry-Courcouronnes & Île-de-France</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-heading font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Transformez vos opérations manuelles en{" "}
                <span className="text-blue-600">systèmes automatisés.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Deale conçoit, installe et maintient des logiciels SaaS sur mesure pour les commerces, restaurants et PME. Gagnez du temps, supprimez les commissions abusives et pilotez votre croissance.
              </p>

              {/* 2 CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/contact?need=Audit%20gratuit"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md transition-all"
                >
                  <span>Demander un audit gratuit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm sm:text-base font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/90 shadow-soft transition-all"
                >
                  <span>Découvrir nos solutions</span>
                </Link>
              </div>

              {/* Trust Micro-metrics */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200/70 max-w-lg">
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-extrabold text-slate-900">
                    0 %
                  </div>
                  <div className="text-xs text-slate-500">Commission sur ventes</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-extrabold text-emerald-600">
                    7 à 14 j
                  </div>
                  <div className="text-xs text-slate-500">Déploiement clé en main</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-extrabold text-slate-900">
                    100 %
                  </div>
                  <div className="text-xs text-slate-500">Propriétaire & RGPD</div>
                </div>
              </div>
            </div>

            {/* Right Interactive UI Mockup (6 cols) */}
            <div className="lg:col-span-6">
              <MockupDashboard />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION PROBLÈME VS SOLUTION ("Pourquoi Deale ?") */}
      <section className="py-20 lg:py-28 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/60">
              Pourquoi Deale ?
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
              Arrêtez de travailler pour vos outils. Faites travailler vos outils pour vous.
            </h2>
            <p className="text-base text-slate-600">
              La majorité des commerces et PME perdent chaque mois des milliers d&apos;euros en commissions ou des dizaines d&apos;heures sur du papier et des fichiers Excel dispersés.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Avant Deale */}
            <div className="rounded-2xl bg-white border border-rose-200/80 p-7 sm:p-8 shadow-soft relative overflow-hidden">
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                    Avant Deale
                  </span>
                  <h3 className="text-xl font-heading font-extrabold text-slate-900 mt-1">
                    Gestion manuelle & Dépendance coûteuse
                  </h3>
                </div>
                <span className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
                  <XCircle className="w-6 h-6" />
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Jusqu'à 30 % de commission sur vos commandes",
                    desc: "Les plateformes tierces ponctionnent votre marge et gardent votre fichier client.",
                  },
                  {
                    title: "Carnets papier, téléphone pendant le rush & Excel",
                    desc: "Erreurs de saisie, commandes oubliées et soirées passées à refaire les comptes.",
                  },
                  {
                    title: "Stagnation des avis Google Maps",
                    desc: "Seuls les rares clients mécontents prennent le temps d'écrire, freinant les nouveaux venus.",
                  },
                  {
                    title: "Zéro base de données client exploitable",
                    desc: "Impossible de relancer vos clients fidèles lors des journées creuses de la semaine.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Avec Deale */}
            <div className="rounded-2xl bg-white border-2 border-emerald-500/80 p-7 sm:p-8 shadow-card relative overflow-hidden">
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                    Avec Deale
                  </span>
                  <h3 className="text-xl font-heading font-extrabold text-slate-900 mt-1">
                    Système automatisé & 100 % propriétaire
                  </h3>
                </div>
                <span className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="w-6 h-6" />
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Click & Collect 0 % de commission",
                    desc: "Vos clients commandent en 45 secondes sur votre propre site. 100 % du chiffre d'affaires vous revient.",
                  },
                  {
                    title: "Caisse, Écran Cuisine & Stocks synchronisés",
                    desc: "Réception directe des commandes, gestion des rôles employés et rapports PDF comptables en 1 clic.",
                  },
                  {
                    title: "Collecte automatique d'avis Google par NFC & QR Code",
                    desc: "Une plaque sans-contact sur vos tables/comptoirs couplée à un mini-jeu pour multiplier vos avis 5★.",
                  },
                  {
                    title: "Fichier Client VIP 100 % à vous (RGPD)",
                    desc: "Capture automatique des emails/téléphones pour remplir votre établissement les jours plus calmes.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. APERÇU DU CATALOGUE PRODUITS (4 cartes interactives) */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/60">
                Catalogue SaaS & Sur Mesure
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
                4 briques technologiques pensées pour votre rentabilité
              </h2>
              <p className="text-base text-slate-600">
                Activez une brique seule ou combinez-les dans un écosystème unifié selon la maturité de votre entreprise.
              </p>
            </div>

            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0"
            >
              <span>Explorer toutes les fonctionnalités</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-blue-500/70 p-7 sm:p-8 shadow-soft hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <ProductIcon name={product.iconName} />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                      {product.categoryBadge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-heading font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {product.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {product.tagline}
                  </p>

                  {/* ROI Pill */}
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/70 text-xs font-semibold text-emerald-800">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{product.roiHighlight}</span>
                  </div>

                  <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2">
                    {product.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/solutions#${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>Voir le détail & cas d&apos;usage</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href="/contact?need=Audit%20gratuit"
                    className="text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    Tester en démo →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION MÉTHODE (4 ÉTAPES) & LES 5 RÈGLES D'OR */}
      <section className="py-20 lg:py-28 bg-slate-950 text-white border-b border-slate-800 bg-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Part A: 4 Deployment Steps */}
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Méthode de déploiement Deale
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white">
              De l&apos;audit initial à la mise en service en 4 étapes simples
            </h2>
            <p className="text-base text-slate-400">
              Nous prenons en charge 100 % de la complexité technique pour que vous restiez concentré sur vos clients.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.deploymentSteps.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-heading font-extrabold text-blue-400">
                      {step.step}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-heading font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Part B: Les 5 Règles d'Or de Deale */}
          <div className="mt-20 pt-16 border-t border-slate-800/80">
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Transparence & Engagements
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                Les 5 Règles d&apos;Or de Deale
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Pas de clauses cachées en bas de contrat : voici nos principes non négociables sur chaque projet.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteConfig.goldenRules.map((rule) => (
                <div
                  key={rule.id}
                  className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/90 hover:border-blue-500/50 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                      <RuleIcon name={rule.iconName} />
                    </div>
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                      {rule.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-heading font-bold text-white">
                    {rule.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {rule.description}
                  </p>
                </div>
              ))}

              {/* 6th Card: Direct Contact Guarantee */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 text-white flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-white/15 text-white">
                    <Sparkles className="w-3.5 h-3.5" /> Audit 30 min offert
                  </span>
                  <h3 className="mt-4 text-lg font-heading font-extrabold">
                    Vous voulez vérifier combien vous pouvez économiser ?
                  </h3>
                  <p className="mt-2 text-xs text-blue-100 leading-relaxed">
                    Nous analysons gratuitement votre fonctionnement actuel et vous donnons un plan d&apos;action chiffré sous 24h.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/contact?need=Audit%20gratuit"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-blue-700 hover:bg-blue-50 transition-colors"
                  >
                    <span>Réserver mon audit gratuit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ÉTUDE DE CAS CONCRÈTE (SECTEUR RESTAURATION) */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-50 border border-slate-200/90 p-7 sm:p-10 lg:p-12 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Narrative (7 cols) */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    {restaurantCaseStudy.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-600">
                    {restaurantCaseStudy.deploymentDuration}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 leading-tight">
                  {restaurantCaseStudy.title}
                </h2>

                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Profil : {restaurantCaseStudy.clientProfile}
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {restaurantCaseStudy.context}
                </p>

                <div className="space-y-3 pt-2">
                  {restaurantCaseStudy.interventions.map((interv) => (
                    <div
                      key={interv.title}
                      className="p-4 rounded-xl bg-white border border-slate-200/80 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">{interv.title}</h3>
                        <p className="text-xs text-slate-600 mt-0.5">{interv.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Metrics Grid (5 cols) */}
              <div className="lg:col-span-5 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {restaurantCaseStudy.results.map((res) => (
                    <div
                      key={res.label}
                      className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft"
                    >
                      <div className="text-3xl font-heading font-extrabold text-blue-600">
                        {res.value}
                      </div>
                      <div className="mt-1 text-sm font-bold text-slate-900">
                        {res.label}
                      </div>
                      <div className="mt-1 text-xs text-emerald-700 font-medium">
                        {res.sub}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    &ldquo;En moins de deux semaines, nos clients habitués ont adopté le Click & Collect et la roue d&apos;avis NFC sur les tables. L&apos;investissement a été remboursé dès les 10 premiers jours.&rdquo;
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                    <span className="font-semibold text-white">Gérant — Restauration Rapide (91)</span>
                    <Link
                      href="/contact?need=Pack%20Business"
                      className="text-blue-400 hover:text-blue-300 font-semibold"
                    >
                      Obtenir le même système →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. APERÇU DES PACKS & TARIFS */}
      <section className="py-20 lg:py-28 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/60">
              Tarification Transparente
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
              Des tarifs clairs, rentabilisés dès le premier mois
            </h2>
            <p className="text-base text-slate-600">
              Une séparation nette entre les frais d&apos;installation uniques et la maintenance mensuelle sans engagement. Zéro commission sur votre chiffre d&apos;affaires.
            </p>
          </div>

          <div className="mt-12">
            <PricingCards compact />
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/tarifs"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200/90 shadow-soft transition-all"
            >
              <span>Consulter le tableau comparatif complet & la FAQ Tarifs</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. SECTION CTA FINALE */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-14 shadow-card relative overflow-hidden">
            <div
              className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                Réponse garantie sous 24h ouvrées • Évry-Courcouronnes (91)
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white">
                Prêt à automatiser votre activité ou lancer votre SaaS ?
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Discutons pendant 30 minutes de votre fonctionnement actuel. Même si nous ne travaillons pas ensemble, vous repartirez avec une feuille de route concrète.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact?need=Audit%20gratuit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm transition-all"
                >
                  <span>Réserver mon audit gratuit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={siteConfig.contact.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Appeler le {siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
