"use client";

import { useState } from "react";
import Link from "next/link";
import { DEFAULT_HP_TERMS } from "@/data/vehicles";
import { formatCurrency, monthlyPayment, calcIFSFees } from "@/lib/finance";

type Answers = {
  age: string;
  license: string;
  employment: string;
  income: string;
  monthlyIncome: string;
  creditRecord: string;
  vehiclePrice: string;
  vehicleYear: string;
  garageReport: string;
};

type Check = { label: string; pass: boolean; note?: string };

const CURRENT_YEAR = new Date().getFullYear();

export default function QualifyPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      key: "age" as keyof Answers,
      question: "How old are you?",
      type: "select",
      options: [
        { value: "under25", label: "Under 25" },
        { value: "25-55", label: "25 – 55 years" },
        { value: "over55", label: "Over 55" },
      ],
    },
    {
      key: "license" as keyof Answers,
      question: "Do you hold a valid, clean Zimbabwean driver's licence?",
      type: "select",
      options: [
        { value: "yes", label: "Yes — valid and clean" },
        { value: "no", label: "No / suspended / endorsed" },
      ],
    },
    {
      key: "employment" as keyof Answers,
      question: "What best describes your employment situation?",
      type: "select",
      options: [
        { value: "formal", label: "Formally employed (teacher, nurse, civil servant, bank staff etc.)" },
        { value: "selfemployed", label: "Self-employed or running an established business (MSME)" },
        { value: "dualincome", label: "Dual-income household (applying with a spouse/co-applicant)" },
        { value: "other", label: "Other / unemployed" },
      ],
    },
    {
      key: "income" as keyof Answers,
      question: "Is your income regular and verifiable (payslips, bank statements, or audited business records)?",
      type: "select",
      options: [
        { value: "yes", label: "Yes — I can provide documentation" },
        { value: "partial", label: "Partially — some records available" },
        { value: "no", label: "No — I cannot provide proof of income" },
      ],
    },
    {
      key: "monthlyIncome" as keyof Answers,
      question: "What is your approximate gross monthly income (USD)?",
      type: "select",
      options: [
        { value: "under300", label: "Under $300" },
        { value: "300-600", label: "$300 – $600" },
        { value: "600-1000", label: "$600 – $1,000" },
        { value: "over1000", label: "Over $1,000" },
      ],
    },
    {
      key: "creditRecord" as keyof Answers,
      question: "How would you describe your credit record?",
      type: "select",
      options: [
        { value: "clean", label: "Clean — no defaults or adverse listings" },
        { value: "minor", label: "Minor issues — settled or in resolution" },
        { value: "poor", label: "Poor — active defaults or listings" },
        { value: "none", label: "No credit history" },
      ],
    },
    {
      key: "vehiclePrice" as keyof Answers,
      question: "What is the estimated price of the vehicle you want to finance (USD)?",
      type: "select",
      options: [
        { value: "under10000", label: "Under $10,000" },
        { value: "10000-15000", label: "$10,000 – $15,000" },
        { value: "15000-21500", label: "$15,001 – $21,500 (deposit brings financed amount under $15k)" },
        { value: "over21500", label: "Over $21,500" },
      ],
    },
    {
      key: "vehicleYear" as keyof Answers,
      question: "What year was the vehicle manufactured?",
      type: "select",
      options: [
        { value: "recent", label: `${CURRENT_YEAR - 7} or newer (under 8 years old)` },
        { value: "old", label: `${CURRENT_YEAR - 8} or older (8+ years old)` },
      ],
    },
    {
      key: "garageReport" as keyof Answers,
      question: "Can you provide a satisfactory garage inspection report for the vehicle?",
      type: "select",
      options: [
        { value: "yes", label: "Yes — or I can arrange one" },
        { value: "no", label: "No" },
      ],
    },
  ];

  const current = questions[step];
  const total = questions.length;
  const progress = Math.round((step / total) * 100);

  function handleAnswer(value: string) {
    const updated = { ...answers, [current.key]: value };
    setAnswers(updated);
    if (step < total - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  }

  function getChecks(a: Partial<Answers>): Check[] {
    return [
      {
        label: "Age requirement (25–55 years)",
        pass: a.age === "25-55",
        note: a.age === "under25" ? "Applicants must be at least 25 years old." : a.age === "over55" ? "Applicants must be under 55 years old." : undefined,
      },
      {
        label: "Valid, clean driver's licence",
        pass: a.license === "yes",
        note: a.license === "no" ? "A valid, clean Zimbabwean driver's licence is required." : undefined,
      },
      {
        label: "Employment / income profile",
        pass: ["formal", "selfemployed", "dualincome"].includes(a.employment ?? ""),
        note: a.employment === "other" ? "IFS requires verifiable income from employment or a running business." : undefined,
      },
      {
        label: "Verifiable regular income",
        pass: a.income === "yes",
        note: a.income === "no" ? "Proof of income (payslips, bank statements or business records) is required." : a.income === "partial" ? "You may qualify — bring all available records for assessment." : undefined,
      },
      {
        label: "Credit record",
        pass: ["clean", "none", "minor"].includes(a.creditRecord ?? ""),
        note: a.creditRecord === "poor" ? "Active defaults may affect your application. Speak to an adviser." : a.creditRecord === "none" ? "No credit history — your application will undergo additional assessment." : undefined,
      },
      {
        label: "Vehicle price within IFS limits",
        pass: ["under10000", "10000-15000", "15000-21500"].includes(a.vehiclePrice ?? ""),
        note: a.vehiclePrice === "over21500" ? `Vehicle price exceeds the IFS limit. The maximum financed amount is ${formatCurrency(DEFAULT_HP_TERMS.maxHpAmount)}.` : undefined,
      },
      {
        label: "Vehicle age (under 8 years)",
        pass: a.vehicleYear === "recent",
        note: a.vehicleYear === "old" ? "IFS only finances vehicles manufactured within the last 8 years." : undefined,
      },
      {
        label: "Garage inspection report",
        pass: a.garageReport === "yes",
        note: a.garageReport === "no" ? "A satisfactory garage inspection report is required before approval." : undefined,
      },
    ];
  }

  if (showResult) {
    const checks = getChecks(answers);
    const passed = checks.filter((c) => c.pass).length;
    const failed = checks.filter((c) => !c.pass).length;
    const allPass = failed === 0;
    const mostPass = failed <= 1;

    // Estimate monthly payment
    const priceMap: Record<string, number> = {
      under10000: 8000,
      "10000-15000": 12500,
      "15000-21500": 18000,
      over21500: 25000,
    };
    const estPrice = priceMap[answers.vehiclePrice ?? "10000-15000"] ?? 12500;
    const deposit = Math.round(estPrice * DEFAULT_HP_TERMS.depositRate);
    const financed = estPrice - deposit;
    const monthly = monthlyPayment(estPrice, deposit, DEFAULT_HP_TERMS.apr, DEFAULT_HP_TERMS.termMonths);
    const fees = calcIFSFees(estPrice, deposit);

    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <div className={`rounded-2xl p-6 text-center ${allPass ? "bg-emerald-50 border border-emerald-200" : mostPass ? "bg-amber-50 border border-amber-200" : "bg-red-50 border border-red-200"}`}>
          <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl ${allPass ? "bg-emerald-100 text-emerald-600" : mostPass ? "bg-amber-100 text-amber-600" : "bg-red-100 text-red-600"}`}>
            {allPass ? "✓" : mostPass ? "!" : "✕"}
          </div>
          <h2 className={`mt-4 text-2xl font-bold ${allPass ? "text-emerald-800" : mostPass ? "text-amber-800" : "text-red-800"}`}>
            {allPass ? "You likely qualify!" : mostPass ? "You may qualify — with some conditions" : "You may not qualify at this time"}
          </h2>
          <p className={`mt-2 text-sm ${allPass ? "text-emerald-700" : mostPass ? "text-amber-700" : "text-red-700"}`}>
            {allPass
              ? `${passed} of ${checks.length} criteria met. Submit an enquiry and our team will be in touch within 3 working days.`
              : mostPass
              ? `${passed} of ${checks.length} criteria met. Some items need attention — see below. Speak to an adviser for guidance.`
              : `${passed} of ${checks.length} criteria met. There are some barriers to qualification — see details below.`}
          </p>
        </div>

        {/* Checklist */}
        <div className="mt-6 space-y-3">
          {checks.map((c) => (
            <div key={c.label} className={`flex gap-3 rounded-xl border p-4 ${c.pass ? "border-emerald-200 bg-emerald-50/50" : "border-red-200 bg-red-50/50"}`}>
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${c.pass ? "bg-emerald-500 text-white" : "bg-red-400 text-white"}`}>
                {c.pass ? "✓" : "✕"}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">{c.label}</p>
                {c.note && <p className="mt-0.5 text-xs text-slate-500">{c.note}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Estimate */}
        {(allPass || mostPass) && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Indicative payment estimate</h3>
            <p className="mt-1 text-xs text-slate-400">Based on your vehicle price range, IFS standard terms</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <Item label="Vehicle price" value={formatCurrency(estPrice)} />
              <Item label="Deposit (30%)" value={formatCurrency(deposit)} />
              <Item label="Amount financed" value={formatCurrency(financed)} />
              <Item label="Finance charge (45% pa)" value="3.75%/month" />
              <Item label="Term" value={`${DEFAULT_HP_TERMS.termMonths} months`} />
              <Item label="Est. monthly payment" value={formatCurrency(monthly)} highlight />
              <Item label="Application fee" value={formatCurrency(fees.applicationFee)} />
              <Item label="Admin fee (5%)" value={formatCurrency(fees.adminFee)} />
              <Item label="Insurance (4.5% pa)" value={`${formatCurrency(fees.annualInsurance)}/yr`} />
            </dl>
            <p className="mt-3 text-xs text-slate-400">
              * Figures are indicative only. Final terms subject to credit assessment and vehicle inspection. All upfront costs (insurance, ZINARA, ZBC, tracking etc.) are for the buyer's account.
            </p>
          </div>
        )}

        {/* Required documents */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">Documents you will need</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
            {[
              "National ID / Passport",
              "Latest payslip or audited business accounts",
              "6 months bank statements",
              "Mobile money statements",
              "Proof of residence (utility bill or rates statement)",
              "Passport photo",
              "Vehicle quotation / invoice or agreement of sale (with seller's bank details)",
              "Garage inspection report",
              "Vehicle registration book (seller's name) or ZIMRA import certificate",
              "Police (VTS) clearance certificate",
              "Letter of undertaking",
              "Credit / association reference letters",
            ].map((doc) => (
              <li key={doc} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {doc}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/enquire"
            className="flex-1 rounded-full bg-brand py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Submit an enquiry
          </Link>
          <button
            onClick={() => { setStep(0); setAnswers({}); setShowResult(false); }}
            className="flex-1 rounded-full border border-slate-200 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand"
          >
            Start again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-dark">
          Invarium Financial Services · Eligibility Check
        </span>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Do you qualify for hire purchase?
        </h1>
        <p className="mt-2 text-slate-500">
          Answer {total} quick questions and we'll tell you instantly whether you
          meet IFS eligibility criteria — no credit check, no obligation.
        </p>
      </div>

      {/* Progress */}
      <div className="mt-8">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span>Question {step + 1} of {total}</span>
          <span>{progress}% complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand to-brand-dark transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">{current.question}</h2>
        <div className="mt-5 space-y-3">
          {current.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleAnswer(opt.value)}
              className="w-full rounded-xl border-2 border-slate-200 px-5 py-4 text-left text-sm font-medium text-slate-700 transition hover:border-brand hover:bg-brand/5 hover:text-brand-dark"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="mt-4 text-sm font-semibold text-slate-500 hover:text-brand"
        >
          ← Back
        </button>
      )}

      <p className="mt-6 text-center text-xs text-slate-400">
        This checker is for guidance only. All applications are subject to full
        credit assessment, vetting and vehicle inspection by Invarium Financial
        Services.
      </p>
    </div>
  );
}

function Item({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className={`mt-0.5 font-semibold ${highlight ? "text-brand-dark text-lg" : "text-slate-900"}`}>{value}</dd>
    </div>
  );
}
