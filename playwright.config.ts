import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

// Use a preinstalled Chromium when there is one, otherwise Playwright's own.
const local = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
const launchOptions = existsSync(local) ? { executablePath: local } : {};

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173', launchOptions },
  webServer: { command: 'npm run preview', url: 'http://localhost:4173', reuseExistingServer: true },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
  ],
});
