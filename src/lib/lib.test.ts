import { describe, expect, it } from 'vitest';
import { monthlyPayment, repaidShares } from './loan';
import { projected, WORTH_TODAY } from './pension';
import { CLOSE, findClashes, OPEN, place, shuffle, solve, type Flight } from './schedule';

describe('loan', () => {
  it('works out a monthly payment', () => {
    expect(Math.round(monthlyPayment(300000, 14, 36))).toBe(10253);
    expect(monthlyPayment(1200, 0, 12)).toBe(100);
  });
  it('pays back the whole loan', () => {
    const payment = monthlyPayment(300000, 14, 36);
    const repaid = repaidShares(300000, 14, 36).reduce((sum, share) => sum + share * payment, 0);
    expect(repaid).toBeCloseTo(300000, 4);
  });
});

describe('pension', () => {
  it('starts from today and grows faster with more shares', () => {
    expect(projected(60, 45)).toBe(WORTH_TODAY);
    expect(projected(80, 65)).toBeGreaterThan(projected(20, 65));
  });
});

describe('schedule', () => {
  const flight = (id: string, lane: number, start: number, length = 120): Flight => ({ id, lane, start, length });

  it('needs 30 minutes between two flights of one aircraft', () => {
    expect(findClashes([flight('a', 0, 480), flight('b', 0, 629)]).pairs).toBe(1);
    expect(findClashes([flight('a', 0, 480), flight('b', 0, 630)]).pairs).toBe(0);
    expect(findClashes([flight('a', 0, 480), flight('b', 1, 480)]).pairs).toBe(0);
  });
  it('keeps a moved flight on the board', () => {
    expect(place(flight('a', 0, 480), 0, -3)).toMatchObject({ start: OPEN, lane: 0 });
    expect(place(flight('a', 0, 480), 9999, 9)).toMatchObject({ start: CLOSE - 120, lane: 3 });
  });
  it('leaves a day without clashes as it is', () => {
    const day = [flight('a', 0, 480), flight('b', 1, 600)];
    expect(solve(day)).toEqual(day);
  });
  it('solves every shuffled day', () => {
    const day = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'].map((id, i) => flight(id, i % 4, 480, 135 + (i % 3) * 30));
    for (let i = 0; i < 100; i++) {
      const next = shuffle(day);
      expect(findClashes(next).pairs).toBeGreaterThan(0);
      expect(findClashes(solve(next)!).pairs).toBe(0);
    }
  });
});
