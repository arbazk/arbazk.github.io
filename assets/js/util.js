export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Demos jump straight to their result when the visitor asks for less motion.
export const motion = { reduced: matchMedia('(prefers-reduced-motion: reduce)').matches };

// Fills the track of a range input up to its thumb.
export function paintRange(input) {
  const { min, max, value } = input;
  input.style.setProperty('--p', `${((value - min) / (max - min)) * 100}%`);
}
