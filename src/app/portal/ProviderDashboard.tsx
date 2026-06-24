"use client";

import { useState } from "react";
import Link from "next/link";
import { mockAgreements, mockEnquiries, mockStock } from "@/data/admin";
import { vehicles } from "@/data/vehicles";
import { formatCurrency } from "@/lib/finance";

type Tab = "overview" | "enquiries" | "agreements" | "stock";

export default function ProviderDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("overview");
  const [enquiries, setEnquiries] = useState(mockEnquiries);

  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const activeAgreements = mockAgreements.filter((a) => a.status === "Active").length;
  const overdueAgreements = mockAgreements.filter((a) => a.status === "Overdue").length;
  const availableStock = mockStock.filter((s) => s.status === "Available").length;
  const totalMonthly = mockAgreements
    .filter((a) => a.status === "Active")
    .reduce((sum, a) => sum + a.monthlyPayment, 0);

  function updateEnquiryStatus(id: string, status: typeof enquiries[0]["status"]) {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  }

  const tabs: { key: Tab; label: string; badge?: number }[] = [
    { key: "overview", label: "Overview" },
    { key: "enquiries", label: "Enquiries", badge: newEnquiries },
    { key: "agreements", label: "Agreements", badge: overdueAgreements || undefined },
    { key: "stock", label: "Stock" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Provider Dashboard</p>
          <h1 className="text-2xl font-bold text-slate-900">Gralera Auto Admin</h1>
          <p className="mt-0.5 text-sm text-slate-500">admin@graleraauto.co.zw</p>
        </div>
        <button
          onClick={onLogout}
          className="self-start rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand hover:text-brand"
        >
          Log out
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              tab === t.key
                ? "bg-brand text-white shadow-sm"
                : "text-slate-600 hover:text-brand"
            }`}
          >
            {t.label}
            {t.badge ? (
              <span className={`rounded-full px-1.5 py-0.5 text-xs font-bold ${tab === t.key ? "bg-white/25 text-white" : "bg-red-500 text-white"}`}>
                {t.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard label="New enquiries" value={newEnquiries} color="blue" />
            <StatCard label="Active agreements" value={activeAgreements} color="green" />
            <StatCard label="Overdue payments" value={overdueAgreements} color="red" />
            <StatCard label="Vehicles available" value={availableStock} color="slate" />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900">Monthly income from agreements</h2>
            <p className="mt-1 text-3xl font-bold text-brand-dark">{formatCurrency(totalMonthly)}/mo</p>
            <p className="mt-1 text-xs text-slate-400">Across {activeAgreements} active hire purchase agreements</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-3 font-semibold text-slate-900">Recent enquiries</h2>
              <ul className="space-y-3">
                {enquiries.slice(0, 3).map((e) => (
                  <li key={e.id} className="flex items-start justify-between gap-2 text-sm">
                    <div>
                      <p className="font-semibold text-slate-900">{e.customerName}</p>
                      <p className="text-slate-500 text-xs">{e.vehicle}</p>
                    </div>
                    <EnquiryBadge status={e.status} />
                  </li>
                ))}
              </ul>
              <button onClick={() => setTab("enquiries")} className="mt-3 text-xs font-semibold text-brand hover:underline">
                View all enquiries →
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-3 font-semibold text-slate-900">Overdue agreements</h2>
              {overdueAgreements === 0 ? (
                <p className="text-sm text-slate-500">No overdue agreements 🎉</p>
              ) : (
                <ul className="space-y-3">
                  {mockAgreements.filter((a) => a.status === "Overdue").map((a) => (
                    <li key={a.id} className="flex items-start justify-between gap-2 text-sm">
                      <div>
                        <p className="font-semibold text-slate-900">{a.customerName}</p>
                        <p className="text-xs text-slate-500">{a.vehicle}</p>
                      </div>
                      <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600">Overdue</span>
                    </li>
                  ))}
                </ul>
              )}
              <button onClick={() => setTab("agreements")} className="mt-3 text-xs font-semibold text-brand hover:underline">
                View all agreements →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ENQUIRIES */}
      {tab === "enquiries" && (
        <div className="mt-6 space-y-4">
          <h2 className="font-semibold text-slate-900">All Enquiries</h2>
          {enquiries.map((e) => (
            <div key={e.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono">{e.id}</span>
                    <EnquiryBadge status={e.status} />
                  </div>
                  <p className="mt-1 font-bold text-slate-900">{e.customerName}</p>
                  <p className="text-sm text-brand font-medium">{e.vehicle}</p>
                  <p className="mt-1 text-sm text-slate-600 italic">"{e.message}"</p>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
                    <a href={`tel:${e.phone}`} className="hover:text-brand">{e.phone}</a>
                    <a href={`mailto:${e.email}`} className="hover:text-brand">{e.email}</a>
                    <span>{e.date}</span>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  {(["New", "Contacted", "In Progress", "Closed"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => updateEnquiryStatus(e.id, s)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        e.status === s
                          ? "bg-brand text-white"
                          : "border border-slate-200 text-slate-600 hover:border-brand hover:text-brand"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AGREEMENTS */}
      {tab === "agreements" && (
        <div className="mt-6">
          <h2 className="font-semibold text-slate-900">All Agreements</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-5 py-3">Ref</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3 hidden md:table-cell">Vehicle</th>
                  <th className="px-5 py-3 hidden sm:table-cell">Monthly</th>
                  <th className="px-5 py-3 hidden lg:table-cell">Progress</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockAgreements.map((a) => {
                  const pct = Math.round((a.paymentsMade / a.termMonths) * 100);
                  return (
                    <tr key={a.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-mono text-xs text-slate-500">{a.id}</td>
                      <td className="px-5 py-4 font-semibold text-slate-900">{a.customerName}</td>
                      <td className="px-5 py-4 hidden md:table-cell text-slate-600">{a.vehicle}</td>
                      <td className="px-5 py-4 hidden sm:table-cell font-semibold text-slate-900">{formatCurrency(a.monthlyPayment)}/mo</td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                            <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-slate-500">{pct}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4"><AgreementBadge status={a.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STOCK */}
      {tab === "stock" && (
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Vehicle Stock</h2>
            <Link
              href="/catalogue"
              className="text-xs font-semibold text-brand hover:underline"
            >
              View public catalogue →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockStock.map((s) => {
              const v = vehicles.find((x) => x.id === s.id);
              if (!v) return null;
              return (
                <div key={s.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div>
                    <p className="font-semibold text-slate-900">{v.year} {v.make}</p>
                    <p className="text-sm text-slate-500">{v.model}</p>
                    <p className="text-sm font-semibold text-brand-dark mt-1">{formatCurrency(v.price)}</p>
                  </div>
                  <StockBadge status={s.status} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colors: Record<string, string> = {
    blue: "text-brand-dark",
    green: "text-emerald-600",
    red: "text-red-600",
    slate: "text-slate-900",
  };
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className={`mt-1 text-3xl font-bold ${colors[color]}`}>{value}</p>
    </div>
  );
}

function EnquiryBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-amber-50 text-amber-700",
    "In Progress": "bg-purple-50 text-purple-600",
    Closed: "bg-slate-100 text-slate-500",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>{status}</span>;
}

function AgreementBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-emerald-50 text-emerald-600",
    Completed: "bg-slate-100 text-slate-500",
    Overdue: "bg-red-50 text-red-600",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>{status}</span>;
}

function StockBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Available: "bg-emerald-50 text-emerald-600",
    Reserved: "bg-amber-50 text-amber-700",
    Sold: "bg-slate-100 text-slate-500",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>{status}</span>;
}
