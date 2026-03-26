import { expect, test } from '@playwright/test'
import { clearGameState, injectStartedGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectStartedGameState(page)
	await page.goto('/game')
})

test('Fuzzysort корректно обрабатывает опечатки и другой регистр', async ({ page }) => {
	await page.evaluate(() => {
		const boardStr = localStorage.getItem('game_board')
		if (boardStr) {
			const board = JSON.parse(boardStr)
			board.themes[0].questions[0].answer = 'Александр Пушкин'
			localStorage.setItem('game_board', JSON.stringify(board))
		}
	})

	await page.reload()

	await page.getByText('100').nth(1).click()
	await expect(page.getByText('Q1')).toBeVisible()

	await page.keyboard.press('v')

	const answerInput = page.getByTestId('answer-input')
	await expect(answerInput).toBeVisible()

	await answerInput.fill('алексанДР пушкен')
	await page.getByTestId('answer-submit-btn').click()

	await expect(page.getByText('+ 100')).toBeVisible()

	await page.waitForTimeout(3000)
	const playersScore = page.getByTestId('player-score-card-1')
	await expect(playersScore).toContainText('100')
})
