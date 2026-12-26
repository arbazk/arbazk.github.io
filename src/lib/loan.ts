export function monthlyPayment(principal: number, yearlyRate: number, months: number) {
  const rate = yearlyRate / 1200;
  return rate === 0 ? principal / months : (principal * rate) / (1 - (1 + rate) ** -months);
}

// How much of each month's payment pays back the loan, from 0 to 1.
export function repaidShares(principal: number, yearlyRate: number, months: number) {
  const payment = monthlyPayment(principal, yearlyRate, months);
  let left = principal;
  return Array.from({ length: months }, () => {
    const repaid = payment - (left * yearlyRate) / 1200;
    left -= repaid;
    return repaid / payment;
  });
}
