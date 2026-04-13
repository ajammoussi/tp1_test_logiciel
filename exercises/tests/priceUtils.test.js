import { describe, it, expect } from 'vitest';
import { isPriceInRange } from '../src/priceUtils.js';

describe('isPriceInRange - Boundary testing', () => {
  it('returns true when price equals minimum (lower bound)', () => {
    expect(isPriceInRange(10, 10, 100)).toBe(true);
  });

  it('returns true when price equals maximum (upper bound)', () => {
    expect(isPriceInRange(100, 10, 100)).toBe(true);
  });

  it('returns true when price is between min and max', () => {
    expect(isPriceInRange(50, 10, 100)).toBe(true);
  });

  it('returns false when price is below minimum', () => {
    expect(isPriceInRange(5, 10, 100)).toBe(false);
  });

  it('returns false when price is above maximum', () => {
    expect(isPriceInRange(200, 10, 100)).toBe(false);
  });

  it('returns false when price is just below minimum (min - 1)', () => {
    expect(isPriceInRange(9, 10, 100)).toBe(false);
  });

  it('returns false when price is just above maximum (max + 1)', () => {
    expect(isPriceInRange(101, 10, 100)).toBe(false);
  });

  it('returns true when price is just above minimum (min + 1)', () => {
    expect(isPriceInRange(11, 10, 100)).toBe(true);
  });

  it('returns true when price is just below maximum (max - 1)', () => {
    expect(isPriceInRange(99, 10, 100)).toBe(true);
  });

  it('returns true when min and max are equal and price is equal', () => {
    expect(isPriceInRange(50, 50, 50)).toBe(true);
  });

  it('returns false when price is negative and out of range', () => {
    expect(isPriceInRange(-1, 0, 100)).toBe(false);
  });

  it('returns true when price is 0 and 0 is the minimum', () => {
    expect(isPriceInRange(0, 0, 100)).toBe(true);
  });
});
