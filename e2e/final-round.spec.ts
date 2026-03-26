import { expect, test } from '@playwright/test'
import { clearGameState, injectFinalRoundState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectFinalRoundState(page)
	await page.goto('/final')
})

test('страница финала отображает этап ставок для первого игрока', async ({ page }) => {
	await expect(page.getByText('ФИНАЛЬНЫЙ РАУНД')).toBeVisible()
	await expect(page.getByText('Скрытая ставка игрока Вадим')).toBeVisible()
})

test('полный цикл финального раунда работает корректно', async ({ page }) => {

	await expect(page.getByText('Скрытая ставка игрока Вадим')).toBeVisible()
	await page.getByPlaceholder('Введите ставку').fill('300')
	await page.getByRole('button', { name: 'Подтвердить ставку' }).click()

	await expect(page.getByText('Скрытая ставка игрока Захар')).toBeVisible()
	await page.getByPlaceholder('Введите ставку').fill('200')
	await page.getByRole('button', { name: 'Подтвердить ставку' }).click()


	await expect(page.getByText('Ответ игрока: Вадим')).toBeVisible()
	await page.getByRole('button', { name: 'Я ГОТОВ!' }).click()
	await page.getByPlaceholder('Ваш ответ...').fill('Ответ Вадима')
	await page.getByRole('button', { name: 'Подтвердить ответ' }).click()

	await expect(page.getByText('Ответ игрока: Захар')).toBeVisible()
	await page.getByRole('button', { name: 'Я ГОТОВ!' }).click()
	await page.getByPlaceholder('Ваш ответ...').fill('Ответ Захара')
	await page.getByRole('button', { name: 'Подтвердить ответ' }).click()

	await expect(page.getByText('ВРЕМЯ УЗНАТЬ ПРАВДУ')).toBeVisible()
	await page.getByRole('button', { name: 'Проверить ответы игроков' }).click()

	await expect(page.getByText('Ответ игрока Вадим')).toBeVisible()
	await expect(page.getByText('300', { exact: true })).toBeVisible()
	await expect(page.getByText('Ответ Вадима')).toBeVisible()
	await page.getByRole('button', { name: 'Верно', exact: true }).click()
	await expect(page.getByText('Ответ игрока Захар')).toBeVisible()
	await expect(page.getByText('200', { exact: true })).toBeVisible()
	await expect(page.getByText('Ответ Захара')).toBeVisible()
	await page.getByRole('button', { name: 'Неверно' }).click()

	await expect(page.getByText('ИГРА ЗАВЕРШЕНА')).toBeVisible()
	await expect(page.getByText('Победитель')).toBeVisible()
	await expect(page.getByRole('heading', { name: 'Вадим' })).toBeVisible()
	await expect(page.getByText('800').first()).toBeVisible()
	await expect(page.getByText('100').first()).toBeVisible()

	await page.getByRole('button', { name: 'Завершить и выйти в меню' }).click()
	await expect(page).toHaveURL('/')
})
