"use client";

import { useState } from "react";
import CustomerDashboard from "./CustomerDashboard";

export default function PortalPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (loggedIn) return <CustomerDashboard onLogout={() => setLoggedIn(false)} />;

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedEmail === "alex@example.com" && password === "customer123") {
      setLoggedIn(true);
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
