import { defineConfig } from '@playwright/test'

/*
 * E2E against a running server (npm run build && npm start, with .env.local).
 * Uses the installed Chrome so no browser download is needed.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 120_000,
  expect: { timeout: 20_000 },
  workers: 1,
  use: { baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:3100', channel: 'chrome', trace: 'retain-on-failure' },
  projects: [
    { name: 'mobile', use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } },
  ],
})
