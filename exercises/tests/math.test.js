import { describe, it, expect } from 'vitest';
import { add } from '../src/math.js';

describe('add', () => {
  it('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('adds a positive and a negative number', () => {
    expect(add(10, -4)).toBe(6);
  });

  it('returns 0 when adding 0 and 0', () => {
    expect(add(0, 0)).toBe(0);
  });

  it('handles decimal numbers', () => {
    expect(add(1.5, 2.5)).toBeCloseTo(4);
  });
});
