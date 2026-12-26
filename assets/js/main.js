import { $, $$, paintRange } from './util.js';
import { sync } from './demo-sync.js';
import { building } from './demo-building.js';
import { emi } from './demo-emi.js';
import { schedule } from './demo-schedule.js';
import { trips } from './demo-trips.js';

// ---------- timeline ----------
const now = new Date();
const today = Math.max(2026.98, now.getFullYear() + (now.getMonth() + now.getDate() / 31) / 12);
const lastYear = Math.max(2027, Math.ceil(today + 0.01));
document.documentElement.style.setProperty('--y1', lastYear);
for (let year = 2020; year < lastYear; year++) {
  $('.axis').insertAdjacentHTML('beforeend', `<span style="--y:${year}"><b>${innerWidth < 700 ? `’${year % 100}` : year}</b></span>`);
}

// Which job used which skill.
const rows = $$('.gantt .row');
const chips = $$('.chips button');
let picked = null;
for (const chip of chips) {
  chip.setAttribute('aria-pressed', 'false');
  chip.addEventListener('click', () => {
    picked = picked === chip ? null : chip;
    for (const c of chips) c.setAttribute('aria-pressed', String(c === picked));
    const used = [];
    for (const row of rows) {
      const on = !picked || row.dataset.skills.split(' ').includes(picked.dataset.skill);
      row.classList.toggle('off', !on);
      if (on) used.push($('b', row).textContent);
    }
    $('#used-status').textContent = picked ? `${picked.textContent}: ${used.join(', ')}` : 'All jobs shown';
  });
}

// ---------- the small demos ----------
// On a phone each demo waits behind a button (see .try in the styles).
for (const demo of $$('.demo')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn small quiet try';
  button.textContent = 'Try the demo';
  button.setAttribute('aria-controls', demo.id);
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'false';
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Hide the demo' : 'Try the demo';
  });
  demo.before(button);
}
for (const input of $$('input[type=range]')) {
  paintRange(input);
  input.addEventListener('input', () => paintRange(input));
}
sync($('#demo-sync'));
building($('#demo-building'));
emi($('#demo-emi'));
schedule($('#demo-gantt'));
trips($('#demo-trips'));

// ---------- contact ----------
for (const button of $$('[data-copy]')) {
  button.addEventListener('click', async () => {
    let done = true;
    try { await navigator.clipboard.writeText(button.dataset.copy); } catch { done = false; }
    button.textContent = done ? 'Copied' : 'Select it to copy';
    $('#copied').textContent = done ? `Copied ${button.dataset.copy}` : '';
    setTimeout(() => (button.textContent = 'Copy'), 1800);
  });
}
