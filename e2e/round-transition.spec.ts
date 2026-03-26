import { expect, test } from '@playwright/test'
import { clearGameState, injectRound1CompletedState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await injectRound1CompletedState(page)
	await page.goto('/game')
})

test('когда все вопросы отвечены в раунде 1 — показывается экран завершения раунда', async ({ page }) => {
	await expect(page.getByText('Раунд 1 завершён!')).toBeVisible()
})

test('экран завершения раунда 1 показывает очки игроков', async ({ page }) => {

	await expect(page.getByText('Вадим').first()).toBeVisible()
	await expect(page.getByText('300').first()).toBeVisible()
})

test('нажатие Начать раунд 2 переключает на второй раунд', async ({ page }) => {
	await page.getByRole('button', { name: 'Начать раунд 2' }).click()

	await expect(page.getByText('200').first()).toBeVisible()
	await expect(page.getByText('Раунд 1 завершён!')).not.toBeVisible()
})
