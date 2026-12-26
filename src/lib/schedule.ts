import { clamp } from './dom';

export interface Flight { id: string; lane: number; start: number; length: number }

// Times are minutes after midnight.
export const OPEN = 8 * 60;
export const CLOSE = 20 * 60;
export const DAY = CLOSE - OPEN;
export const LANES = 4;
export const TURN = 30;
const STEP = 15;

export const clock = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

const tooClose = (a: Flight, b: Flight) =>
  a.lane === b.lane && a.start < b.start + b.length + TURN && b.start < a.start + a.length + TURN;

export function findClashes(flights: Flight[]) {
  const clashing = new Set<string>();
  let pairs = 0;
  flights.forEach((a, i) => {
    for (const b of flights.slice(i + 1)) {
      if (!tooClose(a, b)) continue;
      clashing.add(a.id).add(b.id);
      pairs++;
    }
  });
  return { clashing, pairs };
}

export const place = (flight: Flight, start: number, lane: number): Flight => ({
  ...flight,
  start: clamp(Math.round(start / STEP) * STEP, OPEN, CLOSE - flight.length),
  lane: clamp(lane, 0, LANES - 1),
});

// Keeps every flight as close as possible to its own time and aircraft.
export function solve(flights: Flight[]): Flight[] | null {
  const placed: Flight[] = [];
  for (const flight of flights.toSorted((a, b) => a.start - b.start || b.length - a.length)) {
    let best: { cost: number; flight: Flight } | null = null;
    for (let lane = 0; lane < LANES; lane++) {
      for (let start = OPEN; start + flight.length <= CLOSE; start += STEP) {
        const cost = Math.abs(start - flight.start) + Math.abs(lane - flight.lane) * 20;
        const option = { ...flight, lane, start };
        if ((!best || cost < best.cost) && !placed.some((p) => tooClose(p, option))) best = { cost, flight: option };
      }
    }
    if (!best) return null;
    placed.push(best.flight);
  }
  return flights.map((flight) => placed.find((p) => p.id === flight.id)!);
}

// A random day that has clashes, all of which can be solved.
export function shuffle(flights: Flight[]): Flight[] {
  const next = flights.map((flight) => ({
    ...flight,
    lane: Math.floor(Math.random() * LANES),
    start: OPEN + STEP * Math.floor((Math.random() * (DAY - flight.length)) / STEP),
  }));
  return findClashes(next).pairs > 0 && solve(next) ? next : shuffle(flights);
}
