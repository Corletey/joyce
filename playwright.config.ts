import { defineConfig, devices } from '@playwright/test';

/** Browser tests run against the built site, exactly as visitors get it. Build first. */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  timeout: 60_000,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  use: {
    actionTimeout: 10_000,
    baseURL: 'http://localhost:4321',
    // The Chromium that comes with Playwright cannot play our films.
    channel: 'chrome',
    // The spare pages would hide requests from tests that hold them back. One test switches them on.
    serviceWorkers: 'block',
  },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        // Most computers show a scroll bar, and it takes room away from the page. Test browsers hide it.
        launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] },
      },
    },
  ],
  webServer: {
    command: 'npm run preview -- --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
  },
});
