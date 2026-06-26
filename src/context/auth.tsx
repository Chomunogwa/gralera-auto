"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Role = "customer" | "provider" | null;

type AuthState = {
  role: Role;
  isCustomerLoggedIn: boolean;
  isProviderLoggedIn: boolean;
  loginCustomer: () => void;
  loginProvider: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthState>({
  role: null,
  isCustomerLoggedIn: false,
  isProviderLoggedIn: false,
  loginCustomer: () => {},
  loginProvider: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(null);

  return (
    <AuthContext.Provider
      value={{
        role,
        isCustomerLoggedIn: role === "customer",
        isProviderLoggedIn: role === "provider",
        loginCustomer: () => setRole("customer"),
        loginProvider: () => setRole("provider"),
        logout: () => setRole(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
