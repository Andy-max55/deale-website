"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2, ShieldCheck } from "lucide-react";

const NEED_OPTIONS = [
  "Pack Essentiel",
  "Pack Business",
  "Création de SaaS / Sur mesure",
  "Audit gratuit",
  "Autre",
] as const;

type NeedOption = (typeof NEED_OPTIONS)[number];

export function ContactForm() {
  const searchParams = useSearchParams();

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [needType, setNeedType] = useState<NeedOption>("Audit gratuit");
  const [message, setMessage] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  useEffect(() => {
    const needParam = searchParams.get("need");
    if (needParam && NEED_OPTIONS.includes(needParam as NeedOption)) {
      setNeedType(needParam as NeedOption);
    }
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFeedbackMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          company,
          phone,
          email,
          needType,
          message,
          websiteHoneypot,
        }),
      });

      const data = (await response.json()) as {
        success: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.success) {
        setStatus("error");
        setFeedbackMsg(
          data.error || "Une erreur est survenue lors de l'envoi du formulaire."
        );
        return;
      }

      setStatus("success");
      setFeedbackMsg(
        data.message ||
          "Merci ! Votre demande est enregistrée. Nous vous rappelons sous 24h ouvrées."
      );
      setFullName("");
      setCompany("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedbackMsg(
        "Impossible de joindre le serveur. Vous pouvez nous appeler directement au 07 46 44 09 01."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="p-8 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-heading font-extrabold text-slate-900">
          Demande bien reçue !
        </h3>
        <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
          {feedbackMsg}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 transition-colors"
          >
            Envoyer une autre demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot anti-spam caché aux humains */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_hp">Ne pas remplir ce champ</label>
        <input
          id="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      {status === "error" && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-sm text-rose-800">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Nom & Prénom *
          </label>
          <input
            id="fullName"
            type="text"
            required
            placeholder="Ex: Mehdi Benali"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Entreprise / Enseigne
          </label>
          <input
            id="company"
            type="text"
            placeholder="Ex: Burger Artisan / PME Services"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Téléphone direct *
          </label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="Ex: 06 12 34 56 78"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Email professionnel *
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="contact@votre-entreprise.fr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="needType"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
        >
          Type de besoin *
        </label>
        <select
          id="needType"
          value={needType}
          onChange={(e) => setNeedType(e.target.value as NeedOption)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
        >
          {NEED_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
        >
          Votre activité & vos objectifs *
        </label>
        <textarea
          id="message"
          rows={4}
          required
          placeholder="Décrivez votre fonctionnement actuel (commandes, avis Google, fichiers Excel, projet de SaaS...) et ce que vous aimeriez automatiser."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 shadow-sm hover:shadow transition-all"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Envoi en cours...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Envoyer ma demande & planifier l&apos;échange</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-1">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Zéro démarchage abusif • Vos informations restent 100 % confidentielles (RGPD).
        </span>
      </div>
    </form>
  );
}
