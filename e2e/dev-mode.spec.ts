import { expect, test } from '@playwright/test'
import { clearGameState, injectStartedGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectStartedGameState(page)
	await page.reload()
})

test('включение Dev mode и использование кнопок управления счетом', async ({ page }) => {
	await page.getByTestId('settings-btn').click()
	await page.getByTestId('dev-mode-switch').locator('..').click()
	await page.keyboard.press('Escape')
	await page.goto('/game')

	const p1ScoreCard = page.getByTestId('player-score-card-1')
	await expect(p1ScoreCard.getByText('0', { exact: true })).toBeVisible()

	await p1ScoreCard.getByRole('button', { name: '+' }).click()
	await expect(p1ScoreCard.getByText('100')).toBeVisible()

	await p1ScoreCard.getByRole('button', { name: '−' }).click()
	await p1ScoreCard.getByRole('button', { name: '−' }).click()
	await expect(p1ScoreCard.getByText('-100')).toBeVisible()
})
