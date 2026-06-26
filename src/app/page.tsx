"use client";

import Link from "next/link";
import FeatureBlocks from "@/components/FeatureBlocks";
import BrandList from "@/components/BrandList";
import PaymentCalculator from "@/components/PaymentCalculator";
import SearchPanel from "@/components/SearchPanel";
import SidebarLinkList from "@/components/SidebarLinkList";
import VehicleCard from "@/components/VehicleCard";
import { useVehicles } from "@/context/vehicles";

export default function Home() {
  const { vehicles } = useVehicles();
  const featured = vehicles.filter((v) => v.featured).slice(0, 6);

  const years = Array.from(new Set(vehicles.map((v: { year: number }) => v.year))).sort((a: number, b: number) => b - a);
  const yearItems = years.map((year) => ({
    label: `${year}`,
    href: `/catalogue?year=${year}`,
    count: vehicles.filter((v) => v.year === year).length,
  }));

  const bodyTypes = Array.from(new Set(vehicles.map((v) => v.bodyType)));
  const bodyTypeItems = bodyTypes.map((bodyType) => ({
    label: bodyType,
    href: `/catalogue?bodyType=${encodeURIComponent(bodyType)}`,
    count: vehicles.filter((v) => v.bodyType === bodyType).length,
  }));

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-dark to-brand pb-28 pt-16 sm:pb-36 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
            {vehicles.length} vehicles available on hire purchase
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Drive away in a car you love,
            <br className="hidden sm:block" /> on terms that fit your budget.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-200">
            Browse our range, see real monthly payment estimates instantly,
            and let our AI Budget Adviser find the perfect match for you.
          </p>
        </div>

        {/* Search panel overlapping hero */}
        <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
          <SearchPanel />
        </div>
      </section>

      {/* Brands + Featured vehicles */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <div className="space-y-6 lg:sticky lg:top-24">
              <BrandList />
              <SidebarLinkList title="Search by Year" items={yearItems} />
              <SidebarLinkList title="Search by Type" items={bodyTypeItems} />
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  Featured vehicles
                </h2>
                <p className="mt-1 text-slate-500">
                  Hand-picked cars with great hire purchase terms.
                </p>
              </div>
              <Link
                href="/catalogue"
                className="hidden text-sm font-semibold text-brand hover:text-brand-dark sm:block"
              >
                View all vehicles →
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
            <Link
              href="/catalogue"
              className="mt-8 block text-center text-sm font-semibold text-brand hover:text-brand-dark sm:hidden"
            >
              View all vehicles →
            </Link>
          </div>
        </div>
      </section>

      {/* Feature blocks */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Why buy through Gralera Auto?
            </h2>
            <p className="mt-1 text-slate-500">
              Honest hire purchase, explained clearly from start to finish.
            </p>
          </div>
          <div className="mt-8">
            <FeatureBlocks />
          </div>
        </div>
      </section>

      {/* Payment calculator preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              See your payments before you commit
            </h2>
            <p className="mt-3 text-slate-500">
              Our interactive payment calculator lets you adjust your
              deposit, repayment period and vehicle price to get a real-time
              estimate of your monthly hire purchase payments — no
              obligation, no credit check required.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Dot /> Drag sliders to instantly update your estimate
              </li>
              <li className="flex items-center gap-2">
                <Dot /> Every vehicle listing shows its own monthly estimate
              </li>
              <li className="flex items-center gap-2">
                <Dot /> Not sure what fits? Try our AI Budget Adviser
              </li>
            </ul>
            <Link
              href="/budget-adviser"
              className="mt-6 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
            >
              Try the Budget Adviser
            </Link>
          </div>
          <PaymentCalculator />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-brand-navy to-brand-dark">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to find your next car?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-200">
            Explore our hire purchase options today — our advisers are on
            hand to help you every step of the way.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/catalogue"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-brand-dark shadow-lg transition hover:bg-slate-100"
            >
              Browse Vehicles
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-full border border-white/40 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              See How Hire Purchase Works
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Dot() {
  return <span className="h-2 w-2 rounded-full bg-brand" />;
}
