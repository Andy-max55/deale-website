"use client";

import React, { useState } from "react";
import { jobOpenings } from "@/data/team";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface CareerFormProps {
  preselectedRole?: string;
}

export function CareerForm({ preselectedRole }: CareerFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [targetRole, setTargetRole] = useState(
    preselectedRole || jobOpenings[0]?.title || "Candidature spontanée"
  );
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [message, setMessage] = useState("");
  const [companyHoneypot, setCompanyHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  // Permet de mettre à jour si l'utilisateur clique sur une carte d'offre
  React.useEffect(() => {
    if (preselectedRole) {
      setTargetRole(preselectedRole);
    }
  }, [preselectedRole]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFeedbackMsg("");

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          targetRole,
          portfolioUrl,
          message,
          companyHoneypot,
        }),
      });

      const data = (await response.json()) as {
        success: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.success) {
        setStatus("error");
        setFeedbackMsg(data.error || "Erreur lors de l'envoi de votre candidature.");
        return;
      }

      setStatus("success");
      setFeedbackMsg(
        data.message ||
          "Merci ! Votre candidature a bien été enregistrée par l'équipe Deale."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setPortfolioUrl("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedbackMsg(
        "Impossible de soumettre le formulaire. Envoyez-nous directement votre profil sur contact@deale.fr."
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
          Candidature envoyée avec succès !
        </h3>
        <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
          {feedbackMsg}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 transition-colors"
        >
          Envoyer une autre candidature
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot anti-spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_hp">Ne pas remplir</label>
        <input
          id="company_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyHoneypot}
          onChange={(e) => setCompanyHoneypot(e.target.value)}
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
            htmlFor="career-name"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Nom & Prénom *
          </label>
          <input
            id="career-name"
            type="text"
            required
            placeholder="Votre nom complet"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="career-email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Email *
          </label>
          <input
            id="career-email"
            type="email"
            required
            placeholder="prenom@email.fr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="career-phone"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Téléphone *
          </label>
          <input
            id="career-phone"
            type="tel"
            required
            placeholder="06 00 00 00 00"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="career-role"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Poste ou partenariat visé *
          </label>
          <select
            id="career-role"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
          >
            {jobOpenings.map((job) => (
              <option key={job.id} value={job.title}>
                {job.title}
              </option>
            ))}
            <option value="Candidature spontanée">Candidature spontanée</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="career-portfolio"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
        >
          Lien GitHub, Portfolio ou LinkedIn
        </label>
        <input
          id="career-portfolio"
          type="url"
          placeholder="https://linkedin.com/in/... ou https://github.com/..."
          value={portfolioUrl}
          onChange={(e) => setPortfolioUrl(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-all"
        />
      </div>

      <div>
        <label
          htmlFor="career-message"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
        >
          Message / Pourquoi Deale ? *
        </label>
        <textarea
          id="career-message"
          rows={4}
          required
          placeholder="Parlez-nous concrètement de ce que vous avez déjà construit ou vendu, de vos disponibilités et de ce qui vous attire chez Deale."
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
            <span>Transmission en cours...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Envoyer ma candidature</span>
          </>
        )}
      </button>
    </form>
  );
}
