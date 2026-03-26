import { expect, test } from '@playwright/test'
import { clearGameState, injectStartedGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.addInitScript(() => {
		class MockSpeechRecognition {
			start() { }
			stop() { }
		}
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		; (window as any).SpeechRecognition = MockSpeechRecognition
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			; (window as any).webkitSpeechRecognition = MockSpeechRecognition
	})

	await page.goto('/')
	await clearGameState(page)
	await injectStartedGameState(page)
	await page.evaluate(() => {
		localStorage.setItem('gwizxs_onboarding_shown', 'true')
		localStorage.setItem('gwizxs_profile_onboarding', 'true')
	})
})

test('Настройки звука сохраняются', async ({ page }) => {
	await page.reload()

	await page.getByTestId('settings-btn').click()

	const soundSwitch = page.getByTestId('sound-switch')
	await expect(soundSwitch).toBeChecked()

	await soundSwitch.click({ force: true })
	await expect(soundSwitch).not.toBeChecked()

	await page.mouse.click(0, 0)
	await expect(page.getByRole('dialog')).not.toBeVisible()

	await page.reload()
	await page.getByTestId('settings-btn').click()

	await expect(page.getByTestId('sound-switch')).not.toBeChecked()
})

test('Кнопка голосового ввода включает и выключает микрофон', async ({ page }) => {
	await page.goto('/game')

	await page.getByText('100').nth(1).click()

	await expect(page.getByText('Q1')).toBeVisible()

	await page.keyboard.press('v')

	const voiceBtn = page.getByTestId('voice-btn')
	await expect(voiceBtn).toBeVisible()

	await expect(voiceBtn).toHaveAttribute('data-variant', 'subtle')
	await voiceBtn.click()

	await page.waitForTimeout(200)

	await expect(page.getByTestId('answer-input')).toBeVisible()
})
