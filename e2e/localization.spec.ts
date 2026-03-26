import { expect, test } from '@playwright/test'
import { clearGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await page.reload()
	await page.evaluate(() => localStorage.setItem('gwizxs_onboarding_shown', 'true'))
	await page.reload()
})

test('смена языка на английский обновляет интерфейс', async ({ page }) => {
	await expect(page.getByText('МОЯ ИГРА')).toBeVisible()
	await expect(page.getByText('НАЧАТЬ ИГРУ')).toBeVisible()

	await page.getByTestId('settings-btn').click()

	const settingsModal = page.getByRole('dialog', { name: 'Настройки' })
	await expect(settingsModal).toBeVisible()

	const languageSelect = page.getByTestId('language-select')
	await languageSelect.click()

	await page.getByRole('option', { name: 'English' }).click()

	await page.mouse.click(0, 0)
	await expect(settingsModal).not.toBeVisible()
	await expect(page.getByText('MY GAME')).toBeVisible()
	await expect(page.getByText('START GAME')).toBeVisible()
})
