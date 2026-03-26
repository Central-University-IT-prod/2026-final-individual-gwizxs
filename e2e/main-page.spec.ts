import { expect, test } from '@playwright/test'
import { clearGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await page.reload()
})

test('главная страница отображает заголовок МОЯ ИГРА', async ({ page }) => {
	await expect(page.getByText('МОЯ ИГРА')).toBeVisible()
})

test('главная страница показывает кнопку НАЧАТЬ ИГРУ', async ({ page }) => {
	await expect(page.getByRole('button', { name: 'НАЧАТЬ ИГРУ' })).toBeVisible()
})

test('главная страница отображает три строки игроков', async ({ page }) => {
	const playerInputs = page.getByPlaceholder('Имя игрока')
	await expect(playerInputs).toHaveCount(3)
})

test('главная страница отображает имена игроков по умолчанию', async ({ page }) => {
	const inputs = page.getByPlaceholder('Имя игрока')
	await expect(inputs.nth(0)).toHaveValue('Вадим')
	await expect(inputs.nth(1)).toHaveValue('Захар')
	await expect(inputs.nth(2)).toHaveValue('Я')
})
