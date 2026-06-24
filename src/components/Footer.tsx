import Link from "next/link";
import Logo from "./Logo";
import { carMakes } from "@/data/vehicles";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Logo variant="light" />
            <p className="mt-3 max-w-sm text-sm text-slate-400">
              Gralera Auto helps you find a car you love and finance it on
              hire purchase terms that fit your budget. No hidden fees, no
              pressure — just honest advice.
            </p>
            <div className="mt-4 space-y-1 text-sm text-slate-400">
              <p>+263 71 234 5678</p>
              <p>hello@graleraauto.co.zw</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-white">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/catalogue" className="hover:text-white">Vehicle Catalogue</Link></li>
              <li><Link href="/budget-adviser" className="hover:text-white">Budget Adviser</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
              <li><Link href="/enquire" className="hover:text-white">Make an Enquiry</Link></li>
              <li><Link href="/portal" className="hover:text-white">Customer Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-white">Popular Makes</h4>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
              {carMakes.slice(0, 8).map((make) => (
                <li key={make}>
                  <Link
                    href={`/catalogue?make=${encodeURIComponent(make)}`}
                    className="hover:text-white"
                  >
                    {make}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-white">Body Types</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {["Hatchback", "SUV", "Saloon", "Estate"].map((type) => (
                <li key={type}>
                  <Link
                    href={`/catalogue?bodyType=${encodeURIComponent(type)}`}
                    className="hover:text-white"
                  >
                    {type}s
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            Gralera Auto is a credit broker, not a lender. We can introduce
            you to a limited number of finance providers. Finance is subject
            to status. All figures shown are illustrative examples only.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} Gralera Auto. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
