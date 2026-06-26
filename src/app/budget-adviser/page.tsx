"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DEFAULT_HP_TERMS, Vehicle } from "@/data/vehicles";
import { useVehicles } from "@/context/vehicles";
import { formatCurrency, monthlyPayment } from "@/lib/finance";
import Image from "next/image";

type Match = {
  vehicle: Vehicle;
  monthly: number;
  fit: number;
};

export default function BudgetAdviserPage() {
  const { vehicles } = useVehicles();
  const bodyTypes = ["Any", ...Array.from(new Set(vehicles.map((v) => v.bodyType)))];
  const [budget, setBudget] = useState(350);
  const [deposit, setDeposit] = useState(2000);
  const [term, setTerm] = useState(DEFAULT_HP_TERMS.termMonths);
  const [bodyType, setBodyType] = useState("Any");
  const [submitted, setSubmitted] = useState(false);

  const matches = useMemo<Match[]>(() => {
    return vehicles
      .filter((v) => (bodyType === "Any" ? true : v.bodyType === bodyType))
      .map((v) => {
        const effectiveDeposit = Math.min(deposit, v.price * 0.9);
        const monthly = monthlyPayment(v.price, effectiveDeposit, DEFAULT_HP_TERMS.apr, term);
        return { vehicle: v, monthly, fit: (monthly / budget) * 100 };
      })
      .filter((m) => m.monthly <= budget)
      .sort((a, b) => b.fit - a.fit)
      .slice(0, 6);
  }, [budget, deposit, term, bodyType]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
          AI Budget Adviser
        </span>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Tell us your budget, we&apos;ll find your car
        </h1>
        <p className="mt-2 text-slate-500">
          Enter what you can comfortably afford each month and we&apos;ll
          match you to vehicles ranked by how well they fit your budget under
          hire purchase terms.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8">
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold text-slate-700">
            Monthly budget
          </label>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={100}
              max={1000}
              step={10}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[var(--color-brand)]"
            />
            <span className="w-24 shrink-0 text-right text-lg font-bold text-brand-dark">
              {formatCurrency(budget)}/mo
            </span>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700">
            Deposit available
          </label>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={10000}
              step={250}
              value={deposit}
              onChange={(e) => setDeposit(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[var(--color-brand)]"
            />
            <span className="w-20 shrink-0 text-right text-sm font-semibold text-brand">
              {formatCurrency(deposit)}
            </span>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700">
            Repayment term
          </label>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={12}
              max={60}
              step={6}
              value={term}
              onChange={(e) => setTerm(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[var(--color-brand)]"
            />
            <span className="w-20 shrink-0 text-right text-sm font-semibold text-brand">
              {term} months
            </span>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-semibold text-slate-700">
            Vehicle type
          </label>
          <select
            value={bodyType}
            onChange={(e) => setBodyType(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
          >
            {bodyTypes.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setSubmitted(true)}
          className="sm:col-span-2 mt-2 rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          Show my matches
        </button>
      </div>

      {submitted && (
        <div className="mt-12">
          <h2 className="text-center text-2xl font-bold text-slate-900">
            Your AI-matched vehicles
          </h2>
          <p className="mt-1 text-center text-slate-500">
            Ranked by how closely each vehicle&apos;s estimated monthly
            payment fits your {formatCurrency(budget)}/mo budget.
          </p>

          {matches.length === 0 ? (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
              We couldn&apos;t find a vehicle within this budget. Try
              increasing your monthly budget, deposit, or repayment term.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {matches.map(({ vehicle, monthly, fit }) => (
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
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-dark shadow">
                      {Math.min(100, Math.round(fit))}% budget fit
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                      {vehicle.make} · {vehicle.year}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {vehicle.model}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {vehicle.bodyType} · {vehicle.fuelType}
                    </p>
                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-slate-400">Cash price</p>
                        <p className="text-sm font-semibold text-slate-900">
                          {formatCurrency(vehicle.price)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Est. monthly</p>
                        <p className="text-lg font-bold text-brand-dark">
                          {formatCurrency(monthly)}/mo
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
