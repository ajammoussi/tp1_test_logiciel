/**
 * Sorts an array of numbers in ascending order.
 * @param {number[]} arr
 * @returns {number[]}
 * @throws {Error} If the input is not an array, contains non-numeric values, or contains NaN.
 */
export function sortNumbers(arr) {
  if (!Array.isArray(arr)) throw new Error('Argument must be an array');
  if (arr.some((x) => typeof x !== 'number')) throw new Error('Array must contain only numbers');
  if (arr.some((x) => isNaN(x))) throw new Error('Array must not contain NaN');
  return [...arr].sort((a, b) => a - b);
}
