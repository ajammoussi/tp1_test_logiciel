/**
 * Checks whether a price is within a given range [min, max] (inclusive).
 * @param {number} price
 * @param {number} min
 * @param {number} max
 * @returns {boolean}
 */
export function isPriceInRange(price, min, max) {
  return price >= min && price <= max;
}
