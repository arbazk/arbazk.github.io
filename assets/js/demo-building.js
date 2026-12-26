import { $, $$, lerp, motion } from './util.js';

// Sample rooms on three floors. Each floor is a grid of 3 by 2.
const LOOKUPS = {
  spaces: [
    ['Meeting room 3.02', 'Free until 3 PM', 2, 1],
    ['Training hall', 'Seats 40', 1, 3],
    ['Quiet office 2.06', 'Free all day', 1, 5],
    ['Reception', 'Ground floor', 0, 4],
  ],
  equipment: [
    ['Air handler 2', 'Plant room, ground floor', 0, 3],
    ['Projector 14', 'Training hall', 1, 3],
    ['Server rack B', 'Comms room, level 3', 2, 5],
    ['Water pump 1', 'Plant room, ground floor', 0, 3],
  ],
  maintenance: [
    ['Leaking tap', 'Kitchen, level 2, due today', 1, 4],
    ['Filter change', 'Air handler 2, due Thursday', 0, 3],
    ['Door sensor', 'Meeting room 3.02, in progress', 2, 1],
    ['Light panel', 'Corridor, level 3, parts ordered', 2, 3],
  ],
};
const SCALE = 38;
const point = (x, y, z) => `${(210 + (x - y) * 0.866 * SCALE).toFixed(1)},${(292 + (x + y) * 0.5 * SCALE - z * SCALE).toFixed(1)}`;

export function building(demo) {
  const svg = $('#iso', demo);
  const list = $('#hits', demo);
  const tabs = $$('.tabs button', demo);
  const rooms = [];
  const floors = [0, 1, 2].map((level) => ({ level, z: level * 2.35, seen: 1, seenTo: 1 }));
  const polygon = (fill) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    el.setAttribute('fill', fill);
    svg.append(el);
    return el;
  };
  for (const floor of floors) {
    floor.faces = ['#b9cbc9', '#a7bcba', '#dbe6e4'].map(polygon);
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        rooms.push({ floor, col, row, id: row * 3 + col, h: 0.12, to: 0.12, on: 0, onTo: 0, faces: [polygon(''), polygon(''), polygon('')] });
      }
    }
  }

  function box(faces, x0, y0, x1, y1, z0, z1) {
    faces[0].setAttribute('points', [point(x0, y1, z0), point(x1, y1, z0), point(x1, y1, z1), point(x0, y1, z1)].join(' '));
    faces[1].setAttribute('points', [point(x1, y0, z0), point(x1, y1, z0), point(x1, y1, z1), point(x1, y0, z1)].join(' '));
    faces[2].setAttribute('points', [point(x0, y0, z1), point(x1, y0, z1), point(x1, y1, z1), point(x0, y1, z1)].join(' '));
  }
  const tint = (off, on, t) => `rgb(${off.map((v, i) => Math.round(lerp(v, on[i], t))).join(' ')})`;
  function render() {
    for (const f of floors) {
      box(f.faces, 0, 0, 5.4, 3.9, f.z - 0.22, f.z);
      for (const face of f.faces) face.setAttribute('opacity', f.seen);
    }
    for (const r of rooms) {
      const x = 0.15 + r.col * 1.74;
      const y = 0.15 + r.row * 1.83;
      box(r.faces, x, y, x + 1.62, y + 1.74, r.floor.z, r.floor.z + r.h);
      for (const face of r.faces) face.setAttribute('opacity', r.floor.seen);
      r.faces[0].setAttribute('fill', tint([196, 212, 210], [52, 125, 136], r.on));
      r.faces[1].setAttribute('fill', tint([176, 196, 194], [36, 98, 108], r.on));
      r.faces[2].setAttribute('fill', tint([255, 255, 255], [96, 170, 181], r.on));
    }
  }
  let running = false;
  function tick() {
    let busy = false;
    const ease = motion.reduced ? 1 : 0.14;
    for (const r of rooms) {
      r.h = lerp(r.h, r.to, ease);
      r.on = lerp(r.on, r.onTo, ease);
      busy ||= Math.abs(r.h - r.to) + Math.abs(r.on - r.onTo) > 0.004;
    }
    for (const f of floors) {
      f.seen = lerp(f.seen, f.seenTo, ease);
      busy ||= Math.abs(f.seen - f.seenTo) > 0.004;
    }
    render();
    running = busy;
    if (busy) requestAnimationFrame(tick);
  }
  function highlight(hits, picked) {
    for (const r of rooms) {
      const hit = hits.some(([, , level, id]) => r.floor.level === level && r.id === id);
      const isPicked = picked && r.floor.level === picked[2] && r.id === picked[3];
      r.onTo = picked ? (isPicked ? 1 : 0) : hit ? 1 : 0;
      r.to = picked ? (isPicked ? 1.35 : 0.12) : hit ? 0.7 : 0.12;
    }
    // Floors above a picked room turn to glass, so the room is in plain view.
    for (const f of floors) f.seenTo = picked && f.level > picked[2] ? 0.1 : 1;
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }
  function choose(kind) {
    const hits = LOOKUPS[kind];
    for (const t of tabs) t.setAttribute('aria-pressed', String(t.dataset.kind === kind));
    list.replaceChildren(...hits.map((hit) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      const title = document.createElement('b');
      title.textContent = hit[0];
      const detail = document.createElement('span');
      detail.textContent = hit[1];
      button.append(title, detail);
      button.addEventListener('click', () => {
        const wasOn = button.getAttribute('aria-pressed') === 'true';
        for (const b of $$('button', list)) b.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', String(!wasOn));
        highlight(hits, wasOn ? null : hit);
      });
      li.append(button);
      return li;
    }));
    highlight(hits, null);
  }
  for (const t of tabs) t.addEventListener('click', () => choose(t.dataset.kind));
  render();
  choose('spaces');
}
