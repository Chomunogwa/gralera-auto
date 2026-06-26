"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProviderDashboard from "../portal/ProviderDashboard";
import { useAuth } from "@/context/auth";

export default function AdminPage() {
  const { isProviderLoggedIn, isCustomerLoggedIn, loginProvider, logout } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Customer tried to access provider dashboard — block them
  if (isCustomerLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl text-red-500">
            ✕
          </div>
          <h2 className="mt-4 text-xl font-bold text-red-800">Access restricted</h2>
          <p className="mt-2 text-sm text-red-600">
            This area is for Gralera Auto staff only. Your customer account
            does not have permission to access the provider dashboard.
          </p>
          <button
            onClick={() => { logout(); router.push("/portal"); }}
            className="mt-6 rounded-full bg-red-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            Back to customer portal
          </button>
        </div>
      </div>
    );
  }

  if (isProviderLoggedIn) return <ProviderDashboard onLogout={() => { logout(); }} />;

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedEmail === "admin@graleraauto.co.zw" && password === "admin123") {
      loginProvider();
    } else {
      setError("Incorrect credentials.");
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-block rounded-full bg-brand-navy px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Staff Only
        </span>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">Provider Login</h1>
        <p className="mt-2 text-slate-500">
          This area is restricted to Gralera Auto staff.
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
          <label className="text-sm font-semibold text-slate-700">Staff email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="you@graleraauto.co.zw"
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
          className="w-full rounded-full bg-brand-navy py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          Log in to Dashboard
        </button>
      </form>
    </div>
  );
}
