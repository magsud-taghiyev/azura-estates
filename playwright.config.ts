import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';
const executablePath = process.env.AZURA_CHROME;

export default defineConfig({
  testDir: './tests/e2e',
  workers: 2,
  use: { baseURL, trace: 'retain-on-failure', launchOptions: { executablePath } },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } }
  ],
  webServer: { command: 'node scripts/preview.mjs', url: baseURL, reuseExistingServer: !process.env.CI }
});
