import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './dom';

// Moves a list of numbers towards its goal a little on every frame.
// Visitors who ask for less motion get the goal at once.
export function useEased(goal: number[], ease: number, closeEnough: number) {
  const [now, setNow] = useState(goal);
  const current = useRef(goal);
  const key = goal.join();

  useEffect(() => {
    const target = key.split(',').map(Number);
    const still = prefersReducedMotion();
    let frame = 0;
    const step = () => {
      const next = current.current.map((value, i) => {
        const left = target[i]! - value;
        return still || Math.abs(left) < closeEnough ? target[i]! : value + left * ease;
      });
      const moved = next.some((value, i) => value !== current.current[i]);
      current.current = next;
      if (!moved) return;
      setNow(next);
      frame = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(frame);
  }, [key, ease, closeEnough]);

  return now;
}
