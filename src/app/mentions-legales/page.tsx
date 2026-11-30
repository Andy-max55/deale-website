import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description: "Mentions légales officielles du site Deale (deale.fr) basé à Évry-Courcouronnes (91000).",
};

export default function MentionsLegalesPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Informations Légales
          </span>
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
            Mentions Légales
          </h1>
          <p className="text-sm text-slate-500">
            Conformément aux dispositions des articles 6-III et 19 de la Loi n° 2004-575 du 21 juin 2004 pour la Confiance dans l&apos;économie numérique (LCEN).
          </p>
        </div>

        {/* 1. Éditeur du site */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            1. Éditeur du site
          </h2>
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700 space-y-2 leading-relaxed">
            <p>
              <strong>Nom commercial :</strong> {siteConfig.name}
            </p>
            <p>
              <strong>Statut juridique & Dénomination sociale :</strong>{" "}
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs font-semibold">
                [À compléter : Statut juridique (ex: SAS / Micro-entreprise) & Raison sociale]
              </span>
            </p>
            <p>
              <strong>Numéro SIRET / RCS :</strong>{" "}
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs font-semibold">
                [À compléter : SIRET / Numéro RCS Évry]
              </span>
            </p>
            <p>
              <strong>Numéro de TVA intracommunautaire :</strong>{" "}
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs font-semibold">
                [À compléter : Numéro de TVA ou mention &ldquo;TVA non applicable, art. 293 B du CGI&rdquo;]
              </span>
            </p>
            <p>
              <strong>Siège social :</strong>{" "}
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs font-semibold">
                [À compléter : Adresse postale exacte]
              </span>
              , {siteConfig.contact.postalCode} {siteConfig.contact.city}, {siteConfig.contact.country}.
            </p>
            <p>
              <strong>Directeur de la publication :</strong>{" "}
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs font-semibold">
                [À compléter : Prénom et Nom du représentant légal]
              </span>
            </p>
            <p>
              <strong>Téléphone :</strong>{" "}
              <a href={siteConfig.contact.phoneHref} className="text-blue-600 font-semibold">
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>
            <p>
              <strong>Email :</strong>{" "}
              <a href={siteConfig.contact.emailHref} className="text-blue-600 font-semibold">
                {siteConfig.contact.email}
              </a>
            </p>
          </div>
        </section>

        {/* 2. Hébergement */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            2. Hébergement du site
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Le site <strong>{siteConfig.url}</strong> est hébergé par :
          </p>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700 space-y-1">
            <p>
              <strong>Hébergeur :</strong> Vercel Inc. (ou{" "}
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs font-semibold">
                [À compléter si autre hébergeur : OVH / Scaleway / Hetzner]
              </span>
              )
            </p>
            <p>
              <strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina, CA 91723 (Infrastructure Edge Européenne — Paris, France).
            </p>
          </div>
        </section>

        {/* 3. Propriété intellectuelle */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            3. Propriété intellectuelle
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            L&apos;ensemble des éléments constituant le site Deale (textes, architecture logicielle, maquettes d&apos;interfaces, charte graphique, logos et structure de code) est la propriété exclusive de <strong>{siteConfig.name}</strong>, sauf mention contraire explicite. Toute reproduction, représentation, modification ou adaptation totale ou partielle du site sans autorisation écrite préalable est strictement interdite.
          </p>
        </section>

        {/* 4. Responsabilité */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            4. Limitation de responsabilité
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Deale s&apos;efforce d&apos;assurer au mieux de ses possibilités l&apos;exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, les tarifs, offres de lancement et études de cas sont présentés à titre indicatif et font systématiquement l&apos;objet d&apos;un devis ou contrat de prestation détaillé validé entre Deale et le client professionnel.
          </p>
        </section>
      </div>
    </div>
  );
}
