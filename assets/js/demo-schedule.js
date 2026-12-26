import { $, clamp } from './util.js';

const OPEN = 8 * 60;
const CLOSE = 20 * 60;
const DAY = CLOSE - OPEN;
const LANES = 4;
const TURN = 30;
const START = [
  ['101', 0, 495, 150], ['102', 0, 615, 165], ['103', 0, 900, 150],
  ['201', 1, 510, 120], ['202', 1, 690, 180], ['203', 1, 840, 165],
  ['301', 2, 540, 210], ['302', 2, 930, 180],
  ['401', 3, 600, 135], ['402', 3, 780, 135], ['403', 3, 885, 165],
];
const clock = (m) => {
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

export const findClashes = (flights) => {
  const bad = new Set();
  let pairs = 0;
  for (const a of flights) {
    for (const b of flights) {
      if (a.id >= b.id || a.lane !== b.lane) continue;
      if (a.start < b.start + b.length + TURN && b.start < a.start + a.length + TURN) {
        bad.add(a).add(b);
        pairs++;
      }
    }
  }
  return { bad, pairs };
};

// Keep every flight as close as possible to its own time and aircraft.
export function solve(flights) {
  const placed = [];
  const fits = (f, lane, start) =>
    start >= OPEN && start + f.length <= CLOSE &&
    placed.every((p) => p.lane !== lane || start >= p.start + p.length + TURN || p.start >= start + f.length + TURN);
  for (const f of [...flights].sort((a, b) => a.start - b.start || b.length - a.length)) {
    let best = null;
    for (let lane = 0; lane < LANES; lane++) {
      for (let start = OPEN; start + f.length <= CLOSE; start += 15) {
        const cost = Math.abs(start - f.start) + Math.abs(lane - f.lane) * 20;
        if ((!best || cost < best.cost) && fits(f, lane, start)) best = { cost, lane, start };
      }
    }
    if (!best) return null;
    placed.push({ ...f, lane: best.lane, start: best.start });
  }
  return placed;
}

export function schedule(demo) {
  const lanes = $('#lanes', demo);
  const status = $('#clash', demo);
  const hours = $('.hours', demo);
  for (let h = 8; h < 20; h += 2) {
    hours.insertAdjacentHTML('beforeend', `<span style="left:${((h * 60 - OPEN) / DAY) * 100}%">${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}</span>`);
  }
  for (let i = 1; i <= LANES; i++) lanes.insertAdjacentHTML('beforeend', `<div class="lane">Aircraft ${i}</div>`);
  const track = document.createElement('div');
  track.className = 'track';
  lanes.append(track);

  const flights = START.map(([id, lane, start, length]) => ({ id, lane, start, length }));

  function render() {
    const { bad, pairs } = findClashes(flights);
    for (const f of flights) {
      f.el.style.setProperty('--x', ((f.start - OPEN) / DAY) * 100);
      f.el.style.setProperty('--w', (f.length / DAY) * 100);
      f.el.style.setProperty('--lane', f.lane);
      f.el.classList.toggle('bad', bad.has(f));
      f.el.setAttribute('aria-label', `Flight ${f.id}, aircraft ${f.lane + 1}, ${clock(f.start)} to ${clock(f.start + f.length)}${bad.has(f) ? ', clashes' : ''}`);
    }
    const text = pairs === 0 ? 'No clashes. Every aircraft makes it.' : `${pairs} ${pairs === 1 ? 'clash' : 'clashes'} to sort out`;
    if (status.textContent !== text) status.textContent = text;
  }
  const place = (f, start, lane) => {
    f.start = clamp(Math.round(start / 15) * 15, OPEN, CLOSE - f.length);
    f.lane = clamp(lane, 0, LANES - 1);
    render();
  };

  for (const f of flights) {
    const el = (f.el = document.createElement('button'));
    el.type = 'button';
    el.className = 'flight';
    el.textContent = f.id;
    track.append(el);
    let drag = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      el.setPointerCapture(e.pointerId);
      const box = track.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, start: f.start, lane: f.lane, minute: DAY / box.width, row: box.height / LANES };
      el.classList.add('drag');
    });
    el.addEventListener('pointermove', (e) => {
      if (drag) place(f, drag.start + (e.clientX - drag.x) * drag.minute, drag.lane + Math.round((e.clientY - drag.y) / drag.row));
    });
    const drop = () => {
      drag = null;
      el.classList.remove('drag');
    };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
    el.addEventListener('keydown', (e) => {
      const move = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!move) return;
      e.preventDefault();
      place(f, f.start + move[0], f.lane + move[1]);
    });
  }

  $('#fix', demo).addEventListener('click', () => {
    const plan = solve(flights);
    if (!plan) return;
    for (const p of plan) Object.assign(flights.find((f) => f.id === p.id), { lane: p.lane, start: p.start });
    render();
  });
  $('#shuffle', demo).addEventListener('click', () => {
    do {
      for (const f of flights) {
        f.lane = Math.floor(Math.random() * LANES);
        f.start = OPEN + 15 * Math.floor((Math.random() * (DAY - f.length)) / 15);
      }
    } while (!solve(flights) || findClashes(flights).pairs === 0);
    render();
  });
  render();
}
