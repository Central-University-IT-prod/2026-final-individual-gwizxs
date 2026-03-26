import { expect, test } from '@playwright/test'
import { clearGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)

	await page.evaluate(() => {
		const players = [
			{ id: 1, name: 'Вадим', coins: 0, inventory: ['color_red', 'frame_square', 'frame_hexagon'], avatar: null, color: 'cyan', frame: 'circle', glow: null, isReady: true },
			{ id: 2, name: 'Захар', coins: 0, inventory: [], avatar: null, color: 'magenta', frame: 'circle', glow: null, isReady: true },
			{ id: 3, name: 'Я', coins: 0, inventory: [], avatar: null, color: 'gold', frame: 'circle', glow: null, isReady: true }
		]
		localStorage.setItem('game_players', JSON.stringify(players))
	})

	await page.evaluate(() => localStorage.removeItem('avatar_hint_shown'))
	await page.reload()
})

test('отображение подсказки-онбординга (hint) при первом визите', async ({ page }) => {
	await expect(page.getByText('Нажмите, чтобы изменить профиль').first()).toBeVisible()

	await page.getByTestId('avatar-trigger').first().click()

	await page.reload()
	await expect(page.getByText('Нажмите, чтобы изменить профиль').first()).not.toBeVisible()
})

test('сохранение выбранного эмодзи', async ({ page }) => {
	await page.getByTestId('avatar-trigger').first().click()
	await page.getByTestId('emoji-btn-🐱').click()

	await expect(page.getByTestId('emoji-btn-🐱')).not.toBeVisible()

	await page.reload()

	const avatarTrigger = page.getByTestId('avatar-trigger').first()
	await expect(avatarTrigger).toContainText('🐱')
})

test('сохранение выбранного цвета и рамки', async ({ page }) => {
	await page.getByTestId('avatar-trigger').first().click()

	await page.getByRole('tab', { name: 'Стиль' }).click()

	await page.getByTestId('color-swatch-red').click()

	await page.getByText('Квадрат').click()

	await page.mouse.click(0, 0)
	await expect(page.getByRole('tab', { name: 'Стиль' })).not.toBeVisible()
	await page.reload()

	const avatarTrigger = page.getByTestId('avatar-trigger').first()
	const classList = await avatarTrigger.getAttribute('class')
	expect(classList).toContain('square')
})
