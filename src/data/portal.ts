export const mockAgreement = {
  customerName: "Alex Morgan",
  vehicle: "2022 Volkswagen Golf GTI",
  cashPrice: 24995,
  deposit: 2500,
  apr: 9.9,
  termMonths: 48,
  monthlyPayment: 524,
  paymentsMade: 14,
};

export function buildSchedule() {
  const { termMonths, monthlyPayment, paymentsMade, cashPrice, deposit } =
    mockAgreement;
  const totalFinanced = cashPrice - deposit;
  let balance = totalFinanced;
  const schedule = [];
  for (let i = 1; i <= termMonths; i++) {
    balance = Math.max(balance - monthlyPayment, 0);
    schedule.push({
      number: i,
      amount: monthlyPayment,
      status: i <= paymentsMade ? "Paid" : i === paymentsMade + 1 ? "Due next" : "Upcoming",
      balanceAfter: balance,
    });
  }
  return schedule;
}
