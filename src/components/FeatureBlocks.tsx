const features = [
  {
    title: "Transparent Pricing",
    description:
      "Every vehicle shows its cash price, deposit, APR and total repayable amount upfront — no hidden extras.",
    tone: "brand",
  },
  {
    title: "Flexible Deposits & Terms",
    description:
      "Drag the slider on any vehicle to adjust your deposit and repayment period from 12 to 60 months.",
    tone: "light",
  },
  {
    title: "AI Budget Matching",
    description:
      "Tell our Budget Adviser what you can afford each month and we'll rank vehicles by how well they fit.",
    tone: "light",
  },
  {
    title: "Dedicated Aftercare",
    description:
      "Once your agreement starts, manage your payment schedule and balance anytime in the Customer Portal.",
    tone: "brand",
  },
];

export default function FeatureBlocks() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {features.map((f) => (
        <div
          key={f.title}
          className={`rounded-2xl p-6 ${
            f.tone === "brand"
              ? "bg-gradient-to-br from-brand to-brand-dark text-white"
              : "bg-slate-50 text-slate-900"
          }`}
        >
          <Icon tone={f.tone} />
          <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
          <p
            className={`mt-2 text-sm ${
              f.tone === "brand" ? "text-slate-200" : "text-slate-500"
            }`}
          >
            {f.description}
          </p>
        </div>
      ))}
    </div>
  );
}

function Icon({ tone }: { tone: string }) {
  return (
    <span
      className={`flex h-10 w-10 items-center justify-center rounded-full ${
        tone === "brand" ? "bg-white/15" : "bg-brand/10"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`h-5 w-5 ${tone === "brand" ? "text-white" : "text-brand"}`}
      >
        <path d="M12 2v20M2 12h20" />
      </svg>
    </span>
  );
}
