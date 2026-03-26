import { expect, test } from '@playwright/test'

test('несуществующий маршрут показывает страницу 404', async ({ page }) => {
	await page.goto('/this-page-does-not-exist')
	await expect(page.getByText('Страница не найдена')).toBeVisible()
})

test('кнопка "На главную" на странице 404 перенаправляет на /', async ({ page }) => {
	await page.goto('/this-page-does-not-exist')
	await page.getByRole('button', { name: 'На главную' }).click()
	await expect(page).toHaveURL('/')
})
