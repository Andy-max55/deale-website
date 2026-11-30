import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { teamMembers, cultureValues } from "@/data/team";
import {
  MapPin,
  ArrowRight,
  Percent,
  Zap,
  ShieldCheck,
  MessageSquareText,
  Headphones,
  CheckCircle2,
  Users,
  Target,
} from "lucide-react";

export const metadata: Metadata = {
  title: "À Propos de Deale — Notre Mission, Nos Valeurs & Notre Équipe (91)",
  description:
    "Né à Évry-Courcouronnes (91000), Deale démocratise les logiciels SaaS métiers et l'automatisation pour les commerces, restaurants, PME et nouveaux entrepreneurs.",
  openGraph: {
    title: "À Propos de Deale — Studio SaaS & Automatisation en Île-de-France",
    description:
      "Découvrez l'histoire de Deale, nos 5 règles d'engagement et l'équipe produit et technique qui vous accompagne.",
  },
};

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

export default function AProposPage() {
  return (
    <div className="bg-white">
      {/* Hero Story */}
      <section className="py-16 lg:py-24 bg-grid-slate border-b border-slate-200/80 relative">
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/90 to-white pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/70">
              <MapPin className="w-3.5 h-3.5" />
              Né à Évry-Courcouronnes (91000) • Île-de-France
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
              Donner aux commerces, PME et créateurs les mêmes armes technologiques que les grands groupes.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Pendant trop longtemps, les logiciels performants étaient réservés aux grandes enseignes capables d&apos;investir des centaines de milliers d&apos;euros, laissant aux indépendants le choix entre le papier, Excel ou des plateformes qui confisquent 30 % de leur chiffre d&apos;affaires. <strong>Deale a été créé pour changer cette règle.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Story & Vision 2 Columns */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Notre Constat Terrain
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                Pourquoi nous avons fondé Deale en Essonne
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                En échangeant quotidiennement avec des restaurateurs, des commerçants de proximité, des artisans et des dirigeants de PME à Évry-Courcouronnes et dans toute l&apos;Île-de-France, le même constat revenait systématiquement : tous travaillent dur, mais perdent un temps précieux sur des tâches manuelles répétitives.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                D&apos;un autre côté, de nombreux porteurs de projets et nouveaux entrepreneurs ont une vision métier brillante, mais se heurtent à des devis d&apos;agences hors de prix ou à des barrières techniques lorsqu&apos;ils veulent lancer leur propre SaaS.
              </p>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span>Notre double mission :</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Pour les entreprises existantes :</strong> installer en quelques jours des systèmes automatisés (Click & Collect 0 %, Avis Google NFC/QR, outils de gestion) rentabilisés dès le 1er mois.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Pour les nouvelles entreprises & créateurs :</strong> concevoir et livrer leur produit SaaS et leur infrastructure IA clé en main, avec propriété intellectuelle totale.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Values Grid (6 cols) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cultureValues.map((val) => (
                <div
                  key={val.title}
                  className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/90 space-y-2.5"
                >
                  <h3 className="text-base font-heading font-bold text-slate-900">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nos 5 Règles d'Engagement */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Éthique & Transparence
            </span>
            <h2 className="text-3xl font-heading font-extrabold text-slate-900">
              Nos 5 Règles d&apos;Engagement envers chaque client
            </h2>
            <p className="text-base text-slate-600">
              Nous bâtissons des relations de long terme basées sur le retour sur investissement mesurable.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.goldenRules.map((rule) => (
              <div
                key={rule.id}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-soft space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <RuleIcon name={rule.iconName} />
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    {rule.badge}
                  </span>
                </div>
                <h3 className="text-base font-heading font-bold text-slate-900">
                  {rule.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {rule.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION L'ÉQUIPE (Alimentée depuis src/data/team.ts) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/60">
                <Users className="w-3.5 h-3.5" />
                L&apos;Équipe Deale
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
                Les pôles d&apos;expertise à vos côtés
              </h2>
              <p className="text-base text-slate-600">
                Une équipe resserrée, réactive et directement impliquée dans la réussite opérationnelle de votre projet.
              </p>
            </div>

            <Link
              href="/nous-rejoindre"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0"
            >
              <span>Envie de contribuer ? Voir nos postes ouverts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/*
            NOTE POUR LE FONDATEUR :
            Les cartes ci-dessous sont alimentées dynamiquement par `src/data/team.ts`.
            Pour remplacer les rôles par vos Prénoms/Noms et ajouter vos photos plus tard,
            modifiez simplement le fichier `src/data/team.ts`.
          */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl bg-white border border-slate-200/90 p-7 shadow-soft hover:border-blue-400/70 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-heading font-extrabold text-lg flex items-center justify-center shadow-sm">
                      {member.initials}
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">
                      <MapPin className="w-3 h-3 text-blue-600" />
                      {member.location}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-heading font-extrabold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 mt-1">
                      {member.role}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-50 text-slate-700 border border-slate-200/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
