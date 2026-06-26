"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import { useAuth } from "@/context/auth";
import { vehicles } from "@/data/vehicles";

const customerLinks = [
  { href: "/catalogue", label: "Browse Stock" },
  { href: "/qualify", label: "Do I Qualify?" },
  { href: "/budget-adviser", label: "Budget Adviser" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/enquire", label: "Enquire" },
];

const providerLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin", label: "Enquiries" },
  { href: "/admin", label: "Agreements" },
  { href: "/admin", label: "Stock" },
];

export default function Header() {
  const { isCustomerLoggedIn, isProviderLoggedIn, logout } = useAuth();
  const router = useRouter();

  function handleSignOut() {
    logout();
    router.push(isProviderLoggedIn ? "/admin" : "/");
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Top utility bar */}
      <div className={`hidden text-xs text-slate-200 md:block ${isProviderLoggedIn ? "bg-brand-dark" : "bg-brand-navy"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          {isProviderLoggedIn ? (
            <>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span className="font-semibold text-white">Gralera Auto · Provider Dashboard</span>
              </div>
              <span className="text-slate-300">admin@graleraauto.co.zw</span>
            </>
          ) : (
            <>
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {vehicles.length} vehicles in stock
                </span>
                <span>Representative APR from 45% pa</span>
              </div>
              <div className="flex items-center gap-6">
                <a href="tel:+263712345678" className="transition hover:text-white">+263 71 234 5678</a>
                <a href="mailto:hello@graleraauto.co.zw" className="transition hover:text-white">hello@graleraauto.co.zw</a>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main header row */}
      <div className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link href={isProviderLoggedIn ? "/admin" : "/"} className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop: search bar (public + customer only) */}
          {!isProviderLoggedIn && (
            <form action="/catalogue" className="hidden flex-1 items-stretch md:flex">
              <input
                type="text"
                name="search"
                placeholder="Search by make or model, e.g. 'Corolla' or 'SUV'"
                className="w-full rounded-l-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm focus:border-brand focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-r-full bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Search
              </button>
            </form>
          )}

          {/* Provider: title text in place of search */}
          {isProviderLoggedIn && (
            <p className="hidden flex-1 text-sm font-semibold text-slate-500 md:block">
              Manage enquiries, agreements and vehicle stock
            </p>
          )}

          {/* Desktop account area */}
          <div className="ml-auto hidden items-center gap-3 md:flex">
            {isProviderLoggedIn ? (
              <>
                <Link
                  href="/admin"
                  className="text-sm font-semibold text-slate-600 transition hover:text-brand"
                >
                  Admin Dashboard
                </Link>
                <button
                  onClick={handleSignOut}
                  className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-500"
                >
                  Sign Out
                </button>
              </>
            ) : isCustomerLoggedIn ? (
              <>
                <Link href="/portal" className="text-sm font-semibold text-slate-600 transition hover:text-brand">
                  My Account
                </Link>
                <button
                  onClick={handleSignOut}
                  className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-500"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/portal" className="text-sm font-semibold text-slate-600 transition hover:text-brand">
                  Customer Login
                </Link>
                <Link
                  href="/budget-adviser"
                  className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
                >
                  Budget Adviser
                </Link>
              </>
            )}
          </div>

          {/* Mobile right side */}
          <div className="ml-auto flex items-center gap-2 md:hidden">
            {isProviderLoggedIn || isCustomerLoggedIn ? (
              <button
                onClick={handleSignOut}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-red-500"
              >
                Sign Out
              </button>
            ) : (
              <Link href="/budget-adviser" className="rounded-full bg-brand px-4 py-2 text-xs font-bold text-white shadow-sm">
                Budget Adviser
              </Link>
            )}
            <MobileNav />
          </div>
        </div>
      </div>

      {/* Desktop nav bar — swaps based on role */}
      <nav className="hidden border-b border-slate-100 bg-slate-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 sm:px-6 lg:px-8">
          {isProviderLoggedIn ? (
            <>
              {providerLinks.map((link, i) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-3 text-sm font-bold uppercase tracking-wide transition ${
                    i === 0
                      ? "bg-brand-dark text-white hover:bg-brand-navy"
                      : "text-slate-600 hover:text-brand-dark"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <span className="ml-auto px-4 py-3 text-xs text-slate-400">
                Staff access only
              </span>
            </>
          ) : (
            <>
              {customerLinks.map((link, i) => (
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
              {isCustomerLoggedIn && (
                <Link
                  href="/portal"
                  className="ml-auto px-4 py-3 text-sm font-bold uppercase tracking-wide text-brand hover:text-brand-dark"
                >
                  My Account
                </Link>
              )}
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
