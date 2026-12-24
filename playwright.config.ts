import { defineConfig } from '@playwright/test'

const port = process.env.PLAYWRIGHT_PORT ?? '5173'
const baseURL = 'http://localhost:' + port
export default defineConfig({
  testDir: './tests',
  use: { baseURL, channel: 'chrome', viewport: { width: 1440, height: 900 } },
  webServer: {
    command: 'npm run dev -- --host localhost --port ' + port + ' --strictPort',
    url: baseURL,
    reuseExistingServer: true,
  },
})
