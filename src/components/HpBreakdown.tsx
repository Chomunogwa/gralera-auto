"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DEFAULT_HP_TERMS, Vehicle } from "@/data/vehicles";
import { calcIFSFees, formatCurrency, isWithinHPLimit, monthlyPayment, totalRepayable } from "@/lib/finance";

type Mode = "hp" | "outright";

export default function HpBreakdown({ vehicle }: { vehicle: Vehicle }) {
  const [mode, setMode] = useState<Mode>("hp");
  const minDeposit = Math.round(vehicle.price * DEFAULT_HP_TERMS.depositRate);
  const [deposit, setDeposit] = useState(minDeposit);
  const [term, setTerm] = useState(DEFAULT_HP_TERMS.termMonths);

  const monthly = useMemo(
    () => monthlyPayment(vehicle.price, deposit, DEFAULT_HP_TERMS.apr, term),
    [vehicle.price, deposit, term]
  );
  const total = useMemo(() => totalRepayable(monthly, term, deposit), [monthly, term, deposit]);
  const financed = vehicle.price - deposit;
  const totalFinanceCharge = total - vehicle.price;
  const fees = useMemo(() => calcIFSFees(vehicle.price, deposit), [vehicle.price, deposit]);
  const withinLimit = isWithinHPLimit(vehicle.price, deposit);

  const waUrl = `https://wa.me/263712345678?text=${encodeURIComponent(
    `Hi Gralera Auto! I'm interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} listed at ${formatCurrency(vehicle.price)}. Could you share ${mode === "outright" ? "outright purchase" : "hire purchase"} options? Thank you.`
  )}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

      {/* Mode toggle */}
      <div className="flex gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
        <button
          onClick={() => setMode("hp")}
          className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${
            mode === "hp" ? "bg-brand text-white shadow-sm" : "text-slate-600 hover:text-brand"
          }`}
        >
          Hire Purchase
        </button>
        <button
          onClick={() => setMode("outright")}
          className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${
            mode === "outright" ? "bg-brand text-white shadow-sm" : "text-slate-600 hover:text-brand"
          }`}
        >
          Buy Outright
        </button>
      </div>

      {/* ── OUTRIGHT MODE ── */}
      {mode === "outright" && (
        <div className="mt-6">
          <div className="rounded-xl bg-brand/5 p-5 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Full cash price</p>
            <p className="mt-1 text-4xl font-extrabold text-brand-dark">{formatCurrency(vehicle.price)}</p>
            <p className="mt-1 text-sm text-slate-500">One payment — no interest, no fees, no waiting.</p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 text-sm">
            <Item label="Vehicle" value={`${vehicle.year} ${vehicle.make} ${vehicle.model}`} />
            <Item label="Body type" value={vehicle.bodyType} />
            <Item label="Fuel type" value={vehicle.fuelType} />
            <Item label="Mileage" value={`${vehicle.mileage.toLocaleString()} mi`} />
          </dl>

          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600 space-y-1.5">
            <p className="font-semibold text-slate-800">What&apos;s included with outright purchase:</p>
            <p className="flex items-start gap-2"><Tick />No interest charges — pay the cash price only</p>
            <p className="flex items-start gap-2"><Tick />Immediate transfer of ownership on payment</p>
            <p className="flex items-start gap-2"><Tick />No credit check or finance assessment required</p>
            <p className="flex items-start gap-2"><Tick />Standard vehicle handover and documentation</p>
            <p className="mt-2 text-xs text-slate-400">
              Note: Change of ownership, ZINARA, ZBC, insurance and other transfer costs are for the buyer&apos;s account.
            </p>
          </div>

          <Link
            href={`/enquire?vehicle=${vehicle.id}&type=outright`}
            className="mt-5 block w-full rounded-full bg-brand py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Enquire about outright purchase
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#25D366] py-3 text-sm font-semibold text-[#25D366] transition hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-slate-400">
            No payment is taken on this site. An adviser will contact you to finalise the sale.
          </p>
        </div>
      )}

      {/* ── HIRE PURCHASE MODE ── */}
      {mode === "hp" && (
        <div className="mt-6">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm text-slate-500">Powered by Invarium Financial Services (IFS)</p>
            {!withinLimit && (
              <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700">
                Above IFS limit
              </span>
            )}
          </div>

          {/* Sliders */}
          <div className="mt-4 space-y-5">
            <SliderField
              label={`Deposit (min. ${DEFAULT_HP_TERMS.depositRate * 100}%)`}
              value={deposit}
              min={minDeposit}
              max={Math.round(vehicle.price * 0.9)}
              step={250}
              format={formatCurrency}
              onChange={setDeposit}
            />
            <SliderField
              label="Repayment period"
              value={term}
              min={12}
              max={DEFAULT_HP_TERMS.termMonths}
              step={6}
              format={(v) => `${v} months`}
              onChange={setTerm}
            />
          </div>

          {/* IFS limit warning */}
          {!withinLimit && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
              The financed amount ({formatCurrency(financed)}) exceeds the IFS maximum of {formatCurrency(DEFAULT_HP_TERMS.maxHpAmount)}.
              Increase your deposit or choose a lower-priced vehicle to qualify.
            </div>
          )}

          {/* Monthly payment highlight */}
          <div className="mt-5 rounded-xl bg-brand/5 p-5 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Estimated monthly payment</p>
            <p className="mt-1 text-4xl font-extrabold text-brand-dark">
              {formatCurrency(monthly)}<span className="text-base font-medium text-slate-500">/mo</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">Finance charge: 45% pa (3.75% pm)</p>
          </div>

          {/* HP breakdown table */}
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 text-sm sm:grid-cols-3">
            <Item label="Cash price" value={formatCurrency(vehicle.price)} />
            <Item label="Deposit (30%)" value={formatCurrency(deposit)} />
            <Item label="Amount financed" value={formatCurrency(financed)} />
            <Item label="Finance charge (45% pa)" value="3.75% / month" />
            <Item label="Number of instalments" value={`${term}`} />
            <Item label="Total finance charges" value={formatCurrency(totalFinanceCharge)} />
            <Item label="Total repayable" value={formatCurrency(total)} />
          </dl>

          {/* IFS fees */}
          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">IFS Fees &amp; Charges</p>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <Item label="Application fee (once-off)" value={formatCurrency(fees.applicationFee)} />
              <Item label="Admin &amp; handling fee (5%)" value={formatCurrency(fees.adminFee)} />
              <Item label="Comprehensive insurance (4.5% pa)" value={`${formatCurrency(fees.annualInsurance)}/yr`} />
              <Item label="Life cover (1.5% pa)" value={`${formatCurrency(fees.annualLifeCover)}/yr`} />
            </dl>
            <p className="mt-3 text-xs text-slate-400">
              * All upfront costs (ZINARA, ZBC, change of ownership, tracking, stamp duty) are for the buyer&apos;s account.
            </p>
          </div>

          <Link
            href="/qualify"
            className="mt-5 block w-full rounded-full border-2 border-brand py-3 text-center text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
          >
            Check if I qualify
          </Link>
          <Link
            href={`/enquire?vehicle=${vehicle.id}`}
            className="mt-3 block w-full rounded-full bg-brand py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Enquire about this vehicle
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#25D366] py-3 text-sm font-semibold text-[#25D366] transition hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-slate-400">
            Figures are indicative only. Subject to IFS credit assessment &amp; vehicle inspection.
          </p>
        </div>
      )}
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className="mt-0.5 font-semibold text-slate-900">{value}</dd>
    </div>
  );
}

function Tick() {
  return (
    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-600">✓</span>
  );
}

function SliderField({ label, value, min, max, step, format, onChange }: {
  label: string; value: number; min: number; max: number; step: number;
  format: (v: number) => string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <label className="font-medium text-slate-700">{label}</label>
        <span className="font-semibold text-brand">{format(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[var(--color-brand)]"
      />
      <div className="mt-1 flex justify-between text-xs text-slate-400">
        <span>{format(min)}</span><span>{format(max)}</span>
      </div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
