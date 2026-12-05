"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  products,
  sectorFilters,
  customVenturePillars,
  type SectorFilter,
} from "@/data/products";
import {
  UtensilsCrossed,
  Star,
  Layers,
  Cpu,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Rocket,
  Code2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

export function SolutionsCatalog() {
  const [selectedSector, setSelectedSector] = useState<SectorFilter>("tous");

  const filteredProducts = products.filter((p) =>
    p.sectors.includes(selectedSector)
  );

  return (
    <div className="space-y-24">
      {/* PÔLE 1 : NOS PRODUITS SAAS MÉTIERS */}
      <div>
        {/* Interactive Sector Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-200/80">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Pôle 1 • Solutions Opérationnelles Clés en Main
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 mt-1">
              Nos Produits SaaS Métiers
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {sectorFilters.map((filter) => {
              const active = selectedSector === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedSector(filter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Detailed Cards */}
        <div className="mt-10 space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                id={product.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="scroll-mt-24 rounded-3xl bg-white border border-slate-200/90 shadow-soft overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Main Info (7 cols) */}
                  <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                          <ProductIcon name={product.iconName} />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                            {product.categoryBadge}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                            {product.title}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        {product.roiHighlight}
                      </span>
                    </div>

                    <p className="text-base text-slate-600 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Problème résolu :
                      </span>
                      <p className="text-sm font-medium text-slate-800 mt-1">
                        {product.problemSolved}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                        Fonctionnalités clés incluses :
                      </h4>
                      <ul className="space-y-2.5">
                        {product.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Use Case & Deliverables (5 cols) */}
                  <div className="lg:col-span-5 bg-slate-50/80 border-t lg:border-t-0 lg:border-l border-slate-200/80 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-6">
                      {/* Cas d'usage concret */}
                      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                            Cas d&apos;usage terrain
                          </span>
                          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800">
                            {product.useCaseExample.metric}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-slate-900">
                          {product.useCaseExample.actor}
                        </p>
                        <div className="space-y-2 text-xs">
                          <div className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-100 text-slate-700">
                            <strong className="text-rose-700">Avant :</strong>{" "}
                            {product.useCaseExample.before}
                          </div>
                          <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-100 text-slate-700">
                            <strong className="text-emerald-700">Avec Deale :</strong>{" "}
                            {product.useCaseExample.after}
                          </div>
                        </div>
                      </div>

                      {/* Livrables */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                          Livrables clés en main :
                        </h4>
                        <ul className="space-y-2">
                          {product.deliverables.map((deliv) => (
                            <li
                              key={deliv}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row gap-3">
                      <Link
                        href="/contact?need=Audit%20gratuit"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
                      >
                        <span>Déployer cette solution</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/tarifs"
                        className="inline-flex items-center justify-center px-4 py-3.5 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200/90 transition-all"
                      >
                        Voir les packs
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* PÔLE 2 : CRÉATION D'ENTREPRISE DIGITALE & SAAS SUR MESURE */}
      <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 lg:p-14 border border-slate-800 bg-grid-dark">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
            <Rocket className="w-3.5 h-3.5" />
            Pôle 2 • Venture Studio & Accompagnement Fondateurs
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white">
            Création d&apos;Entreprise Digitale & SaaS Sur Mesure
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Vous êtes entrepreneur, expert métier ou dirigeant de PME et vous souhaitez lancer votre propre logiciel SaaS ou digitaliser une nouvelle activité de zéro ? Deale agit comme votre équipe produit et technique complète, de l&apos;idée jusqu&apos;aux premiers clients facturés.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {customVenturePillars.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                  <Code2 className="w-3.5 h-3.5" />
                  {pillar.deliverableBadge}
                </span>
                <h3 className="text-xl font-heading font-extrabold text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs font-semibold text-emerald-400">
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <ul className="pt-4 border-t border-slate-800 space-y-2.5">
                {pillar.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-slate-300">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-bold text-white">
              Propriété intellectuelle 100 % cédée • Tarification dès 1 000 € + infogérance évolutive
            </p>
            <p className="text-xs text-slate-400">
              Nous signons un accord de confidentialité (NDA) dès le premier rendez-vous pour protéger votre concept.
            </p>
          </div>

          <Link
            href="/contact?need=Cr%C3%A9ation%20de%20SaaS%20%2F%20Sur%20mesure"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm transition-all shrink-0"
          >
            <span>Présenter mon projet de SaaS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
