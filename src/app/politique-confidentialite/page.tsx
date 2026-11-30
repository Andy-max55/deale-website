import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Politique de Confidentialité & Conformité RGPD",
  description:
    "Politique de confidentialité et de protection des données personnelles (RGPD) de Deale.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Protection des données • RGPD
          </span>
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900">
            Politique de Confidentialité
          </h1>
          <p className="text-sm text-slate-500">
            Chez Deale, la propriété et la sécurité de vos données (et de celles de vos clients) font partie de nos 5 Règles d&apos;Or.
          </p>
        </div>

        {/* 1. Responsable du traitement */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            1. Responsable du traitement des données
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Le responsable du traitement des données collectées sur le site{" "}
            <strong>{siteConfig.url}</strong> est l&apos;entreprise <strong>{siteConfig.name}</strong>{" "}
            (
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-xs font-semibold">
              [À compléter : SIRET / Statut juridique]
            </span>
            ), située à {siteConfig.contact.fullAddress}.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pour toute question relative à vos données personnelles, vous pouvez nous contacter directement à l&apos;adresse :{" "}
            <a href={siteConfig.contact.emailHref} className="text-blue-600 font-semibold">
              {siteConfig.contact.email}
            </a>{" "}
            ou par téléphone au{" "}
            <a href={siteConfig.contact.phoneHref} className="text-blue-600 font-semibold">
              {siteConfig.contact.phoneDisplay}
            </a>
            .
          </p>
        </section>

        {/* 2. Données collectées */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            2. Données collectées via nos formulaires
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Nous appliquons le principe de minimisation des données du Règlement Général sur la Protection des Données (RGPD). Nous ne collectons que les données strictement nécessaires pour répondre à vos demandes :
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-slate-700">
            <li>
              <strong>Formulaire de Contact & Audit gratuit :</strong> Nom, prénom, nom de l&apos;entreprise, numéro de téléphone, adresse email professionnelle, type de besoin et message descriptif.
            </li>
            <li>
              <strong>Formulaire Nous rejoindre (Candidatures) :</strong> Nom, prénom, adresse email, numéro de téléphone, poste visé, lien portfolio/LinkedIn et message de présentation.
            </li>
          </ul>
        </section>

        {/* 3. Finalités et conservation */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            3. Finalités du traitement & Durée de conservation
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Vos informations sont utilisées exclusivement par l&apos;équipe interne de Deale pour :
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-slate-700">
            <li>Organiser votre audit gratuit ou établir un devis sur mesure.</li>
            <li>Assurer le suivi commercial et technique de votre projet SaaS.</li>
            <li>Étudier votre candidature dans le cadre de nos recrutements ou partenariats.</li>
          </ul>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>Aucune revente à des tiers :</strong> Deale ne vend, ne loue et ne cède jamais vos coordonnées à des sociétés tierces. Les données prospects sont conservées pendant une durée maximale de 3 ans à compter du dernier contact, et les candidatures pendant 2 ans.
          </p>
        </section>

        {/* 4. Propriété des données dans nos SaaS clients */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            4. Propriété des données au sein des logiciels SaaS installés chez nos clients
          </h2>
          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-sm text-slate-800 space-y-2 leading-relaxed">
            <p>
              <strong>Engagement contractuel Deale :</strong> Lorsque vous utilisez un logiciel déployé par Deale (Click & Collect, Avis NFC/QR, base clients VIP, CRM), vous demeurez l&apos;unique propriétaire et responsable de traitement de votre fichier client.
            </p>
            <p>
              Deale agit uniquement en qualité de sous-traitant technique au sens de l&apos;article 28 du RGPD et vous garantit un export complet (CSV / Excel) de vos données à tout moment et sans frais.
            </p>
          </div>
        </section>

        {/* 5. Vos droits */}
        <section className="space-y-3">
          <h2 className="text-xl font-heading font-bold text-slate-900">
            5. Vos droits (Accès, rectification, suppression)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Conformément à la loi « Informatique et Libertés » et au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, de portabilité et d&apos;effacement de vos données personnelles. Pour exercer ce droit, envoyez un simple email à{" "}
            <a href={siteConfig.contact.emailHref} className="text-blue-600 font-semibold">
              {siteConfig.contact.email}
            </a>
            . Votre demande sera traitée sous 72 heures ouvrées.
          </p>
        </section>
      </div>
    </div>
  );
}
