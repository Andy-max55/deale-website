"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Star,
  Clock,
  TrendingUp,
  CheckCircle2,
  QrCode,
  Users,
  Bell,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

type TabKey = "orders" | "reviews" | "ops";

export function MockupDashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>("orders");

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Ambient Background Glow */}
      <div
        className="absolute -inset-4 bg-gradient-to-tr from-blue-600/15 via-emerald-500/10 to-indigo-500/15 rounded-3xl blur-2xl -z-10"
        aria-hidden="true"
      />

      {/* Main Window Container */}
      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-card overflow-hidden">
        {/* Top Browser / App Bar */}
        <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="ml-2 text-xs font-mono text-slate-300 bg-slate-800/90 px-2.5 py-0.5 rounded-md border border-slate-700">
              app.deale.fr/cockpit-live
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Synchronisé • 0 % Commission
            </span>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-slate-50/70 border-b border-slate-200/80">
          <div className="p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Click & Collect (Jour)</span>
              <ShoppingBag className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-heading font-extrabold text-slate-900">1 284 €</span>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                +32%
              </span>
            </div>
          </div>

          <div className="p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Note Google Maps</span>
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-heading font-extrabold text-slate-900">4.8 ★</span>
              <span className="text-[11px] font-semibold text-emerald-600">+185 avis</span>
            </div>
          </div>

          <div className="p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Temps gagné</span>
              <Clock className="w-3.5 h-3.5 text-indigo-600" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-heading font-extrabold text-slate-900">8,5 h</span>
              <span className="text-[11px] text-slate-500">/ semaine</span>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-50/40">
            <div className="flex items-center justify-between text-xs text-emerald-800 font-medium mb-1">
              <span>Commissions payées</span>
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-heading font-extrabold text-emerald-600">0,00 €</span>
              <span className="text-[11px] font-semibold text-emerald-700">100% net</span>
            </div>
          </div>
        </div>

        {/* Interactive Switcher inside Mockup */}
        <div className="px-4 pt-3 pb-2 bg-white border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "orders"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Commandes Live (3)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reviews")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "reviews"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Avis NFC & VIP
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ops")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "ops"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Caisse & Stocks
            </button>
          </div>

          <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
            Cliquez sur un onglet pour prévisualiser
          </span>
        </div>

        {/* Dynamic Panel Body */}
        <div className="p-4 sm:p-5 bg-white min-h-[250px] flex flex-col justify-between">
          {activeTab === "orders" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pb-1">
                <span>FLUX CLICK & COLLECT SANS COMMISSION</span>
                <span className="text-blue-600 flex items-center gap-1">
                  <Bell className="w-3.5 h-3.5" /> Impression ticket auto
                </span>
              </div>

              {[
                {
                  id: "#CMD-409",
                  customer: "Karim B. (Client VIP)",
                  items: "2x Menu Signature + 1x Tiramisu Maison",
                  pickup: "Retrait 12h45",
                  amount: "34,50 €",
                  status: "En cuisine",
                  statusColor: "bg-blue-50 text-blue-700 border-blue-200",
                },
                {
                  id: "#CMD-408",
                  customer: "Sophie M.",
                  items: "1x Bowl Falafel + 1x Boisson Artisanale",
                  pickup: "Retrait 12h35",
                  amount: "16,90 €",
                  status: "Prêt au comptoir",
                  statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
                },
                {
                  id: "#CMD-407",
                  customer: "Entreprise Nexa (Commande groupée)",
                  items: "6x Formules Midi Express",
                  pickup: "Retrait 12h30",
                  amount: "89,40 €",
                  status: "Payé en ligne • 0% frais",
                  statusColor: "bg-slate-100 text-slate-700 border-slate-200",
                },
              ].map((order) => (
                <div
                  key={order.id}
                  className="p-3 rounded-xl border border-slate-200/80 hover:border-blue-300/80 bg-slate-50/50 flex items-center justify-between gap-3 transition-all"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-blue-600">
                        {order.id}
                      </span>
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {order.customer}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{order.items}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-heading font-bold text-slate-900">
                      {order.amount}
                    </div>
                    <span
                      className={`inline-block mt-0.5 px-2 py-0.5 text-[10px] font-semibold rounded-md border ${order.statusColor}`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pb-1">
                <span>TUNNEL NFC / QR CODE & ROUE DE FIDÉLITÉ</span>
                <span className="text-emerald-600 flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5" /> 42 scans aujourd&apos;hui
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-950">
                      Derniers avis Google vérifiés
                    </span>
                    <span className="text-xs font-bold text-amber-500">★★★★★</span>
                  </div>
                  <p className="text-xs text-slate-700 italic">
                    &ldquo;Commande prête à l&apos;heure en Click & Collect, équipe super rapide et café offert avec le jeu QR sur la table !&rdquo;
                  </p>
                  <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Publié il y a 14 min via Plaque NFC #03
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-950">
                      Base Clients VIP (RGPD)
                    </span>
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-2xl font-heading font-extrabold text-slate-900">
                    1 184 <span className="text-xs font-normal text-slate-600">contacts</span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Taux d&apos;inscription au mini-jeu après avis :{" "}
                    <strong className="text-blue-700">78 %</strong>
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "ops" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pb-1">
                <span>PILOTAGE DES STOCKS & RÔLES ÉQUIPE</span>
                <span className="text-indigo-600 font-semibold">Export PDF Comptable prêt</span>
              </div>

              <div className="space-y-2">
                {[
                  {
                    item: "Pain Brioché Artisanal (Lot jour)",
                    stock: "48 unités restantes",
                    alert: "Stock optimal",
                    badge: "bg-emerald-50 text-emerald-700",
                  },
                  {
                    item: "Boisson Gingembre Bio 33cl",
                    stock: "6 unités restantes",
                    alert: "Seuil bas — Alerte réassort envoyée",
                    badge: "bg-amber-50 text-amber-700",
                  },
                  {
                    item: "Clôture Caisse & Rôles actifs",
                    stock: "1 Gérant + 3 Employés connectés",
                    alert: "Écart de caisse : 0,00 €",
                    badge: "bg-blue-50 text-blue-700",
                  },
                ].map((row) => (
                  <div
                    key={row.item}
                    className="p-3 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900">{row.item}</div>
                      <div className="text-[11px] text-slate-500">{row.stock}</div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${row.badge}`}>
                      {row.alert}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer Bar inside Mockup */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              Hébergé en France • Données 100 % exportables
            </span>
            <span className="font-semibold text-slate-700 flex items-center gap-1">
              Interface Deale OS v2.6
              <ArrowUpRight className="w-3 h-3 text-blue-600" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
