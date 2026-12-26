export const WORTH_TODAY = 84200;
const MONTHLY = 250;
const AGE = 45;

// A simple projection for the sample client: shares grow 5% a year, bonds 2%.
export function projected(shares: number, age: number) {
  const rate = (0.05 * shares + 0.02 * (100 - shares)) / 100 / 12;
  const growth = (1 + rate) ** ((age - AGE) * 12);
  return WORTH_TODAY * growth + (MONTHLY * (growth - 1)) / rate;
}
