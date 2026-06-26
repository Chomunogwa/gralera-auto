"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CustomerDashboard from "./CustomerDashboard";
import { useAuth } from "@/context/auth";

export default function PortalPage() {
  const { isCustomerLoggedIn, isProviderLoggedIn, loginCustomer, logout } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Provider tried to access customer portal — block them
  if (isProviderLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl text-red-500">
            ✕
          </div>
          <h2 className="mt-4 text-xl font-bold text-red-800">Access restricted</h2>
          <p className="mt-2 text-sm text-red-600">
            You are logged in as a provider. The customer portal is for
            customers only. Please log out and sign in with a customer account.
          </p>
          <button
            onClick={() => { logout(); router.push("/portal"); }}
            className="mt-6 rounded-full bg-red-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            Log out &amp; go to customer login
          </button>
        </div>
      </div>
    );
  }

  if (isCustomerLoggedIn) return <CustomerDashboard onLogout={() => { logout(); }} />;

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedEmail === "alex@example.com" && password === "customer123") {
      loginCustomer();
    } else {
      setError("Incorrect email or password. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900">Customer Portal</h1>
        <p className="mt-2 text-slate-500">
          Log in to view your payment schedule and outstanding balance.
        </p>
      </div>

      <form
        onSubmit={handleLogin}
        className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}
        <div>
          <label className="text-sm font-semibold text-slate-700">Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-brand focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-brand focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          Log in
        </button>
        <p className="text-center text-xs text-slate-400">
          Demo: alex@example.com / customer123
        </p>
      </form>
    </div>
  );
}
