import { expect, test } from '@playwright/test'
import { clearGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await page.reload()
})

test('редактирование имени первого игрока обновляет значение', async ({ page }) => {
	const firstInput = page.getByPlaceholder('Имя игрока').first()

	await firstInput.fill('Тестер')
	await expect(firstInput).toHaveValue('Тестер')
})

test('слишком длинное имя игрока показывает ошибку валидации', async ({ page }) => {
	const firstInput = page.getByPlaceholder('Имя игрока').first()

	await firstInput.fill('ОченьДлинноеИмяКоторое')
	await expect(page.getByText('Имя должно быть от 1 до 15 символов').first()).toBeVisible()
})

test('пустое имя игрока показывает ошибку валидации', async ({ page }) => {
	const firstInput = page.getByPlaceholder('Имя игрока').first()

	await firstInput.fill('')
	await expect(page.getByText('Имя должно быть от 1 до 15 символов').first()).toBeVisible()
})

test('попытка запустить игру с пустым именем показывает уведомление', async ({ page }) => {
	const firstInput = page.getByPlaceholder('Имя игрока').first()
	await firstInput.fill('')

	await page.getByRole('button', { name: 'НАЧАТЬ ИГРУ' }).click()

	await expect(page.getByText('Старт невозможен')).toBeVisible()
	await expect(page).toHaveURL('/')
})
