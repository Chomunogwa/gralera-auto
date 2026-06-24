import Link from "next/link";
import Image from "next/image";
import { DEFAULT_HP_TERMS, Vehicle } from "@/data/vehicles";
import { formatCurrency, monthlyPayment } from "@/lib/finance";

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const deposit = Math.round(vehicle.price * DEFAULT_HP_TERMS.depositRate);
  const monthly = monthlyPayment(
    vehicle.price,
    deposit,
    DEFAULT_HP_TERMS.apr,
    DEFAULT_HP_TERMS.termMonths
  );

  return (
    <Link
      href={`/catalogue/${vehicle.id}`}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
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
        <span className="absolute right-3 top-3 rounded bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-dark shadow">
          HP Available
        </span>
      </div>

      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand">
          {vehicle.make} · {vehicle.year}
        </p>
        <h3 className="mt-1 text-base font-bold text-slate-900">{vehicle.model}</h3>
        <p className="mt-1 text-sm text-slate-500">
          {vehicle.bodyType} · {vehicle.fuelType} · {vehicle.mileage.toLocaleString()} mi
        </p>
        <div className="mt-3 flex items-end justify-between border-t border-slate-100 pt-3">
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
  );
}
