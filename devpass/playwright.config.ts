import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4387";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  reporter: "list",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    screenshot: "only-on-failure",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "serve out -l tcp://127.0.0.1:4387 --no-clipboard",
    url: baseURL,
    reuseExistingServer: false,
  },
});
