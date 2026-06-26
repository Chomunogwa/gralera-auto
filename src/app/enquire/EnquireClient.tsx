"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { vehicles } from "@/data/vehicles";

export default function EnquireClient() {
  const searchParams = useSearchParams();
  const vehicleId = searchParams.get("vehicle");
  const purchaseType = searchParams.get("type") === "outright" ? "outright" : "hp";
  const vehicle = vehicles.find((v) => v.id === vehicleId);

  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-2xl text-brand">
            ✓
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Thanks — we&apos;ve got your enquiry
          </h1>
          <p className="mt-2 text-slate-500">
            One of our advisers will be in touch shortly to talk through your
            options{vehicle ? ` for the ${vehicle.make} ${vehicle.model}` : ""}.
            No payment has been taken and there is no obligation.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">Make an enquiry</h1>
      <p className="mt-2 text-slate-500">
        Tell us a little about yourself and one of our advisers will contact
        you to discuss your hire purchase options. There&apos;s no
        obligation and no payment is taken on this site.
      </p>

      {vehicle && (
        <div className="mt-6 rounded-xl border border-brand/30 bg-brand/5 p-4 text-sm">
          <p className="text-slate-500">Enquiring about:</p>
          <p className="font-semibold text-slate-900">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </p>
          <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
            purchaseType === "outright"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-brand/10 text-brand-dark"
          }`}>
            {purchaseType === "outright" ? "Outright purchase" : "Hire purchase"}
          </span>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Full name" name="name" required />
          <Field label="Phone number" name="phone" type="tel" required />
        </div>
        <Field label="Email address" name="email" type="email" required />
        <Field
          label="Vehicle of interest"
          name="vehicleOfInterest"
          defaultValue={vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : ""}
          placeholder="e.g. Ford Fiesta or 'not sure yet'"
        />
        <div>
          <label className="text-sm font-semibold text-slate-700">
            Message (optional)
          </label>
          <textarea
            name="message"
            rows={4}
            placeholder="Tell us anything else that might help your adviser — preferred budget, timing, trade-in etc."
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          Submit enquiry
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
      />
    </div>
  );
}
