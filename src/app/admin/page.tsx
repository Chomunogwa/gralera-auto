"use client";

import { useState } from "react";
import ProviderDashboard from "../portal/ProviderDashboard";

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (loggedIn) return <ProviderDashboard onLogout={() => setLoggedIn(false)} />;

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const trimmedEmail = email.trim().toLowerCase();
    if (
      trimmedEmail === "admin@graleraauto.co.zw" &&
      password === "admin123"
    ) {
      setLoggedIn(true);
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
