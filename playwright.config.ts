import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  ...(process.env.APP_BASE_URL ? {} : {
    webServer: {
      command: process.env.CI ? 'npm run start' : 'npm run dev',
      url: 'http://localhost:3000',
      env: { CONTENT_PREVIEW_ENABLED: 'true', VERCEL_ENV: 'preview' },
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  }),
});
