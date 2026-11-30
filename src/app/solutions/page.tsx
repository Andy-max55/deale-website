import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SolutionsCatalog } from "@/components/SolutionsCatalog";
import { siteConfig } from "@/data/siteConfig";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Nos Solutions SaaS, Click & Collect, Avis NFC & Création sur mesure",
  description:
    "Découvrez les 4 produits SaaS métiers Deale (Food & Retail, Reviews & Fidélité NFC/QR, Ops & Gestion, Création SaaS & IA) ainsi que notre pôle d'accompagnement entrepreneurs.",
  openGraph: {
    title: "Solutions Deale — Logiciels SaaS & Automatisation pour Commerces et PME",
    description:
      "Du Click & Collect 0 % commission à la création complète de votre SaaS sur mesure avec agents IA.",
  },
};

export default function SolutionsPage() {
  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="py-16 lg:py-24 bg-grid-slate border-b border-slate-200/80 relative">
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/90 to-white pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/70">
              Catalogue Complet Deale
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
              Des logiciels concrets pour automatiser vos ventes et votre gestion.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Que vous dirigiez un restaurant, un commerce de proximité, une PME en croissance ou que vous lanciez votre propre startup SaaS, nous déployons l&apos;infrastructure exacte dont vous avez besoin.
            </p>
          </div>
        </div>
      </section>

      {/* Main Solutions Catalog (Filterable + 2 Poles) */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SolutionsCatalog />
        </div>
      </section>

      {/* Bottom Reassurance CTA */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>Vous hésitez entre un Pack standard et un développement Sur Mesure ?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
            Faisons le point ensemble lors d&apos;un audit gratuit de 30 minutes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Nous vous orientons toujours vers la solution la plus rapide et la plus économique pour votre structure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?need=Audit%20gratuit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
            >
              <span>Demander mon audit gratuit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.contact.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 transition-all"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span>Appeler le {siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
