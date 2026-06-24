"use client";

import { buildSchedule, mockAgreement } from "@/data/portal";
import { formatCurrency } from "@/lib/finance";

export default function CustomerDashboard({ onLogout }: { onLogout: () => void }) {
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

      {/* Summary cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <SummaryCard label="Outstanding balance" value={formatCurrency(outstanding)} highlight />
        <SummaryCard label="Monthly payment" value={`${formatCurrency(mockAgreement.monthlyPayment)}/mo`} />
        <SummaryCard label="Payments made" value={`${mockAgreement.paymentsMade} of ${mockAgreement.termMonths}`} />
        <SummaryCard label="Remaining" value={`${remaining} months`} />
      </div>

      {/* Progress bar */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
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
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
          <div>
            <p className="text-sm font-bold text-amber-800">Next payment due</p>
            <p className="text-xs text-amber-700">Instalment #{nextPayment.number} — please ensure funds are available</p>
          </div>
          <span className="text-lg font-bold text-amber-800">{formatCurrency(nextPayment.amount)}</span>
        </div>
      )}

      {/* Agreement details */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-900">Agreement details</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
          <Detail label="Cash price" value={formatCurrency(mockAgreement.cashPrice)} />
          <Detail label="Deposit paid" value={formatCurrency(mockAgreement.deposit)} />
          <Detail label="Amount financed" value={formatCurrency(totalFinanced)} />
          <Detail label="Monthly payment" value={formatCurrency(mockAgreement.monthlyPayment)} />
          <Detail label="APR" value={`${mockAgreement.apr}%`} />
          <Detail label="Term" value={`${mockAgreement.termMonths} months`} />
        </dl>
      </div>

      {/* Payment schedule table */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4 flex items-center justify-between">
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
                <th className="px-5 py-3 hidden sm:table-cell">Balance after</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedule.map((row) => (
                <tr key={row.number} className={row.status === "Due next" ? "bg-amber-50" : ""}>
                  <td className="px-5 py-3 font-medium text-slate-900">#{row.number}</td>
                  <td className="px-5 py-3">{formatCurrency(row.amount)}</td>
                  <td className="px-5 py-3"><StatusBadge status={row.status} /></td>
                  <td className="px-5 py-3 hidden sm:table-cell text-slate-500">{formatCurrency(row.balanceAfter)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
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
