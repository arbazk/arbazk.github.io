---
title: Build a drag-and-drop schedule in React without a library
description: Build a small schedule board in React and TypeScript with pointer events, snapping, clash checks and keyboard support, and no other packages.
published: 2026-12-27
---

At Laminaar Aviation Infotech I built a custom Gantt-chart library for flight and crew scheduling. The dragging itself takes about 25 lines. What needs care is everything around it: time, snapping, clashes and the keyboard.

This article builds a small version of that board in React and TypeScript, with no other packages. You can try a fuller one, with flights and aircraft, on [my portfolio](https://arbazk.github.io/).

## Keep pixels out of your data

A job on the board is a lane, a start and a length. Times are minutes after midnight, so every calculation is plain arithmetic.

```ts
export type Job = { id: string; lane: number; start: number; length: number };

export const OPEN = 8 * 60;   // 8 AM, in minutes after midnight
export const CLOSE = 20 * 60; // 8 PM
export const DAY = CLOSE - OPEN;
export const LANES = 4;
const STEP = 15;              // snap to a quarter of an hour
const GAP = 30;               // minutes needed between two jobs in a lane
```

There are no pixel positions here. The board can be 300 or 1,300 pixels wide and the data stays the same.

## Put every rule in one function

Whatever moves a job, a mouse, a finger or a key, it goes through `place`. It snaps the start to a quarter of an hour and keeps the job inside the day and the lanes.

```ts
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const place = (job: Job, start: number, lane: number): Job => ({
  ...job,
  start: clamp(Math.round(start / STEP) * STEP, OPEN, CLOSE - job.length),
  lane: clamp(lane, 0, LANES - 1),
});
```

Because the rules live in one pure function, the drag code never has to check a limit, and you can test the rules without a browser.

## Hold one list of jobs

The board keeps its jobs in state. `move` is the only way to change them, and it always goes through `place`.

```tsx
const [jobs, setJobs] = useState(initial);
const [dragged, setDragged] = useState<string | null>(null);
const board = useRef<HTMLDivElement>(null);
const grip = useRef({ x: 0, y: 0, start: 0, lane: 0, perPixel: 0, laneHeight: 0 });

const move = (job: Job, start: number, lane: number) =>
  setJobs((all) => all.map((other) => (other.id === job.id ? place(job, start, lane) : other)));
const drop = () => setDragged(null);
```

## Draw with percentages

Each job is a button, placed by percentages of the day. That gives you resizing for free, and a button can take keyboard focus with no extra work.

```tsx
<button
  key={job.id}
  type="button"
  className={clashing.has(job.id) ? 'job clash' : 'job'}
  style={{
    left: `${((job.start - OPEN) / DAY) * 100}%`,
    width: `${(job.length / DAY) * 100}%`,
    top: `${(job.lane / LANES) * 100}%`,
  }}
  aria-label={`${job.id}, lane ${job.lane + 1}, ${clock(job.start)} to ${clock(job.start + job.length)}${clashing.has(job.id) ? ', clashes' : ''}`}
  onPointerDown={(e) => grab(e, job)}
  onPointerMove={(e) => drag(e, job)}
  onPointerUp={drop}
  onPointerCancel={drop}
  onKeyDown={(e) => nudge(e, job)}
>
  {job.id}
</button>
```

`clock` turns minutes into a time to read:

```ts
export const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
```

The label matters. A screen reader user hears "B1, lane 2, 11:30 to 13:30" and not only "B1".

```css
.board {
  position: relative;
  height: 240px;
  background: repeating-linear-gradient(transparent 0 59px, #ddd 59px 60px);
}
.job {
  position: absolute;
  height: 44px;
  margin-top: 8px;
  cursor: grab;
  touch-action: none; /* a finger drags the job, not the page */
  user-select: none;
}
.job.clash {
  outline: 2px solid #c2410c;
}
```

Don't skip `touch-action: none`. Without it, the browser takes the gesture for scrolling and your drag stops after a few pixels on a phone.

## Drag with pointer events

Pointer events cover mouse, touch and pen with the same handlers. When the drag starts, save where the pointer was and where the job was.

```tsx
function grab(e: PointerEvent<HTMLButtonElement>, job: Job) {
  if (e.button || !board.current) return;
  e.currentTarget.setPointerCapture(e.pointerId);
  const box = board.current.getBoundingClientRect();
  grip.current = {
    x: e.clientX,
    y: e.clientY,
    start: job.start,
    lane: job.lane,
    perPixel: DAY / box.width,
    laneHeight: box.height / LANES,
  };
  setDragged(job.id);
}

function drag(e: PointerEvent, job: Job) {
  if (dragged !== job.id) return;
  const { x, y, start, lane, perPixel, laneHeight } = grip.current;
  move(
    job,
    start + (e.clientX - x) * perPixel,
    lane + Math.round((e.clientY - y) / laneHeight),
  );
}
```

Two details do most of the work:

- **Pointer capture.** After `setPointerCapture`, the button keeps getting move events even when the pointer leaves it, so you don't need listeners on the window.
- **Measure from the start of the drag.** Each move is worked out from the saved position, not from the last event. If you add up small steps instead, snapping swallows each one and the job hardly moves.

## Let the keyboard do it too

Dragging alone leaves out anyone who can't use a pointer. Because `place` has all the rules, arrow keys take a few lines.

```tsx
const ARROWS: Record<string, [minutes: number, lanes: number]> = {
  ArrowLeft: [-15, 0],
  ArrowRight: [15, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

function nudge(e: KeyboardEvent, job: Job) {
  const step = ARROWS[e.key];
  if (!step) return;
  e.preventDefault();
  move(job, job.start + step[0], job.lane + step[1]);
}
```

## Find the clashes

Two jobs in a lane clash when they overlap, or when the gap between them is too short. An aircraft needs time on the ground, so a gap of zero isn't enough.

```ts
const tooClose = (a: Job, b: Job) =>
  a.lane === b.lane &&
  a.start < b.start + b.length + GAP &&
  b.start < a.start + a.length + GAP;

export const clashes = (jobs: Job[]) =>
  new Set(
    jobs
      .filter((a) => jobs.some((b) => a.id !== b.id && tooClose(a, b)))
      .map((job) => job.id),
  );
```

Don't keep the clashes in state. Work them out on each render from the jobs, and they can never be out of date.

```tsx
const clashing = clashes(jobs);
```

Show the count in an element with `role="status"`, so screen readers announce it when it changes. Comparing every pair is fine for a day on one screen. For thousands of jobs, sort each lane by start time and compare each job with the latest end so far.

## What to test

The rules are the part that breaks quietly, so test those first:

- A gap of 30 minutes is fine and a gap of 15 isn't.
- A job dragged far past the end of the day stops at the end of the day.
- After the drop, moving the pointer does nothing.

## What a real product adds

This version keeps everything in the browser. For real use I would add saving with a check on the server, since two people can move the same job, then undo, and drawing only the rows on screen once there are many of them.

The full board, with a button that solves the clashes, is on [my portfolio](https://arbazk.github.io/), and [its code is on GitHub](https://github.com/arbazk/arbazk.github.io).
