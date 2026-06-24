import Link from "next/link";

export const metadata = {
  title: "How It Works | Gralera Auto",
};

const steps = [
  {
    title: "Check if you qualify",
    description:
      "Use our quick eligibility checker to see if you meet Invarium Financial Services (IFS) hire-purchase criteria — no credit check, no obligation. It takes under 2 minutes.",
    cta: { label: "Check Eligibility", href: "/qualify" },
  },
  {
    title: "Browse and choose your vehicle",
    description:
      "Explore our catalogue and filter by make, price, body type and year. IFS finances practical, well-maintained vehicles under 8 years old. Every listing shows estimated monthly payments using IFS terms.",
    cta: { label: "Browse Stock", href: "/catalogue" },
  },
  {
    title: "See your payment estimate",
    description:
      "On any vehicle's detail page, adjust your deposit (minimum 30% for pre-owned) and repayment period (up to 36 months) to get a real-time monthly payment estimate including the 45% pa finance charge and IFS fees.",
  },
  {
    title: "Prepare your documents",
    description:
      "Gather your proof of identity (national ID / passport), latest payslip or audited business accounts, 6 months' bank statements, mobile money statements, proof of residence, passport photo, vehicle quotation/invoice, garage inspection report, vehicle registration book (or ZIMRA import certificate), and Police (VTS) clearance.",
  },
  {
    title: "Submit your enquiry",
    description:
      "Complete the online enquiry form or contact our team by phone or WhatsApp. Our advisers will guide you through documentation requirements and eligibility checks. Application fee: $100.",
    cta: { label: "Make an Enquiry", href: "/enquire" },
  },
  {
    title: "Credit assessment & vehicle inspection",
    description:
      "IFS will conduct a full credit assessment, reference confirmation and vehicle inspection. All applications are subject to vetting and approval. Lead time: within 3 working days of a complete application.",
  },
  {
    title: "Sign your HP agreement",
    description:
      "Once approved, sign your hire-purchase agreement and complete security and payment arrangements (including the deposit, admin fee of 5%, and first insurance premium). The vehicle remains owned by IFS until the final instalment is paid.",
  },
  {
    title: "Drive away & manage online",
    description:
      "After contract finalisation, vehicle delivery and registration are arranged. Log in to the Customer Portal at any time to view your payment schedule and outstanding balance.",
    cta: { label: "Customer Portal", href: "/portal" },
  },
];

const terms = [
  { label: "Maximum HP amount", value: "Up to USD 15,000" },
  { label: "Deposit", value: "25% (new) / 30% (pre-owned)" },
  { label: "Finance charge", value: "45% pa (3.75% pm)" },
  { label: "Repayment term", value: "Up to 36 months" },
  { label: "Application fee", value: "$100 (once-off)" },
  { label: "Admin & handling fee", value: "5% of financed amount" },
  { label: "Comprehensive insurance", value: "4.5% pa (quarterly billing)" },
  { label: "Life cover", value: "1.5% pa (to be confirmed)" },
  { label: "Vehicle tracking", value: "Installation & subscription: TBA" },
  { label: "Application lead time", value: "Within 3 working days" },
];

const faqs = [
  {
    q: "What is hire purchase (HP)?",
    a: "Hire purchase is a finance agreement where you pay an initial deposit followed by fixed monthly instalments. The vehicle is legally owned by Invarium Financial Services (IFS) until you make your final payment, at which point ownership transfers to you.",
  },
  {
    q: "Who provides the finance?",
    a: "All hire-purchase finance is provided by Invarium Financial Services (IFS), a specialist provider of structured asset finance focused on increasing access to quality motor vehicles across Zimbabwe.",
  },
  {
    q: "What is the maximum I can borrow?",
    a: "IFS finances up to USD 15,000 for second-hand vehicles. The vehicle price can be higher if your deposit brings the financed amount within this limit.",
  },
  {
    q: "Will there be a credit check?",
    a: "Yes. All applications are subject to full credit assessment, vetting and reference confirmation by IFS. Our online eligibility checker is for guidance only and does not involve a credit search.",
  },
  {
    q: "What vehicles qualify?",
    a: "IFS finances practical, reliable vehicles under 8 years old from the date of manufacture with a clear maintenance history and a satisfactory garage inspection report. Preferably ex-Japan imported or entry-to-mid level vehicles with valid OEM warranty.",
  },
  {
    q: "Can I pay off my agreement early?",
    a: "Early settlement may be possible. Your adviser will explain the exact terms before you sign your agreement.",
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      <section className="bg-brand-navy">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            Finance provided by Invarium Financial Services
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            How hire purchase works at Gralera Auto
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-200">
            Transparent, step-by-step — from browsing to driving away and beyond.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <ol className="space-y-8">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                {i + 1}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-1 text-slate-500">{step.description}</p>
                {step.cta && (
                  <Link
                    href={step.cta.href}
                    className="mt-2 inline-block text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    {step.cta.label} →
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* IFS Key Terms */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">IFS key terms at a glance</h2>
          <p className="mt-1 text-slate-500">
            All finance provided by Invarium Financial Services (IFS). Terms and conditions apply.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-slate-100">
                {terms.map((t) => (
                  <tr key={t.label} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-semibold text-slate-700 w-1/2">{t.label}</td>
                    <td className="px-5 py-3.5 text-slate-900">{t.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            All upfront and recurring costs (change of ownership, insurance, ZINARA, ZBC licence,
            stamp duty, taxes, tracking system etc.) are for the buyer's account. Product features
            and HP tenure may be adjusted based on regulatory, market or internal policy changes.
          </p>
        </div>
      </section>

      {/* CTA strip */}
      <section className="mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-50 p-8 sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Ready to take the first step?</h2>
            <p className="mt-1 text-slate-500">Check your eligibility or browse vehicles now.</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link href="/qualify" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark">
              Do I Qualify?
            </Link>
            <Link href="/catalogue" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand">
              Browse Vehicles
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-slate-200 p-5">
                <summary className="cursor-pointer list-none text-base font-semibold text-slate-900">
                  {faq.q}
                </summary>
                <p className="mt-2 text-sm text-slate-500">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
