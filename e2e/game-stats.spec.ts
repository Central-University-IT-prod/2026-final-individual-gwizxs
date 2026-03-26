import { expect, test } from '@playwright/test'
import { clearGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await page.reload()
})

test('открытие статистики игр с главной страницы', async ({ page }) => {
	await page.evaluate(() => {
		const history = [
			{ winnerId: 1, timestamp: 1700000000000 },
			{ winnerId: 1, timestamp: 1700000000001 },
			{ winnerId: 2, timestamp: 1700000000002 },
		]
		localStorage.setItem('game_match_history', JSON.stringify(history))

		const players = [
			{ id: 1, name: 'Вадим', wins: 2, color: 'cyan', avatar: '🐱', inventory: [] },
			{ id: 2, name: 'Захар', wins: 1, color: 'magenta', avatar: '😎', inventory: [] },
			{ id: 3, name: 'Я', wins: 0, color: 'gold', avatar: '👽', inventory: [] },
		]
		localStorage.setItem('game_players', JSON.stringify(players))
	})
	await page.reload()

	await page.getByTestId('game-stats-btn').click()

	const statsModal = page.getByRole('dialog', { name: 'Статистика' })
	await expect(statsModal).toBeVisible()

	await expect(page.getByText('Сыграно матчей: 3')).toBeVisible()

	await expect(statsModal.getByText('2').first()).toBeVisible()
	await expect(statsModal.getByText('Вадим').first()).toBeVisible()

	await expect(statsModal.getByText('1').first()).toBeVisible()
	await expect(statsModal.getByText('Захар').first()).toBeVisible()
	await expect(statsModal.getByText('Я').first()).toBeVisible()
})
