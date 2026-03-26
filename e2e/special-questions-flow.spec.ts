import { expect, test } from '@playwright/test'
import { clearGameState, injectStartedGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectStartedGameState(page)
})

test('полный цикл вопроса Кот в мешке', async ({ page }) => {
	await page.evaluate(() => {
		const board = JSON.parse(localStorage.getItem('game_board') || '{}')
		if (board.themes) {
			board.themes[0].questions[0].type = 'cat'
			board.themes[0].questions[0].catCost = 500
			board.themes[0].questions[0].catTheme = 'Секретная тема'
			localStorage.setItem('game_board', JSON.stringify(board))
		}
	})

	await page.goto('/game')

	await page.getByText('100').nth(1).click()

	await expect(page.getByText('Кот в мешке!')).toBeVisible()
	await page.getByRole('button', { name: 'Выбрать получателя' }).click()

	await expect(page.getByText('Кому передать вопрос?')).toBeVisible()
	await page.locator('button', { hasText: 'Захар' }).click()

	await expect(page.getByText('Ставка')).toBeVisible()
	await page.getByRole('button', { name: '500' }).click()

	await expect(page.getByText('Секретная тема')).toBeVisible()
	await page.getByPlaceholder('Введите ответ...').fill('A1')
	await page.locator('button', { hasText: 'Ответить' }).click()

	await expect(page.getByText('Правильно').first()).toBeVisible()
})

test('полный цикл вопроса Аукцион', async ({ page }) => {
	await page.evaluate(() => {
		const board = JSON.parse(localStorage.getItem('game_board') || '{}')
		if (board.themes) {
			board.themes[0].questions[0].type = 'auction'
			localStorage.setItem('game_board', JSON.stringify(board))
		}

		const session = JSON.parse(localStorage.getItem('game_session') || '{}')
		if (session.playerScores) {
			session.playerScores = [
				[1, 500],
				[2, 300],
				[3, 800]
			]
			localStorage.setItem('game_session', JSON.stringify(session))
		}
	})

	await page.goto('/game')

	await page.getByText('100').nth(1).click()

	await expect(page.getByText('АУКЦИОН!')).toBeVisible()
	await page.getByRole('button', { name: 'Начать торги' }).click()
	await expect(page.getByText('Торги за вопрос')).toBeVisible()
	await page.getByRole('button', { name: '100' }).click()
	await page.getByRole('button', { name: 'Пасую' }).click()

	await page.getByRole('button', { name: '200' }).click()

	await page.getByRole('button', { name: 'Пасую' }).click()

	await page.getByPlaceholder('Введите ответ...').fill('WrongAnswer')
	await page.locator('button', { hasText: 'Ответить' }).click()

	await expect(page.getByText('Неправильно').first()).toBeVisible()
})
