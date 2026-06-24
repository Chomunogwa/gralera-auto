import Link from "next/link";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import { vehicles } from "@/data/vehicles";

const links = [
  { href: "/catalogue", label: "Browse Stock" },
  { href: "/qualify", label: "Do I Qualify?" },
  { href: "/budget-adviser", label: "Budget Adviser" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/enquire", label: "Enquire" },
  { href: "/portal", label: "Customer Portal" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top utility bar — desktop only */}
      <div className="hidden bg-brand-navy text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {vehicles.length} vehicles in stock
            </span>
            <span>Representative APR from 9.9%</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:+263712345678" className="hover:text-white transition">+263 71 234 5678</a>
            <a href="mailto:hello@graleraauto.co.zw" className="hover:text-white transition">hello@graleraauto.co.zw</a>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop search */}
          <form action="/catalogue" className="hidden flex-1 items-stretch md:flex">
            <input
              type="text"
              name="search"
              placeholder="Search by make or model, e.g. 'Golf' or 'SUV'"
              className="w-full rounded-l-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm focus:border-brand focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-r-full bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Search
            </button>
          </form>

          {/* Desktop account links */}
          <div className="ml-auto hidden items-center gap-3 md:flex">
            <Link
              href="/portal"
              className="text-sm font-semibold text-slate-600 transition hover:text-brand"
            >
              Customer Login
            </Link>
            <Link
              href="/budget-adviser"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
            >
              Budget Adviser
            </Link>
          </div>

          {/* Mobile: Budget Adviser pill + hamburger */}
          <div className="ml-auto flex items-center gap-2 md:hidden">
            <Link
              href="/budget-adviser"
              className="rounded-full bg-brand px-4 py-2 text-xs font-bold text-white shadow-sm"
            >
              Budget Adviser
            </Link>
            <MobileNav />
          </div>
        </div>
      </div>

      {/* Desktop bold nav bar */}
      <nav className="hidden border-b border-slate-100 bg-slate-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 sm:px-6 lg:px-8">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-3 text-sm font-bold uppercase tracking-wide transition ${
                i === 0
                  ? "bg-brand text-white hover:bg-brand-dark"
                  : "text-slate-600 hover:text-brand"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
