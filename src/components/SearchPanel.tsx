import { carMakes, vehicles } from "@/data/vehicles";

const bodyTypes = Array.from(new Set(vehicles.map((v) => v.bodyType)));
const fuelTypes = Array.from(new Set(vehicles.map((v) => v.fuelType)));

export default function SearchPanel() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-6 shadow-xl sm:p-8">
      <div className="mb-5 flex items-center gap-2 text-white">
        <SearchIcon />
        <h2 className="text-lg font-bold uppercase tracking-wide">
          Find your next car
        </h2>
      </div>
      <form
        action="/catalogue"
        method="get"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Field label="Make">
          <select name="make" defaultValue="" className="form-select">
            <option value="">Any make</option>
            {carMakes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Body type">
          <select name="bodyType" defaultValue="" className="form-select">
            <option value="">Any type</option>
            {bodyTypes.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Fuel type">
          <select name="fuelType" defaultValue="" className="form-select">
            <option value="">Any fuel</option>
            {fuelTypes.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Max price">
          <select name="maxPrice" defaultValue="" className="form-select">
            <option value="">No limit</option>
            <option value="15000">Up to $15,000</option>
            <option value="20000">Up to $20,000</option>
            <option value="30000">Up to $30,000</option>
            <option value="60000">Up to $60,000</option>
          </select>
        </Field>

        <button
          type="submit"
          className="col-span-1 flex items-center justify-center gap-2 rounded-lg bg-white py-3 text-sm font-bold uppercase tracking-wide text-brand-dark shadow-sm transition hover:bg-slate-100 sm:col-span-2 lg:col-span-1"
        >
          <SearchIcon /> Search Stock
        </button>
        <a
          href="/budget-adviser"
          className="col-span-1 flex items-center justify-center gap-2 rounded-lg border border-white/40 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10 sm:col-span-2 lg:col-span-3"
        >
          Or tell us your monthly budget →
        </a>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-white/80">
        {label}
      </span>
      {children}
    </label>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
      <path
        fillRule="evenodd"
        d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.6 4.24l3.58 3.58a.75.75 0 1 1-1.06 1.06l-3.58-3.58A7 7 0 0 1 2 9Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
