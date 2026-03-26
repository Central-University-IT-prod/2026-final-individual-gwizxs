import { expect, test } from '@playwright/test'
import { clearGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
})

test('открытие магазина с главной страницы', async ({ page }) => {
	await page.reload()
	await page.getByTestId('shop-button').click()
	await expect(page.getByRole('dialog', { name: 'Магазин' })).toBeVisible()
})

test('игрок без монет не может купить предмет', async ({ page }) => {
	await page.reload()
	await page.getByTestId('shop-button').click()

	await page.getByTestId('player-option-1').click()

	const buyButton = page.getByTestId('buy-button-frame_square')
	await expect(buyButton).toBeDisabled()
})

test('успешная покупка предмета при наличии монет', async ({ page }) => {
	await page.evaluate(() => {
		const players = [
			{ id: 1, name: 'Богач', coins: 60, inventory: [], avatar: null, color: null, frame: null, glow: null, isReady: true },
			{ id: 2, name: 'Бедняк', coins: 0, inventory: [], avatar: null, color: null, frame: null, glow: null, isReady: true },
			{ id: 3, name: 'Скуф', coins: 0, inventory: [], avatar: null, color: null, frame: null, glow: null, isReady: true }
		]
		localStorage.setItem('game_players', JSON.stringify(players))
	})
	await page.reload()

	await page.getByTestId('shop-button').click()

	await page.getByTestId('player-option-1').click()

	await expect(page.getByTestId('player-coins-1').filter({ hasText: '60' })).toBeVisible()

	const buyButton = page.getByTestId('buy-button-frame_square')
	await expect(buyButton).toBeEnabled()

	await buyButton.click()

	await expect(page.getByTestId('player-coins-1').filter({ hasText: '10' })).toBeVisible()

	await expect(buyButton).toBeDisabled()
	await expect(buyButton).toHaveText('Куплено')
})
