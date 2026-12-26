import { useState } from 'react';
import { Range } from '../components/Range';
import { vars } from '../lib/dom';
import { monthlyPayment, repaidShares } from '../lib/loan';
import { useEased } from '../lib/useEased';

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const MOST_MONTHS = 60;

export function LoanDemo() {
  const [amount, setAmount] = useState(300000);
  const [rate, setRate] = useState(14);
  const [months, setMonths] = useState(36);

  const payment = monthlyPayment(amount, rate, months);
  const shares = repaidShares(amount, rate, months);
  const [shown] = useEased([payment], 0.2, 1);

  return (
    <>
      <p className="emi-out"><output>{rupees.format(shown!)}</output><span>a month</span></p>
      <div className="emi-bars" aria-hidden="true">
        {Array.from({ length: MOST_MONTHS }, (_, i) => (
          <i key={i} className={i < months ? undefined : 'out'} style={vars({ '--on': i < months ? 1 : 0, '--h': ((shares[i] ?? 1) * 100).toFixed(1) })} />
        ))}
      </div>
      <p className="emi-key">
        <span><i className="k1" />Loan repaid <b>{rupees.format(amount)}</b></span>
        <span><i className="k2" />Interest <b>{rupees.format(payment * months - amount)}</b></span>
      </p>
      <div className="sliders">
        <label htmlFor="emi-p">Loan amount <b>{rupees.format(amount)}</b></label>
        <Range id="emi-p" min={50000} max={1000000} step={10000} value={amount} onChange={setAmount} />
        <label htmlFor="emi-r">Yearly interest <b>{rate}%</b></label>
        <Range id="emi-r" min={8} max={28} step={0.5} value={rate} onChange={setRate} />
        <label htmlFor="emi-n">Months <b>{months}</b></label>
        <Range id="emi-n" min={6} max={MOST_MONTHS} step={1} value={months} onChange={setMonths} />
      </div>
    </>
  );
}
