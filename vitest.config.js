import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['exercises/tests/**/*.test.js', 'project/tests/**/*.test.js'],
    coverage: {
      provider: 'v8',
      include: ['exercises/src/**/*.js', 'project/src/**/*.js'],
    },
  },
});
