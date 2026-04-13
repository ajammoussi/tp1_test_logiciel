# Exercises — Unit Tests

Exercises for the lab covering fundamental unit testing concepts with Vitest.

## Exercises

### 1. `math.js` — `add` function
Addition of two numbers. Tests: positive numbers, negative numbers, zero, decimals.

### 2. `stringUtils.js` — `transform` function
Transforms a string to uppercase. Tests: empty string, lowercase, special characters, accents, mixed case.

### 3. `sort.js` — `sortNumbers` function
Sorts an array of numbers in ascending order. Tests: normal arrays, empty arrays, already sorted, reversed, edge cases (NaN, non-numeric), immutability.

### 4. `priceUtils.js` — `isPriceInRange` function
Boundary testing on a price range [min, max]. Tests at exact boundaries (min, max, min±1, max±1) and out-of-range.

### 5. `fetchUser.js` — `fetchRandomUser` (async)
Fetches a user via the Random User Generator API. Tests use a mock of `fetch` to avoid network, including an HTTP error case.
