import type { ReactNode } from 'react';

export type SceneKind = 'sea' | 'desert' | 'city' | 'peak';

// One small drawing per kind of trip, shifted a little for each card.
const SCENES: Record<SceneKind, (shift: number) => ReactNode> = {
  sea: (i) => (
    <>
      <rect width="120" height="90" fill="#bfe6ee" />
      <circle cx={84 - i * 5} cy="30" r="12" fill="#fff3c9" />
      <path fill="#3fa3b5" d="M0 48q15-6 30 0t30 0 30 0 30 0v42H0z" />
      <path fill="#1f7687" d="M0 64q15-6 30 0t30 0 30 0 30 0v26H0z" />
      <path fill="#ff7a59" d={`M${34 + i * 4} 56h26l-5 8h-16z`} />
      <path fill="#fff" d={`M${46 + i * 4} 30v23h14z`} />
    </>
  ),
  desert: (i) => (
    <>
      <rect width="120" height="90" fill="#ffd9b0" />
      <circle cx={28 + i * 7} cy="28" r="11" fill="#ff7a59" />
      <path fill="#eda35c" d="M0 62q32-30 66-8t54-6v42H0z" />
      <path fill="#c97b3b" d="M0 80q38-28 74-10t46-8v28H0z" />
    </>
  ),
  city: (i) => (
    <>
      <rect width="120" height="90" fill="#233a5e" />
      <circle cx={94 - i * 6} cy="20" r="7" fill="#fff3c9" />
      <path fill="#4b6c9c" d={`M8 90V48h16v42zM30 90V${30 + i * 2}h18v60zM76 90V40h14v50zM96 90V54h16v36z`} />
      <path fill="#f5a3c7" d={`M52 90V${24 + i}l10-10 10 10v66z`} />
      <path fill="#ffe59a" d="M56 34h4v6h-4zM64 34h4v6h-4zM56 48h4v6h-4zM64 62h4v6h-4zM34 44h4v6h-4zM41 58h4v6h-4zM12 58h4v6h-4zM80 52h4v6h-4zM102 64h4v6h-4z" />
    </>
  ),
  peak: (i) => (
    <>
      <rect width="120" height="90" fill="#cfe3f5" />
      <path fill="#7d9bbd" d={`M0 90 ${34 + i * 2} 30l34 60z`} />
      <path fill="#48688f" d={`M30 90 ${74 - i} 18l46 72z`} />
      <path fill="#fff" d={`M${74 - i} 18l-13 21 8-4 6 6 7-7 7 6z`} />
      <path fill="#2d7d63" d="M0 90V76q30-10 60 0t60-2v16z" />
    </>
  ),
};

export const Scene = ({ kind, shift }: { kind: SceneKind; shift: number }) => (
  <svg viewBox="0 0 120 90" aria-hidden="true">{SCENES[kind](shift)}</svg>
);
