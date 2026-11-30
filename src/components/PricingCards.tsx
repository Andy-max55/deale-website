import React from "react";
import Link from "next/link";
import { pricingPlans } from "@/data/pricing";
import { Check, ArrowRight, Sparkles, Shield, Layers } from "lucide-react";

interface PricingCardsProps {
  compact?: boolean;
}

export function PricingCards({ compact = false }: PricingCardsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
      {pricingPlans.map((plan) => {
        const isPopular = plan.popular;
        return (
          <div
            key={plan.id}
            className={`relative rounded-2xl flex flex-col justify-between transition-all duration-200 ${
              isPopular
                ? "bg-white border-2 border-blue-600 shadow-glow lg:-translate-y-2"
                : "bg-white border border-slate-200/90 shadow-soft hover:border-slate-300"
            }`}
          >
            {/* Top Popular Ribbon */}
            {plan.badge && (
              <div className="px-6 pt-5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide ${
                    isPopular
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-700 border border-slate-200"
                  }`}
                >
                  {isPopular && <Sparkles className="w-3.5 h-3.5" />}
                  {plan.badge}
                </span>
              </div>
            )}

            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              {/* Plan Title & Audience */}
              <div>
                <h3 className="text-2xl font-heading font-extrabold text-slate-900">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {plan.subtitle}
                </p>
                <div className="mt-3 inline-block px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/70 text-xs font-medium text-slate-600">
                  Cible : {plan.targetAudience}
                </div>
              </div>

              {/* Explicit Visual Separation: 1. Setup Fee vs 2. Monthly Maintenance */}
              <div className="mt-6 space-y-3">
                {/* Block 1: Installation Unique */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      1. Frais d&apos;installation (Unique)
                    </span>
                    {plan.setupFee.launchLabel && (
                      <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-100 text-emerald-800">
                        {plan.setupFee.launchLabel}
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex items-baseline gap-2.5">
                    {plan.setupFee.launchOfferPrice ? (
                      <>
                        <span className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                          {plan.setupFee.launchOfferPrice}
                        </span>
                        {plan.setupFee.standardPrice !== "Sur devis" && (
                          <span className="text-sm font-semibold text-slate-400 line-through">
                            {plan.setupFee.standardPrice}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                        {plan.setupFee.standardPrice}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {plan.setupFee.description}
                  </p>
                </div>

                {/* Block 2: Maintenance & Hébergement Mensuel */}
                <div
                  className={`p-4 rounded-xl border ${
                    isPopular
                      ? "bg-blue-50/60 border-blue-200"
                      : "bg-white border-slate-200/80"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      2. Maintenance & Hébergement
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      Sans engagement
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-1">
                    <span className="text-2xl font-heading font-extrabold text-blue-600">
                      {plan.monthlyFee.price}
                    </span>
                    <span className="text-sm font-medium text-slate-600">
                      {plan.monthlyFee.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {plan.monthlyFee.description}
                  </p>
                </div>
              </div>

              {/* NFC / Physical Support Note */}
              <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs text-amber-900 flex items-start gap-2">
                <Layers className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{plan.nfcHardwareNote}</span>
              </div>

              {/* Features List */}
              <div className="mt-6 pt-6 border-t border-slate-100 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5">
                  Ce qui est inclus dans le pack :
                </p>
                <ul className="space-y-2.5">
                  {plan.highlights.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {!compact && (
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Garanties & Services Deale :
                    </p>
                    <ul className="space-y-2">
                      {plan.includedModules.map((mod) => (
                        <li key={mod} className="flex items-start gap-2 text-xs text-slate-600">
                          <Shield className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="mt-8">
                <Link
                  href={plan.ctaHref}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                    isPopular
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
