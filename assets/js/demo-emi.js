import { $, lerp, motion } from './util.js';

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export function payment(principal, yearlyRate, months) {
  const r = yearlyRate / 1200;
  return r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
}

export function emi(demo) {
  const [p, r, n] = ['p', 'r', 'n'].map((id) => $(`#emi-${id}`, demo));
  const out = $('#emi', demo);
  const bars = $('#emi-bars', demo);
  const cells = Array.from({ length: 60 }, () => bars.appendChild(document.createElement('i')));
  let shown = 0;
  let goal = 0;
  let running = false;

  function count() {
    shown = motion.reduced || Math.abs(goal - shown) < 1 ? goal : lerp(shown, goal, 0.2);
    out.textContent = rupees.format(shown);
    running = shown !== goal;
    if (running) requestAnimationFrame(count);
  }
  function update() {
    const amount = Number(p.value);
    const rate = Number(r.value);
    const months = Number(n.value);
    goal = payment(amount, rate, months);
    let left = amount;
    cells.forEach((cell, i) => {
      const live = i < months;
      cell.style.setProperty('--on', live ? 1 : 0);
      cell.classList.toggle('out', !live);
      if (!live) return;
      const interest = (left * rate) / 1200;
      left -= goal - interest;
      cell.style.setProperty('--h', (((goal - interest) / goal) * 100).toFixed(1));
    });
    $('#emi-pv', demo).textContent = rupees.format(amount);
    $('#emi-rv', demo).textContent = `${rate}%`;
    $('#emi-nv', demo).textContent = months;
    $('#emi-pt', demo).textContent = rupees.format(amount);
    $('#emi-it', demo).textContent = rupees.format(goal * months - amount);
    if (!running) {
      running = true;
      requestAnimationFrame(count);
    }
  }
  for (const input of [p, r, n]) input.addEventListener('input', update);
  update();
  shown = goal;
}
