import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { vehicles } from "@/data/vehicles";
import HpBreakdown from "@/components/HpBreakdown";

export function generateStaticParams() {
  return vehicles.map((v) => ({ id: v.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = vehicles.find((v) => v.id === id);
  return {
    title: vehicle
      ? `${vehicle.make} ${vehicle.model} | Gralera Auto`
      : "Vehicle | Gralera Auto",
  };
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = vehicles.find((v) => v.id === id);
  if (!vehicle) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-4 text-sm text-slate-500">
        <Link href="/catalogue" className="hover:text-brand">
          Vehicle Catalogue
        </Link>{" "}
        /{" "}
        <span className="text-slate-700">
          {vehicle.make} {vehicle.model}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Left: image + specs */}
        <div>
          <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-100 sm:h-96">
            <Image
              src={vehicle.image}
              alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {vehicle.featured && (
              <span className="absolute left-4 top-4 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
                Featured
              </span>
            )}
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">
              {vehicle.make} · {vehicle.year}
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              {vehicle.model}
            </h1>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm sm:grid-cols-4">
              <Spec label="Body type" value={vehicle.bodyType} />
              <Spec label="Fuel type" value={vehicle.fuelType} />
              <Spec
                label="Mileage"
                value={`${vehicle.mileage.toLocaleString()} mi`}
              />
              <Spec label="Year" value={`${vehicle.year}`} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              This {vehicle.year} {vehicle.make} {vehicle.model} is available
              now through Gralera Auto on flexible hire purchase terms. Use
              the breakdown to tailor your deposit and repayment period, then
              enquire to speak with one of our advisers — no obligation and no
              payment is taken online.
            </p>
          </div>
        </div>

        {/* Right: HP breakdown (sticky) */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <HpBreakdown vehicle={vehicle} />
        </div>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="font-semibold text-slate-900">{value}</p>
    </div>
  );
}
