"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "./Logo";
import { useAuth } from "@/context/auth";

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

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const { isCustomerLoggedIn, isProviderLoggedIn, logout } = useAuth();
  const router = useRouter();

  function handleSignOut() {
    logout();
    setOpen(false);
    router.push(isProviderLoggedIn ? "/admin" : "/");
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const activeLinks = isProviderLoggedIn ? providerLinks : customerLinks;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 md:hidden"
      >
        <HamburgerIcon />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 z-50 flex w-80 max-w-full flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className={`flex items-center justify-between border-b px-5 py-4 ${isProviderLoggedIn ? "border-brand-dark/20 bg-brand-navy" : "border-slate-100"}`}>
          <Logo variant={isProviderLoggedIn ? "light" : "dark"} />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className={`flex h-9 w-9 items-center justify-center rounded-lg border ${isProviderLoggedIn ? "border-white/20 text-white hover:text-white/70" : "border-slate-200 text-slate-500 hover:text-brand"}`}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Provider badge */}
        {isProviderLoggedIn && (
          <div className="bg-brand-dark px-5 py-2 text-xs font-semibold text-amber-300">
            ● Staff access — Provider Dashboard
          </div>
        )}

        {/* Search — customers and public only */}
        {!isProviderLoggedIn && (
          <form action="/catalogue" className="px-5 pt-5">
            <div className="flex overflow-hidden rounded-full border border-slate-200">
              <input
                type="text"
                name="search"
                placeholder="Search make or model…"
                className="w-full bg-slate-50 px-4 py-2.5 text-sm focus:outline-none"
              />
              <button type="submit" className="bg-brand px-4 text-white transition hover:bg-brand-dark">
                <SearchIcon />
              </button>
            </div>
          </form>
        )}

        {/* Nav links */}
        <nav className="mt-4 flex-1 overflow-y-auto px-3">
          <ul className="space-y-1">
            {activeLinks.map((link, i) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center rounded-xl px-4 py-3.5 text-sm font-bold uppercase tracking-wide transition ${
                    i === 0
                      ? isProviderLoggedIn
                        ? "bg-brand-dark text-white"
                        : "bg-brand text-white"
                      : "text-slate-700 hover:bg-brand/5 hover:text-brand"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {/* Account section */}
            <li className="pt-2">
              <div className="mb-1 px-4 text-xs font-bold uppercase tracking-wide text-slate-400">
                Account
              </div>
              {isProviderLoggedIn ? (
                <>
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex items-center rounded-xl px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-slate-700 transition hover:bg-brand/5 hover:text-brand"
                  >
                    Admin Dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center rounded-xl px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-red-500 transition hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </>
              ) : isCustomerLoggedIn ? (
                <>
                  <Link
                    href="/portal"
                    onClick={() => setOpen(false)}
                    className="flex items-center rounded-xl px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-slate-700 transition hover:bg-brand/5 hover:text-brand"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center rounded-xl px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-red-500 transition hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/portal"
                  onClick={() => setOpen(false)}
                  className="flex items-center rounded-xl px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-slate-700 transition hover:bg-brand/5 hover:text-brand"
                >
                  Customer Login
                </Link>
              )}
            </li>
          </ul>
        </nav>

        {/* Footer strip */}
        <div className={`border-t px-5 py-4 text-xs ${isProviderLoggedIn ? "border-slate-200 bg-slate-50 text-slate-500" : "border-slate-100 bg-slate-50 text-slate-500"}`}>
          {isProviderLoggedIn ? (
            <p className="font-semibold text-slate-700">Gralera Auto · Staff Portal</p>
          ) : (
            <>
              <p className="font-semibold text-slate-700">Gralera Auto · Zimbabwe</p>
              <p className="mt-1">+263 71 234 5678</p>
              <p>hello@graleraauto.co.zw</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function HamburgerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-5 w-5">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-5 w-5">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
      <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.6 4.24l3.58 3.58a.75.75 0 1 1-1.06 1.06l-3.58-3.58A7 7 0 0 1 2 9Z" clipRule="evenodd" />
    </svg>
  );
}
