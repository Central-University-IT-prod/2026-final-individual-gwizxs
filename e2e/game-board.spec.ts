import { expect, test } from '@playwright/test'
import { clearGameState, injectStartedGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectStartedGameState(page)
	await page.goto('/game')
})

test('игровое поле отображает все 6 тем', async ({ page }) => {
	const themeNames = ['Стартапы', 'Программирование', 'История', 'География', 'Наука', 'Спорт']
	for (const theme of themeNames) {
		await expect(page.getByText(theme)).toBeVisible()
	}
})

test('клик по ячейке вопроса открывает панель ActiveQuestion', async ({ page }) => {
	await page.getByText('100').nth(1).click()
	await expect(page.getByText('Q1')).toBeVisible()
})

test('закрытие вопроса скрывает панель ActiveQuestion', async ({ page }) => {
	await page.getByText('100').nth(1).click()
	await expect(page.getByText('Q1')).toBeVisible()

	await page.getByTestId('close-question-btn').click()

	await expect(page.getByText('Q1')).not.toBeVisible()
})

test('ячейка помечается как отвеченная после закрытия вопроса', async ({ page }) => {
	await page.getByText('100').nth(1).click()
	await expect(page.getByText('Q1')).toBeVisible()

	await page.getByTestId('close-question-btn').click()
	await expect(page.getByText('Q1')).not.toBeVisible()

	const count = await page.getByText('100', { exact: true }).count()
	expect(count).toBe(6)
})
