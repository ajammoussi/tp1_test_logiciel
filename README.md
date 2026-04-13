# TP — Software Testing with Vitest

Practical exercises on unit testing in JavaScript with [Vitest](https://vitest.dev/).

The project is divided into two parts:

- **`exercises/`** — The lab exercises (math functions, strings, sorting, price utilities, async fetch)
- **`project/`** — Personal project: a todo management application (Todo App)

---

## Structure

```
tp-test/
├── exercises/
│   ├── src/
│   │   ├── math.js          # add(a, b)
│   │   ├── stringUtils.js   # transform(str)
│   │   ├── sort.js          # sortNumbers(arr)
│   │   ├── priceUtils.js    # isPriceInRange(price, min, max)
│   │   └── fetchUser.js     # fetchRandomUser()
│   └── tests/
│       ├── math.test.js
│       ├── stringUtils.test.js
│       ├── sort.test.js
│       ├── priceUtils.test.js
│       └── fetchUser.test.js
├── project/
│   ├── src/
│   │   └── todo.js          # addTodo, removeTodo, toggleTodo, filterTodos, countTodos
│   └── tests/
│       └── todo.test.js
├── vitest.config.js
└── package.json
```

---

## Installation

```bash
npm install
```

## Commands

| Command | Description |
|---|---|
| `npm run test` | Run all tests once |
| `npm run test:watch` | Watch mode (rerun on each change) |
| `npm run test:coverage` | Tests + coverage report |

---

## Test results

![Test results](assets/test.PNG)

## Code coverage

![Code coverage](assets/coverage.PNG)
