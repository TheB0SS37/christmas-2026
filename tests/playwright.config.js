const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  timeout: 25000,
  workers: 3,
  reporter: "list",
  use: { screenshot: "only-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 375, height: 740 } } },
    { name: "safari", use: { ...devices["Desktop Safari"], viewport: { width: 1280, height: 800 } } }
  ]
});
