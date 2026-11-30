import React from "react";
import type { Metadata } from "next";
import { cultureValues } from "@/data/team";
import { CareersInteractive } from "@/components/CareersInteractive";
import { Sparkles, Zap, Users, Rocket } from "lucide-react";

export const metadata: Metadata = {
  title: "Nous Rejoindre — Recrutement Tech, IA & Business Developer (91)",
  description:
    "Rejoignez Deale à Évry-Courcouronnes et en Île-de-France : Développeur Full-Stack (Next.js / Python), Spécialiste Automatisation & IA, Business Developer.",
  openGraph: {
    title: "Nous Rejoindre — Construisez les SaaS métiers de demain avec Deale",
    description:
      "Découvrez nos 3 opportunités ouvertes (Tech, IA, Commercial) et postulez en 2 minutes.",
  },
};

export default function NousRejoindrePage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 lg:py-24 bg-grid-slate border-b border-slate-200/80 relative">
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/90 to-white pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/70">
              <Sparkles className="w-3.5 h-3.5" />
              Carrières & Partenariats • Évry-Courcouronnes & Île-de-France
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
              Construisez des logiciels qui changent vraiment le quotidien des entreprises.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Chez Deale, nous privilégions le pragmatisme, la rapidité d&apos;exécution, l&apos;autonomie et l&apos;impact terrain direct. Chaque ligne de code et chaque rendez-vous client a un impact visible dès la semaine suivante.
            </p>
          </div>
        </div>
      </section>

      {/* Culture Pillars */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                ADN & Culture
              </span>
              <h2 className="text-2xl font-heading font-extrabold text-slate-900 mt-1">
                Pourquoi travailler avec Deale ?
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultureValues.map((item, idx) => {
              const icons = [Zap, Sparkles, Users, Rocket];
              const IconComp = icons[idx % icons.length];
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-soft space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Roles + Application Form */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              3 Opportunités Ouvertes
            </span>
            <h2 className="text-3xl font-heading font-extrabold text-slate-900">
              Nos postes & partenariats actuels
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Sélectionnez une opportunité ci-dessous ou envoyez-nous une candidature spontanée.
            </p>
          </div>

          <CareersInteractive />
        </div>
      </section>
    </div>
  );
}
