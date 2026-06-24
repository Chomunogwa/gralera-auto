"use client";

import { useMemo, useState } from "react";
import { DEFAULT_HP_TERMS } from "@/data/vehicles";
import { formatCurrency, monthlyPayment, totalRepayable } from "@/lib/finance";

type PaymentCalculatorProps = {
  /** Locks the calculator to a single vehicle price (used on vehicle detail pages). */
  fixedPrice?: number;
  title?: string;
};

export default function PaymentCalculator({
  fixedPrice,
  title = "Estimate your monthly payments",
}: PaymentCalculatorProps) {
  const [price, setPrice] = useState(fixedPrice ?? 20000);
  const [deposit, setDeposit] = useState(
    Math.round((fixedPrice ?? 20000) * DEFAULT_HP_TERMS.depositRate)
  );
  const [term, setTerm] = useState(DEFAULT_HP_TERMS.termMonths);

  const maxDeposit = Math.round(price * 0.9);

  const monthly = useMemo(
    () => monthlyPayment(price, deposit, DEFAULT_HP_TERMS.apr, term),
    [price, deposit, term]
  );
  const total = useMemo(
    () => totalRepayable(monthly, term, deposit),
    [monthly, term, deposit]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">
        Drag the sliders to see how your deposit, term and vehicle price
        affect your estimated monthly payment.
      </p>

      <div className="mt-6 space-y-6">
        {!fixedPrice && (
          <SliderField
            label="Vehicle price"
            value={price}
            min={5000}
            max={60000}
            step={500}
            format={formatCurrency}
            onChange={(v) => {
              setPrice(v);
              setDeposit(Math.min(deposit, Math.round(v * 0.9)));
            }}
          />
        )}

        <SliderField
          label="Deposit"
          value={deposit}
          min={0}
          max={maxDeposit}
          step={250}
          format={formatCurrency}
          onChange={setDeposit}
        />

        <SliderField
          label="Repayment period"
          value={term}
          min={12}
          max={60}
          step={6}
          format={(v) => `${v} months`}
          onChange={setTerm}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-5 sm:grid-cols-3">
        <Stat label="Estimated monthly payment" value={formatCurrency(monthly)} highlight />
        <Stat label="APR (representative)" value={`${DEFAULT_HP_TERMS.apr}%`} />
        <Stat label="Total amount repayable" value={formatCurrency(total)} />
      </div>
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <label className="font-medium text-slate-700">{label}</label>
        <span className="font-semibold text-brand">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[var(--color-brand)]"
      />
      <div className="mt-1 flex justify-between text-xs text-slate-400">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p
        className={`mt-1 text-2xl font-bold ${
          highlight ? "text-brand-dark" : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
