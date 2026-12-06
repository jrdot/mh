import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'auth-server',
    include: ['src/**/*.test.ts'],
  },
});
