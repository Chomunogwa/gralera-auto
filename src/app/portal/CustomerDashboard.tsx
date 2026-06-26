"use client";

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { buildSchedule, mockAgreement } from "@/data/portal";
import { DEFAULT_HP_TERMS } from "@/data/vehicles";
import { useVehicles } from "@/context/vehicles";
import { formatCurrency, monthlyPayment } from "@/lib/finance";

type Tab = "account" | "browse";

export default function CustomerDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("account");
  const { vehicles } = useVehicles();

  const schedule = buildSchedule();
  const totalFinanced = mockAgreement.cashPrice - mockAgreement.deposit;
  const totalPaid = mockAgreement.paymentsMade * mockAgreement.monthlyPayment;
  const outstanding = Math.max(totalFinanced - totalPaid, 0);
  const remaining = mockAgreement.termMonths - mockAgreement.paymentsMade;
  const nextPayment = schedule.find((r) => r.status === "Due next");
  const progressPct = Math.round((mockAgreement.paymentsMade / mockAgreement.termMonths) * 100);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Customer Portal</p>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {mockAgreement.customerName.split(" ")[0]}
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">{mockAgreement.vehicle}</p>
        </div>
        <button
          onClick={onLogout}
          className="self-start rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand hover:text-brand"
        >
          Log out
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
        <button
          onClick={() => setTab("account")}
          className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
            tab === "account" ? "bg-brand text-white shadow-sm" : "text-slate-600 hover:text-brand"
          }`}
        >
          My Agreement
        </button>
        <button
          onClick={() => setTab("browse")}
          className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
            tab === "browse" ? "bg-brand text-white shadow-sm" : "text-slate-600 hover:text-brand"
          }`}
        >
          Browse Stock
        </button>
      </div>

      {/* ── MY AGREEMENT TAB ── */}
      {tab === "account" && (
        <div className="mt-6 space-y-6">
          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <SummaryCard label="Outstanding balance" value={formatCurrency(outstanding)} highlight />
            <SummaryCard label="Monthly payment" value={`${formatCurrency(mockAgreement.monthlyPayment)}/mo`} />
            <SummaryCard label="Payments made" value={`${mockAgreement.paymentsMade} of ${mockAgreement.termMonths}`} />
            <SummaryCard label="Remaining" value={`${remaining} months`} />
          </div>

          {/* Progress bar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-700">Repayment progress</span>
              <span className="font-bold text-brand">{progressPct}% complete</span>
            </div>
            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-brand-dark transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-400">
              <span>Started {mockAgreement.paymentsMade} months ago</span>
              <span>{remaining} months remaining</span>
            </div>
          </div>

          {/* Next payment alert */}
          {nextPayment && (
            <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
              <div>
                <p className="text-sm font-bold text-amber-800">Next payment due</p>
                <p className="text-xs text-amber-700">Instalment #{nextPayment.number} — please ensure funds are available</p>
              </div>
              <span className="text-lg font-bold text-amber-800">{formatCurrency(nextPayment.amount)}</span>
            </div>
          )}

          {/* Agreement details */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900">Agreement details</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <Detail label="Cash price" value={formatCurrency(mockAgreement.cashPrice)} />
              <Detail label="Deposit paid" value={formatCurrency(mockAgreement.deposit)} />
              <Detail label="Amount financed" value={formatCurrency(totalFinanced)} />
              <Detail label="Monthly payment" value={formatCurrency(mockAgreement.monthlyPayment)} />
              <Detail label="Finance charge" value={`${mockAgreement.apr}% pa`} />
              <Detail label="Term" value={`${mockAgreement.termMonths} months`} />
            </dl>
          </div>

          {/* Payment schedule */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 className="font-semibold text-slate-900">Payment schedule</h2>
              <span className="text-xs text-slate-400">{mockAgreement.termMonths} instalments total</span>
            </div>
            <div className="max-h-80 overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
                  <tr>
                    <th className="px-5 py-3">No.</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="hidden px-5 py-3 sm:table-cell">Balance after</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {schedule.map((row) => (
                    <tr key={row.number} className={row.status === "Due next" ? "bg-amber-50" : ""}>
                      <td className="px-5 py-3 font-medium text-slate-900">#{row.number}</td>
                      <td className="px-5 py-3">{formatCurrency(row.amount)}</td>
                      <td className="px-5 py-3"><StatusBadge status={row.status} /></td>
                      <td className="hidden px-5 py-3 text-slate-500 sm:table-cell">{formatCurrency(row.balanceAfter)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── BROWSE STOCK TAB ── */}
      {tab === "browse" && (
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Available vehicles</h2>
              <p className="mt-0.5 text-sm text-slate-500">
                All vehicles available on IFS hire purchase. Click any car to see the full breakdown.
              </p>
            </div>
            <Link
              href="/qualify"
              className="hidden rounded-full border border-brand px-4 py-2 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white sm:block"
            >
              Check eligibility
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => {
              const deposit = Math.round(vehicle.price * DEFAULT_HP_TERMS.depositRate);
              const monthly = monthlyPayment(
                vehicle.price,
                deposit,
                DEFAULT_HP_TERMS.apr,
                DEFAULT_HP_TERMS.termMonths
              );
              return (
                <Link
                  key={vehicle.id}
                  href={`/catalogue/${vehicle.id}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={vehicle.image}
                      alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {vehicle.featured && (
                      <span className="absolute left-3 top-3 rounded bg-emerald-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                      {vehicle.make} · {vehicle.year}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">{vehicle.model}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {vehicle.bodyType} · {vehicle.fuelType} · {vehicle.mileage.toLocaleString()} mi
                    </p>
                    <div className="mt-3 flex items-end justify-between border-t border-slate-100 pt-3">
                      <div>
                        <p className="text-xs text-slate-400">Cash price</p>
                        <p className="text-sm font-semibold text-slate-900">{formatCurrency(vehicle.price)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Est. monthly</p>
                        <p className="text-base font-bold text-brand-dark">{formatCurrency(monthly)}/mo</p>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-brand/20 bg-brand/5 p-5 text-center">
            <p className="text-sm font-semibold text-slate-700">
              Interested in a vehicle? Enquire directly or check your eligibility first.
            </p>
            <div className="mt-3 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/qualify"
                className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Check eligibility
              </Link>
              <Link
                href="/enquire"
                className="rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand"
              >
                Make an enquiry
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className={`mt-1 text-xl font-bold ${highlight ? "text-brand-dark" : "text-slate-900"}`}>{value}</p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className="mt-0.5 font-semibold text-slate-900">{value}</dd>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Paid: "bg-emerald-50 text-emerald-600",
    "Due next": "bg-amber-50 text-amber-700",
    Upcoming: "bg-slate-100 text-slate-500",
  };
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}
