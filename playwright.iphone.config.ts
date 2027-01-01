import { defineConfig, devices } from '@playwright/test';
import ordinary from './playwright.config.ts';

/** Everything an order needs, in the engine of Safari, which every browser on an iPhone uses. */
export default defineConfig({
  ...ordinary,
  testMatch: ['order.spec.ts', 'shopping.spec.ts'],
  use: { ...ordinary.use, channel: undefined },
  projects: [{ name: 'iphone', use: devices['iPhone 13'] }],
});
