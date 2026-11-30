import React, { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { ContactForm } from "@/components/ContactForm";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Audit Gratuit — Évry-Courcouronnes (91) & Île-de-France",
  description:
    "Appelez Deale au 07 46 44 09 01, écrivez à contact@deale.fr ou demandez votre audit gratuit de 30 minutes. Réponse garantie sous 24h ouvrées.",
  openGraph: {
    title: "Contacter Deale — Réservez votre Audit Gratuit ou demandez un Devis",
    description:
      "Basés à Évry-Courcouronnes (91000). Disponibles du lundi au samedi de 9h à 19h.",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-14 lg:py-20 bg-grid-slate border-b border-slate-200/80 relative">
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/90 to-white pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              {siteConfig.contact.responseGuarantee}
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
              Parlons concrètement de votre projet ou de vos opérations.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Que vous souhaitiez déployer un système Click & Collect sans commission, automatiser vos avis Google ou chiffrer la création d&apos;un SaaS sur mesure, notre équipe vous répond sous 24h ouvrées.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Layout */}
      <section className="py-16 lg:py-24 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT COLUMN: Direct Coordinates & Reassurance (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-slate-900 text-white p-7 sm:p-9 space-y-7 shadow-card">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                    Coordonnées directes
                  </span>
                  <h2 className="text-2xl font-heading font-extrabold text-white mt-1">
                    Échangez avec un interlocuteur humain en France
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    Pas de standard téléphonique automatisé : vous parlez directement à l&apos;équipe projet basée à Évry-Courcouronnes.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-800">
                  {/* Téléphone */}
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="p-4 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 flex items-center gap-4 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">
                        Ligne directe & WhatsApp Pro
                      </div>
                      <div className="text-lg font-heading font-extrabold text-white">
                        {siteConfig.contact.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={siteConfig.contact.emailHref}
                    className="p-4 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 flex items-center gap-4 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Email professionnel</div>
                      <div className="text-base font-heading font-bold text-white">
                        {siteConfig.contact.email}
                      </div>
                    </div>
                  </a>

                  {/* Localisation */}
                  <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-800 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-800 text-blue-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Localisation & Déplacements</div>
                      <div className="text-sm font-semibold text-white">
                        {siteConfig.contact.fullAddress}
                      </div>
                    </div>
                  </div>

                  {/* Horaires */}
                  <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-800 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-800 text-amber-400 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Horaires de disponibilité</div>
                      <div className="text-sm font-semibold text-white">
                        {siteConfig.contact.availability}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Que se passe-t-il après l'envoi ? */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-soft space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Déroulement de votre Audit Gratuit (30 min)</span>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>1. Diagnostic rapide :</strong> nous faisons le point par téléphone ou dans votre établissement sur vos outils actuels.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>2. Démonstration en direct :</strong> vous testez sur smartphone nos interfaces Click & Collect, NFC/QR ou back-office.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>3. Chiffrage clair :</strong> proposition forfaitaire précise sans aucun engagement d&apos;achat.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* RIGHT COLUMN: Qualified Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-card">
                <div className="mb-7 space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Formulaire Qualifié
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                    Demander un audit gratuit ou un chiffrage
                  </h2>
                  <p className="text-sm text-slate-600">
                    Remplissez ces informations en 1 minute. Réponse garantie sous 24h ouvrées.
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="p-8 text-center text-sm text-slate-500">
                      Chargement du formulaire...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
