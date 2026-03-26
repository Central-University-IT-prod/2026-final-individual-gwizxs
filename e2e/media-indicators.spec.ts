import { expect, test } from '@playwright/test'
import { clearGameState, injectStartedGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectStartedGameState(page)
	await page.evaluate(() => localStorage.setItem('gwizxs_onboarding_shown', 'true'))
	await page.goto('/game')
})

test('Индикатор медиа появляется на вопросах типа Кот в мешке с медиа', async ({ page }) => {
	await page.evaluate(() => {
		const boardStr = localStorage.getItem('game_board')
		if (boardStr) {
			const board = JSON.parse(boardStr)
			board.themes[0].questions[0].type = 'cat'
			board.themes[0].questions[0].mediaType = 'image'
			board.themes[0].questions[0].mediaUrl = 'https://example.com/image.jpg'
			board.themes[0].questions[0].catCost = 200
			board.themes[0].questions[0].catTheme = 'Секретная тема'
			localStorage.setItem('game_board', JSON.stringify(board))
		}
	})

	await page.reload()

	await page.getByText('100').nth(1).click()

	await expect(page.getByText('Кот в мешке!')).toBeVisible()

	const indicator = page.getByTestId('media-indicator')
	await expect(indicator).toBeVisible()
})

test('Индикатор медиа появляется на вопросах типа Аукцион с медиа', async ({ page }) => {
	await page.evaluate(() => {
		const boardStr = localStorage.getItem('game_board')
		if (boardStr) {
			const board = JSON.parse(boardStr)
			board.themes[0].questions[1].type = 'auction'
			board.themes[0].questions[1].mediaType = 'video'
			board.themes[0].questions[1].mediaUrl = 'https://example.com/video.mp4'
			localStorage.setItem('game_board', JSON.stringify(board))
		}
	})

	await page.reload()

	await page.getByText('200').nth(1).click()

	await expect(page.getByText('АУКЦИОН!')).toBeVisible()

	const indicator = page.getByTestId('media-indicator')
	await expect(indicator).toBeVisible()
})
