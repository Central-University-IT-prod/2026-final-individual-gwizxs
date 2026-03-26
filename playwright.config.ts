import { defineConfig, devices } from '@playwright/test'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isCI = !!((globalThis as any).process?.env?.CI)

export default defineConfig({
	testDir: './e2e',
	fullyParallel: false,
	forbidOnly: isCI,
	retries: 0,
	workers: 1,
	reporter: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: 'http://localhost:5173',
		trace: 'on-first-retry',
		screenshot: 'only-on-failure',
	},
	timeout: 15_000,
	projects: [
		{
			name: 'chromium',
			use: {
				...devices['Desktop Chrome'],
				locale: 'ru-RU'
			},
		},
	],
	webServer: {
		command: 'npm run start',
		url: 'http://localhost:5173',
		reuseExistingServer: true,
		timeout: 30_000,
	},
})
