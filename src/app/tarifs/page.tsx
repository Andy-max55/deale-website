import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PricingCards } from "@/components/PricingCards";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  comparisonRows,
  hardwarePolicyBanner,
  billingRules,
} from "@/data/pricing";
import { siteConfig } from "@/data/siteConfig";
import {
  Check,
  Minus,
  QrCode,
  ShieldCheck,
  ArrowRight,
  Phone,
  HelpCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tarifs & Packs — Installation Clé en Main & Maintenance Mensuelle",
  description:
    "Transparence totale sur les prix Deale : Pack Essentiel (190 € + 49 €/mois), Pack Business (dès 190 € + 97 €/mois) et Sur Mesure (dès 1 200 €). 0 % commission.",
  openGraph: {
    title: "Tarifs Deale — Zéro frais cachés, 0 % de commission sur vos ventes",
    description:
      "Comparez nos packs Essentiel, Business et Sur Mesure. Supports NFC/QR au prix coûtant et sans engagement longue durée.",
  },
};

function renderCellValue(val: string | boolean) {
  if (typeof val === "boolean") {
    return val ? (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
        <Check className="w-4 h-4" />
      </span>
    ) : (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-400">
        <Minus className="w-3.5 h-3.5" />
      </span>
    );
  }
  return <span className="text-xs sm:text-sm font-semibold text-slate-800">{val}</span>;
}

export default function TarifsPage() {
  const categories = Array.from(new Set(comparisonRows.map((r) => r.category)));

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="py-16 lg:py-24 bg-grid-slate border-b border-slate-200/80 relative">
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/90 to-white pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200/70">
              Transparence Totale • Zéro Commission
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
              Un investissement clair. Aucune mauvaise surprise.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Chez Deale, nous séparons clairement les <strong>frais d&apos;installation uniques</strong> (mise en route, design, paramétrage et formation) du <strong>forfait mensuel de maintenance & hébergement</strong> sans engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Main Pricing Cards */}
      <section className="py-16 lg:py-20 bg-slate-50/60 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PricingCards compact={false} />

          {/* Physical NFC / QR Supports Policy Box */}
          <div className="mt-12 rounded-2xl bg-white border border-blue-200/90 p-6 sm:p-8 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                  <QrCode className="w-4 h-4" />
                  <span>Politique Matériel & Supports Physiques</span>
                </div>
                <h2 className="text-xl font-heading font-extrabold text-slate-900">
                  {hardwarePolicyBanner.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {hardwarePolicyBanner.description}
                </p>
              </div>
              <div className="lg:col-span-4 bg-slate-50 p-5 rounded-xl border border-slate-200/80 space-y-2">
                {hardwarePolicyBanner.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                  >
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Feature-by-Feature Comparison Table */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Comparatif Détaillé
            </span>
            <h2 className="text-3xl font-heading font-extrabold text-slate-900">
              Comparez les packs fonctionnalité par fonctionnalité
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Tout ce qui est écrit ci-dessous est contractuel et livré clé en main.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/90 shadow-soft">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-4 px-6 text-xs font-heading font-bold uppercase tracking-wider w-2/5">
                    Fonctionnalités & Services
                  </th>
                  <th className="py-4 px-4 text-center text-xs font-heading font-bold uppercase tracking-wider w-1/5">
                    Pack Essentiel
                    <div className="text-[11px] font-normal text-slate-300 mt-0.5">
                      190 € + 49 €/mois
                    </div>
                  </th>
                  <th className="py-4 px-4 text-center text-xs font-heading font-bold uppercase tracking-wider bg-blue-600 w-1/5">
                    Pack Business
                    <div className="text-[11px] font-normal text-blue-100 mt-0.5">
                      Dès 190 € + 97 €/mois
                    </div>
                  </th>
                  <th className="py-4 px-4 text-center text-xs font-heading font-bold uppercase tracking-wider w-1/5">
                    Sur Mesure & SaaS
                    <div className="text-[11px] font-normal text-slate-300 mt-0.5">
                      Dès 1 200 € + 300-800 €/m
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 bg-white">
                {categories.map((category) => {
                  const rows = comparisonRows.filter((r) => r.category === category);
                  return (
                    <React.Fragment key={category}>
                      <tr className="bg-slate-50/90">
                        <td
                          colSpan={4}
                          className="py-3 px-6 text-xs font-heading font-extrabold uppercase tracking-wider text-slate-700"
                        >
                          {category}
                        </td>
                      </tr>
                      {rows.map((row) => (
                        <tr
                          key={row.feature}
                          className="hover:bg-slate-50/60 transition-colors"
                        >
                          <td className="py-4 px-6 text-sm font-medium text-slate-800">
                            {row.feature}
                          </td>
                          <td className="py-4 px-4 text-center">
                            {renderCellValue(row.essentiel)}
                          </td>
                          <td className="py-4 px-4 text-center bg-blue-50/30">
                            {renderCellValue(row.business)}
                          </td>
                          <td className="py-4 px-4 text-center">
                            {renderCellValue(row.surMesure)}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Billing Rules & FAQ Interactive */}
      <section className="py-20 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Règles de facturation */}
          <div>
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                Charte de Facturation Deale
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                Nos 3 règles de facturation limpides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {billingRules.map((rule, idx) => (
                <div
                  key={rule.title}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-soft space-y-2.5"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-blue-50 text-blue-600 font-heading font-bold text-xs">
                    0{idx + 1}
                  </span>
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

          {/* Interactive FAQ Accordion */}
          <div>
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                <HelpCircle className="w-4 h-4" />
                Questions Fréquentes
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                Tout savoir sur l&apos;engagement, la maintenance et vos données
              </h2>
            </div>

            <FaqAccordion />
          </div>

          {/* Direct Help Banner */}
          <div className="max-w-3xl mx-auto rounded-2xl bg-slate-900 text-white p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-heading font-bold">
                Une question spécifique sur votre projet ou l&apos;Offre Pilote ?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Appelez-nous directement ou demandez votre chiffrage gratuit sous 24h.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors"
              >
                <span>Demander un devis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
