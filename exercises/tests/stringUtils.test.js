import { describe, it, expect } from 'vitest';
import { transform } from '../src/stringUtils.js';

describe('transform', () => {
  it('returns an empty string for empty input', () => {
    expect(transform('')).toBe('');
  });

  it('converts lowercase to uppercase', () => {
    expect(transform('hello world')).toBe('HELLO WORLD');
  });

  it('handles special characters', () => {
    expect(transform('hello! @world#')).toBe('HELLO! @WORLD#');
  });

  it('keeps uppercase unchanged', () => {
    expect(transform('ALREADY IN UPPERCASE')).toBe('ALREADY IN UPPERCASE');
  });

  it('handles mixed case strings', () => {
    expect(transform('HeLLo WoRLd')).toBe('HELLO WORLD');
  });

  it('handles accented characters', () => {
    expect(transform('éàü')).toBe('ÉÀÜ');
  });

  it('handles numbers in the string', () => {
    expect(transform('abc123')).toBe('ABC123');
  });
});
