import { expect, test } from '@playwright/test'
import { clearGameState } from './helpers/gameHelpers'

test.beforeEach(async ({ page }) => {
	await page.goto('/')
	await clearGameState(page)
	await page.reload()
})

test('нажатие НАЧАТЬ ИГРУ перенаправляет на /game', async ({ page }) => {
	await page.getByRole('button', { name: 'НАЧАТЬ ИГРУ' }).click()

	await expect(page).toHaveURL('/game')
})

test('страница /game отображает игровое поле после старта', async ({ page }) => {
	await page.getByRole('button', { name: 'НАЧАТЬ ИГРУ' }).click()
	await page.waitForURL('/game')

	await expect(page.getByText('Стартапы')).toBeVisible()
})

test('страница /game показывает заголовки цен', async ({ page }) => {
	await page.getByRole('button', { name: 'НАЧАТЬ ИГРУ' }).click()
	await page.waitForURL('/game')

	await expect(page.getByText('100').first()).toBeVisible()
	await expect(page.getByText('500').first()).toBeVisible()
})
