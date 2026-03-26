import { expect, test } from '@playwright/test'
import { clearGameState, injectFinalRoundTieState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectFinalRoundTieState(page)
	await page.goto('/final')
})

test('полный цикл финального раунда с ничьей - победитель должен быть определен по среднему времени ответа', async ({ page }) => {

	await expect(page.getByText('Скрытая ставка игрока Вадим')).toBeVisible()
	await page.getByPlaceholder('Введите ставку').fill('10')
	await page.getByRole('button', { name: 'Подтвердить ставку' }).click()

	await expect(page.getByText('Скрытая ставка игрока Захар')).toBeVisible()
	await page.getByPlaceholder('Введите ставку').fill('10')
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
	await page.getByRole('button', { name: 'Верно', exact: true }).click()
	await expect(page.getByText('Ответ игрока Захар')).toBeVisible()
	await page.getByRole('button', { name: 'Верно', exact: true }).click()

	await expect(page.getByText('ИГРА ЗАВЕРШЕНА')).toBeVisible()
	await expect(page.getByText('Победитель')).toBeVisible()

	await expect(page.getByRole('heading', { name: 'Захар' }).first()).toBeVisible()
})
