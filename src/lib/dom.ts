import type { CSSProperties } from 'react';

// Custom properties are not in React's style type, so this is the one cast.
export const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
