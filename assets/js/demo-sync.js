import { $, $$, motion } from './util.js';

const POUNDS = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
const WORTH = 84200;
const MONTHLY = 250;
const AGE = 45;

// A simple projection for the sample client: shares grow 5% a year, bonds 2%.
export function projected(shares, age) {
  const rate = (0.05 * shares + 0.02 * (100 - shares)) / 100 / 12;
  const months = (age - AGE) * 12;
  const growth = (1 + rate) ** months;
  return WORTH * growth + (MONTHLY * (growth - 1)) / rate;
}

// A switch on the customer's phone travels along the wire as a packet, and the
// adviser's screen changes when it arrives.
export function sync(demo) {
  const wire = $('.wire g', demo);
  const [customer, adviser] = $$('.screen', demo);
  const slider = $('input', customer);
  const most = projected(100, 65);

  function showMix(screen, shares) {
    const [a, b] = $$('.mix i', screen);
    a.style.setProperty('--v', shares);
    b.style.setProperty('--v', 100 - shares);
    $('[data-v=a]', screen).textContent = `${shares}%`;
    $('[data-v=b]', screen).textContent = `${100 - shares}%`;
  }
  function showAdviser(shares) {
    showMix(adviser, shares);
    $$('.ages li', adviser).forEach((li, i) => {
      const worth = projected(shares, 55 + i * 5);
      $('i', li).style.setProperty('--h', ((worth / most) * 100).toFixed(1));
      $('b', li).textContent = POUNDS.format(Math.round(worth / 100) * 100);
    });
  }
  function arrive(shares) {
    showAdviser(shares);
    adviser.classList.remove('hit');
    void adviser.offsetWidth;
    adviser.classList.add('hit');
  }

  const packets = [];
  let running = false;
  function tick(time) {
    for (const p of [...packets]) {
      const t = Math.min(Math.max(time - p.start, 0) / 620, 1);
      p.el.setAttribute('x', (t * 106).toFixed(1));
      if (t < 1) continue;
      p.el.remove();
      packets.splice(packets.indexOf(p), 1);
      arrive(p.shares);
    }
    running = packets.length > 0;
    if (running) requestAnimationFrame(tick);
  }
  function send(shares) {
    if (motion.reduced) return arrive(shares);
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    for (const [k, v] of Object.entries({ x: 0, y: 74, width: 14, height: 12, rx: 2 })) el.setAttribute(k, v);
    wire.append(el);
    packets.push({ el, shares, start: performance.now() });
    if (!running) requestAnimationFrame(tick);
    running = true;
  }

  const start = Number(slider.value);
  showMix(customer, start);
  showAdviser(start);
  let lastSent = 0;
  let timer;
  slider.addEventListener('input', () => {
    const shares = Number(slider.value);
    showMix(customer, shares);
    clearTimeout(timer);
    timer = setTimeout(() => {
      lastSent = performance.now();
      send(shares);
    }, Math.max(0, 140 - (performance.now() - lastSent)));
  });
}
