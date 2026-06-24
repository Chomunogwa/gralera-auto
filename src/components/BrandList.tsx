import Link from "next/link";
import { carMakes, vehicles } from "@/data/vehicles";

export default function BrandList() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
          Shop by Brand
        </h3>
      </div>
      <ul className="divide-y divide-slate-100">
        {carMakes.map((make) => {
          const count = vehicles.filter((v) => v.make === make).length;
          return (
            <li key={make}>
              <Link
                href={`/catalogue?make=${encodeURIComponent(make)}`}
                className="flex items-center justify-between gap-3 px-5 py-3 text-sm transition hover:bg-brand/5"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand-dark">
                    {make
                      .split(/[\s-]/)
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <span className="font-medium text-slate-700 group-hover:text-brand">
                    {make}
                  </span>
                </span>
                <span className="text-xs text-slate-400">{count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
