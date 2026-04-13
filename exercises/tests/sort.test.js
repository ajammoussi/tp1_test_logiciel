import { describe, it, expect } from 'vitest';
import { sortNumbers } from '../src/sort.js';

describe('sortNumbers', () => {
  it('sorts an array of numbers in ascending order', () => {
    expect(sortNumbers([3, 1, 4, 1, 5, 9, 2])).toEqual([1, 1, 2, 3, 4, 5, 9]);
  });

  it('returns an empty array for an empty array', () => {
    expect(sortNumbers([])).toEqual([]);
  });

  it('returns the same array if already sorted', () => {
    expect(sortNumbers([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it('sorts a reversed array', () => {
    expect(sortNumbers([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
  });

  it('handles a single-element array', () => {
    expect(sortNumbers([42])).toEqual([42]);
  });

  it('handles negative numbers', () => {
    expect(sortNumbers([-3, 0, -1, 2])).toEqual([-3, -1, 0, 2]);
  });

  it('handles decimal numbers', () => {
    expect(sortNumbers([3.5, 1.2, 2.8])).toEqual([1.2, 2.8, 3.5]);
  });

  it('does not modify the original array', () => {
    const original = [3, 1, 2];
    sortNumbers(original);
    expect(original).toEqual([3, 1, 2]);
  });

  it("throws if the argument is not an array", () => {
    expect(() => sortNumbers('not an array')).toThrow('Argument must be an array');
  });

  it('throws if the array contains non-numeric elements', () => {
    expect(() => sortNumbers([1, 'two', 3])).toThrow('Array must contain only numbers');
  });

  it('throws if the array contains NaN', () => {
    expect(() => sortNumbers([1, NaN, 3])).toThrow('Array must not contain NaN');
  });
});
