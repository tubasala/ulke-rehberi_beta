import { defineConfig, devices } from '@playwright/test';

const PORT = 8899;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chrome',
      // Locally the installed Chrome is used, so no browser download is needed (ADR 0006)
      use: { ...devices['Desktop Chrome'], channel: isCI ? undefined : 'chrome' }
    }
  ],
  webServer: {
    command: `python3 -m http.server ${PORT} --bind 127.0.0.1 --directory site`,
    url: `http://127.0.0.1:${PORT}/index.html`,
    reuseExistingServer: !isCI
  }
});
