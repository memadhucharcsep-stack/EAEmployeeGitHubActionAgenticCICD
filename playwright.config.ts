import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/results.xml' }]
  ],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:5114',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    navigationTimeout: 15_000,
    actionTimeout: 10_000,
    ...devices['Desktop Chrome']
  },
  // Set START_APP=true to let Playwright launch the ASP.NET app when .NET 8 is installed.
  webServer: process.env.START_APP === 'true'
    ? { command: 'dotnet run --no-launch-profile --urls http://127.0.0.1:5114', url: 'http://127.0.0.1:5114', reuseExistingServer: !process.env.CI, timeout: 120_000 }
    : undefined,
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ]
});
