import { defineConfig, devices } from '@playwright/test';

const env = (globalThis as unknown as {
  process?: { env?: Record<string, string | undefined> };
}).process?.env;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: env?.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: env?.BASE_URL ?? 'https://playground.qatools.dev',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});