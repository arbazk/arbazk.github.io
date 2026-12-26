import { useState } from 'react';
import { Tabs } from '../components/Tabs';
import { useEased } from '../lib/useEased';

interface Hit { name: string; detail: string; floor: number; room: number }
const hit = (name: string, detail: string, floor: number, room: number): Hit => ({ name, detail, floor, room });

// Sample rooms on three floors. Each floor is a grid of 3 by 2.
const KINDS = { spaces: 'Spaces', equipment: 'Equipment', maintenance: 'Maintenance' };
const LOOKUPS: Record<keyof typeof KINDS, Hit[]> = {
  spaces: [
    hit('Meeting room 3.02', 'Free until 3 PM', 2, 1),
    hit('Training hall', 'Seats 40', 1, 3),
    hit('Quiet office 2.06', 'Free all day', 1, 5),
    hit('Reception', 'Ground floor', 0, 4),
  ],
  equipment: [
    hit('Air handler 2', 'Plant room, ground floor', 0, 3),
    hit('Projector 14', 'Training hall', 1, 3),
    hit('Server rack B', 'Comms room, level 3', 2, 5),
    hit('Water pump 1', 'Plant room, ground floor', 0, 3),
  ],
  maintenance: [
    hit('Leaking tap', 'Kitchen, level 2, due today', 1, 4),
    hit('Filter change', 'Air handler 2, due Thursday', 0, 3),
    hit('Door sensor', 'Meeting room 3.02, in progress', 2, 1),
    hit('Light panel', 'Corridor, level 3, parts ordered', 2, 3),
  ],
};

const FLOORS = [0, 1, 2];
const ROOMS = [0, 1, 2, 3, 4, 5];
const FLAT = 0.12;
const SCALE = 38;

const point = (x: number, y: number, z: number) =>
  `${(210 + (x - y) * 0.866 * SCALE).toFixed(1)},${(292 + (x + y) * 0.5 * SCALE - z * SCALE).toFixed(1)}`;

type Rgb = [number, number, number];
const mix = (from: Rgb, to: Rgb, t: number) => `rgb(${from.map((v, i) => Math.round(v + (to[i]! - v) * t)).join(' ')})`;

// One box, drawn as its three visible sides: front, right and top.
function Box({ x, y, z, w, d, h, sides }: { x: number; y: number; z: number; w: number; d: number; h: number; sides: [string, string, string] }) {
  const [x1, y1, z1] = [x + w, y + d, z + h];
  return (
    <>
      <polygon fill={sides[0]} points={[point(x, y1, z), point(x1, y1, z), point(x1, y1, z1), point(x, y1, z1)].join(' ')} />
      <polygon fill={sides[1]} points={[point(x1, y, z), point(x1, y1, z), point(x1, y1, z1), point(x1, y, z1)].join(' ')} />
      <polygon fill={sides[2]} points={[point(x, y, z1), point(x1, y, z1), point(x1, y1, z1), point(x, y1, z1)].join(' ')} />
    </>
  );
}

export function BuildingDemo() {
  const [kind, setKind] = useState<keyof typeof KINDS>('spaces');
  const [picked, setPicked] = useState<Hit | null>(null);
  const hits = LOOKUPS[kind];

  // Rooms in the result rise and take the accent colour. A picked room stands
  // alone, and the floors above it turn to glass so that it stays in view.
  const lit = picked ? [picked] : hits;
  const on = FLOORS.flatMap((floor) => ROOMS.map((room) => (lit.some((h) => h.floor === floor && h.room === room) ? 1 : 0)));
  const colour = useEased(on, 0.14, 0.004);
  const height = useEased(on.map((v) => (v ? (picked ? 1.35 : 0.7) : FLAT)), 0.14, 0.004);
  const seen = useEased(FLOORS.map((floor) => (picked && floor > picked.floor ? 0.1 : 1)), 0.14, 0.004);

  return (
    <>
      <Tabs label="Look up" options={KINDS} value={kind} onChange={(next) => { setKind(next); setPicked(null); }} />
      <div className="building">
        <svg className="iso" viewBox="70 40 330 446" role="img" aria-label="A three-storey sample building with the matching rooms raised">
          {FLOORS.map((floor) => {
            const z = floor * 2.35;
            return (
              <g key={floor} opacity={seen[floor]}>
                <Box x={0} y={0} z={z - 0.22} w={5.4} d={3.9} h={0.22} sides={['#b9cbc9', '#a7bcba', '#dbe6e4']} />
                {ROOMS.map((room) => {
                  const i = floor * ROOMS.length + room;
                  const t = colour[i]!;
                  return (
                    <Box
                      key={room}
                      x={0.15 + (room % 3) * 1.74}
                      y={0.15 + Math.floor(room / 3) * 1.83}
                      z={z}
                      w={1.62}
                      d={1.74}
                      h={height[i]!}
                      sides={[mix([196, 212, 210], [52, 125, 136], t), mix([176, 196, 194], [36, 98, 108], t), mix([255, 255, 255], [96, 170, 181], t)]}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
        <ul className="hits">
          {hits.map((h) => (
            <li key={h.name}>
              <button type="button" aria-pressed={h === picked} onClick={() => setPicked(h === picked ? null : h)}>
                <b>{h.name}</b><span>{h.detail}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
