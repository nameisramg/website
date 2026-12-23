import { defineConfig, devices } from "@playwright/test";

// Smoke tests run against the production build served by `astro preview` on its own
// port (4322) with --ignore-lock, so they never clash with a dev or preview server on 4321.
export default defineConfig({
  testDir: "tests",
  use: { baseURL: "http://localhost:4322" },
  webServer: {
    // Test-only public files (the header video) are added to the test build only.
    command:
      "pnpm build && cp -R tests/fixtures/public/. dist-test/ && pnpm preview --port 4322 --ignore-lock",
    url: "http://localhost:4322",
    reuseExistingServer: false,
    timeout: 120_000,
    // Builds with tests/fixtures/projects instead of the real (drafted) projects.
    env: { TEST_FIXTURES: "1" },
  },
  projects: [
    {
      name: "light",
      use: { ...devices["Desktop Chrome"], colorScheme: "light" },
    },
    {
      name: "dark",
      use: { ...devices["Desktop Chrome"], colorScheme: "dark" },
    },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
