"use client";

import React, { useState } from "react";
import { jobOpenings } from "@/data/team";
import { CareerForm } from "@/components/CareerForm";
import {
  Briefcase,
  MapPin,
  CheckCircle2,
  ArrowDown,
  Sparkles,
} from "lucide-react";

export function CareersInteractive() {
  const [selectedRole, setSelectedRole] = useState<string>(
    jobOpenings[0]?.title || "Candidature spontanée"
  );

  function handleSelectJob(title: string) {
    setSelectedRole(title);
    const formEl = document.getElementById("candidature-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="space-y-20">
      {/* Liste des 3 opportunités ouvertes */}
      <div className="space-y-8">
        {jobOpenings.map((job) => (
          <div
            key={job.id}
            className="rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-9 shadow-soft hover:border-blue-400/70 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/70">
                    {job.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                    {job.contractType}
                  </span>
                </div>
                <h3 className="text-2xl font-heading font-extrabold text-slate-900">
                  {job.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                    Rémunération : {job.compensation}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelectJob(job.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all shrink-0"
              >
                <span>Postuler à cette offre</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {job.summary}
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Vos missions concrètes :
                </h4>
                <ul className="space-y-2">
                  {job.missions.map((m) => (
                    <li
                      key={m}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Ce que nous recherchons :
                </h4>
                <ul className="space-y-2">
                  {job.profileWanted.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Formulaire de candidature */}
      <div
        id="candidature-form"
        className="scroll-mt-24 max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-card"
      >
        <div className="space-y-2 mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Candidature directe
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
            Rejoindre l&apos;aventure Deale
          </h2>
          <p className="text-sm text-slate-600">
            Pas besoin de lettre de motivation formelle : montrez-nous ce que vous aimez construire ou vendre.
          </p>
        </div>

        <CareerForm preselectedRole={selectedRole} />
      </div>
    </div>
  );
}
