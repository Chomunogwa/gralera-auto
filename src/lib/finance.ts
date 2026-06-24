import { DEFAULT_HP_TERMS } from "@/data/vehicles";

export function monthlyPayment(
  price: number,
  deposit: number,
  apr: number,
  termMonths: number
): number {
  const principal = Math.max(price - deposit, 0);
  const monthlyRate = apr / 100 / 12;
  if (monthlyRate === 0) return principal / termMonths;
  return (
    (principal * monthlyRate) /
    (1 - Math.pow(1 + monthlyRate, -termMonths))
  );
}

export function calcIFSFees(price: number, deposit: number) {
  const financed = Math.max(price - deposit, 0);
  const adminFee = financed * DEFAULT_HP_TERMS.adminFeeRate;
  const annualInsurance = financed * DEFAULT_HP_TERMS.insuranceRatePA;
  const annualLifeCover = financed * DEFAULT_HP_TERMS.lifeCoverRatePA;
  const applicationFee = DEFAULT_HP_TERMS.applicationFee;
  const upfrontTotal = adminFee + applicationFee;
  return { adminFee, annualInsurance, annualLifeCover, applicationFee, upfrontTotal };
}

export function totalRepayable(monthly: number, termMonths: number, deposit: number): number {
  return monthly * termMonths + deposit;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function isWithinHPLimit(price: number, deposit: number): boolean {
  return price - deposit <= DEFAULT_HP_TERMS.maxHpAmount;
}
