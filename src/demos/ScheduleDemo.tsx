import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { vars } from '../lib/dom';
import { CLOSE, clock, DAY, findClashes, LANES, OPEN, place, shuffle, solve, type Flight } from '../lib/schedule';

const flight = (id: string, lane: number, start: number, length: number): Flight => ({ id, lane, start, length });
const START = [
  flight('101', 0, 495, 150), flight('102', 0, 615, 165), flight('103', 0, 900, 150),
  flight('201', 1, 510, 120), flight('202', 1, 690, 180), flight('203', 1, 840, 165),
  flight('301', 2, 540, 210), flight('302', 2, 930, 180),
  flight('401', 3, 600, 135), flight('402', 3, 780, 135), flight('403', 3, 885, 165),
];
const HOURS = Array.from({ length: (CLOSE - OPEN) / 120 }, (_, i) => OPEN + i * 120);
const ARROWS: Record<string, [minutes: number, lanes: number]> = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

export function ScheduleDemo() {
  const [flights, setFlights] = useState(START);
  const [dragged, setDragged] = useState<string | null>(null);
  const grip = useRef({ x: 0, y: 0, start: 0, lane: 0, minute: 0, row: 0 });
  const track = useRef<HTMLDivElement>(null);
  const { clashing, pairs } = findClashes(flights);

  const move = (f: Flight, start: number, lane: number) =>
    setFlights((all) => all.map((other) => (other.id === f.id ? place(f, start, lane) : other)));

  function grab(e: PointerEvent<HTMLButtonElement>, f: Flight) {
    if (e.button || !track.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const box = track.current.getBoundingClientRect();
    grip.current = { x: e.clientX, y: e.clientY, start: f.start, lane: f.lane, minute: DAY / box.width, row: box.height / LANES };
    setDragged(f.id);
  }
  function drag(e: PointerEvent, f: Flight) {
    if (dragged !== f.id) return;
    const { x, y, start, lane, minute, row } = grip.current;
    move(f, start + (e.clientX - x) * minute, lane + Math.round((e.clientY - y) / row));
  }
  function nudge(e: KeyboardEvent, f: Flight) {
    const step = ARROWS[e.key];
    if (!step) return;
    e.preventDefault();
    move(f, f.start + step[0], f.lane + step[1]);
  }
  const drop = () => setDragged(null);

  return (
    <>
      <div className="board-top">
        <p role="status">{pairs === 0 ? 'No clashes. Every aircraft makes it.' : `${pairs} ${pairs === 1 ? 'clash' : 'clashes'} to sort out`}</p>
        <button type="button" className="btn small" onClick={() => setFlights((all) => solve(all) ?? all)}>Fix the clashes</button>
        <button type="button" className="btn small quiet" onClick={() => setFlights(shuffle(flights))}>Shuffle</button>
      </div>
      <div className="board">
        <div className="hours" aria-hidden="true">
          {HOURS.map((time) => <span key={time} style={{ left: `${((time - OPEN) / DAY) * 100}%` }}>{clock(time).replace(':00', '')}</span>)}
        </div>
        <div className="lanes">
          {Array.from({ length: LANES }, (_, lane) => <div key={lane} className="lane">Aircraft {lane + 1}</div>)}
          <div className="track" ref={track}>
            {flights.map((f) => {
              const clashes = clashing.has(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  className={['flight', clashes && 'bad', dragged === f.id && 'drag'].filter(Boolean).join(' ')}
                  style={vars({ '--x': ((f.start - OPEN) / DAY) * 100, '--w': (f.length / DAY) * 100, '--lane': f.lane })}
                  aria-label={`Flight ${f.id}, aircraft ${f.lane + 1}, ${clock(f.start)} to ${clock(f.start + f.length)}${clashes ? ', clashes' : ''}`}
                  onPointerDown={(e) => grab(e, f)}
                  onPointerMove={(e) => drag(e, f)}
                  onPointerUp={drop}
                  onPointerCancel={drop}
                  onKeyDown={(e) => nudge(e, f)}
                >
                  {f.id}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
