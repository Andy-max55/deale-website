import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Top Banner inside Footer */}
      <div className="border-b border-slate-800/80 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <p className="text-sm font-medium text-slate-200">
              Studio disponible pour de nouveaux déploiements en Île-de-France & à distance
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              100 % Propriétaire & Conforme RGPD
            </span>
            <span className="hidden md:inline text-slate-700">•</span>
            <span className="hidden md:flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-400" />
              {siteConfig.contact.availability}
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-heading font-bold text-lg">
                D
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-white">
                Deale<span className="text-blue-500">.</span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Studio de création de SaaS métiers, d&apos;outils d&apos;automatisation et de solutions digitales clés en main pour les restaurants, commerces, artisans, PME et créateurs de SaaS.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{siteConfig.contact.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-white font-semibold hover:text-blue-400 transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Solutions Column (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
              Solutions & SaaS
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/solutions#deale-food-retail"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Deale Food & Retail (Click & Collect)
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#deale-reviews-fidelite"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Deale Reviews & Fidélité (NFC / QR)
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#deale-ops-gestion"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Deale Ops & Gestion PME
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions#deale-creation-ia"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Deale Création SaaS & Agents IA
                </Link>
              </li>
              <li>
                <Link
                  href="/tarifs"
                  className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1 pt-1"
                >
                  Voir les Packs & Tarifs
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Entreprise Column (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
              Entreprise
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/a-propos" className="text-slate-400 hover:text-white transition-colors">
                  À propos & Équipe
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="text-slate-400 hover:text-white transition-colors">
                  Nos Tarifs & FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/nous-rejoindre"
                  className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <span>Nous rejoindre</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-blue-500/20 text-blue-300 rounded">
                    3 postes
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Demander un audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Légal & Engagements Column (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
              Légal & Conformité
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-confidentialite"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Politique de confidentialité (RGPD)
                </Link>
              </li>
            </ul>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <p className="text-xs font-semibold text-white">
                Besoin d&apos;un chiffrage rapide ?
              </p>
              <p className="text-xs text-slate-400">
                Appelez-nous directement ou réservez votre audit gratuit de 30 minutes.
              </p>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 pt-1"
              >
                <Phone className="w-3.5 h-3.5" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Deale. Tous droits réservés.</p>
          <p>
            Conçu et développé avec exigence à{" "}
            <span className="text-slate-300 font-medium">Évry-Courcouronnes (91000)</span> — France.
          </p>
        </div>
      </div>
    </footer>
  );
}
