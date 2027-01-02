import { defineConfig, devices } from '@playwright/test'

const APP_URL = 'http://localhost:3100'
const API_URL = 'http://localhost:4010'
const realApi = process.env.E2E_API === 'real'

const app = { command: 'npm run preview', url: APP_URL, reuseExistingServer: !process.env.CI }
const fakeApi = { command: 'node e2e/fakeApi.ts', url: `${API_URL}/health` }

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: 4,
  timeout: 20_000,
  expect: { timeout: 7_000 },
  reporter: 'list',
  use: {
    baseURL: APP_URL,
    locale: 'pt-BR',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'android', use: devices['Pixel 7'] },
    { name: 'iphone', use: devices['iPhone 15'] },
  ],
  webServer: realApi ? [app] : [app, fakeApi],
})
