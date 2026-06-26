"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { carMakes } from "@/data/vehicles";
import { useVehicles } from "@/context/vehicles";
import VehicleCard from "@/components/VehicleCard";
import { formatCurrency } from "@/lib/finance";

const MAX_PRICE = 60000;

export default function CatalogueClient() {
  const { vehicles } = useVehicles();
  const bodyTypes = Array.from(new Set(vehicles.map((v) => v.bodyType)));
  const fuelTypes = Array.from(new Set(vehicles.map((v) => v.fuelType)));
  const years = Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a);
  const searchParams = useSearchParams();
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();

  const [make, setMake] = useState(searchParams.get("make") ?? "");
  const [bodyType, setBodyType] = useState(searchParams.get("bodyType") ?? "");
  const [fuelType, setFuelType] = useState(searchParams.get("fuelType") ?? "");
  const [year, setYear] = useState(searchParams.get("year") ?? "");
  const [maxPrice, setMaxPrice] = useState(
    Number(searchParams.get("maxPrice")) || MAX_PRICE
  );

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      if (make && v.make !== make) return false;
      if (bodyType && v.bodyType !== bodyType) return false;
      if (fuelType && v.fuelType !== fuelType) return false;
      if (year && v.year !== Number(year)) return false;
      if (v.price > maxPrice) return false;
      if (search) {
        const haystack = `${v.make} ${v.model} ${v.bodyType} ${v.fuelType}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });
  }, [make, bodyType, fuelType, year, maxPrice, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Vehicle Catalogue</h1>
        <p className="mt-1 text-slate-500">
          Filter by make, price range, body type and fuel type. Every listing
          shows an estimated monthly payment based on our default hire
          purchase terms.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Filters */}
        <aside className="lg:col-span-1">
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <div>
              <label className="text-sm font-semibold text-slate-700">Make</label>
              <select
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              >
                <option value="">All makes</option>
                {carMakes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">Body type</label>
              <select
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              >
                <option value="">All body types</option>
                {bodyTypes.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">Fuel type</label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              >
                <option value="">All fuel types</option>
                {fuelTypes.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">Year</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              >
                <option value="">All years</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <label className="font-semibold text-slate-700">Max price</label>
                <span className="font-semibold text-brand">
                  {formatCurrency(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={5000}
                max={MAX_PRICE}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[var(--color-brand)]"
              />
            </div>

            <button
              onClick={() => {
                setMake("");
                setBodyType("");
                setFuelType("");
                setYear("");
                setMaxPrice(MAX_PRICE);
              }}
              className="w-full rounded-lg border border-slate-200 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand hover:text-brand"
            >
              Clear filters
            </button>
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3">
          <p className="mb-4 text-sm text-slate-500">
            {filtered.length} {filtered.length === 1 ? "vehicle" : "vehicles"} found
          </p>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
              No vehicles match your filters. Try widening your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
