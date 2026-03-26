import type { Resource, ResourceKey } from 'i18next'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

/**
 * Инициализация i18n с локалями, встроенными в бандл.
 *
 * `import.meta.glob` с `eager: true` — Vite на этапе сборки находит все JSON-файлы
 * в /public_src/locales и подключает их как обычные ES-импорты (без HTTP-запросов).
 *
 * Из каждого пути вида `/locales/{lng}/{ns}.json` извлекается язык и namespace,
 * после чего они кладутся в объект `resources` для i18next.
 */

const modules = import.meta.glob('/public_src/locales/**/*.json', { eager: true })

const resources: Resource = {}

for (const path in modules) {
	const [, lng, ns] = path.match(/\/locales\/(\w+)\/(.+)\.json$/) ?? []
	if (!lng || !ns) continue
	if (!resources[lng]) resources[lng] = {}
	resources[lng][ns] = (modules[path] as { default: ResourceKey }).default
}

let savedLanguage = 'ru'
try {
	localStorage.removeItem('i18nextLng')

	const savedSettings = localStorage.getItem('game_settings')
	if (savedSettings) {
		const parsed = JSON.parse(savedSettings)
		if (parsed.language) {
			savedLanguage = parsed.language
		}
	}
} catch (e) {
	console.error('Failed to parse game_settings for i18n', e)
}

i18n
	.use(initReactI18next)
	.init({
		fallbackLng: 'ru',
		lng: savedLanguage,
		debug: false,
		interpolation: { escapeValue: false },
		resources,
	})


export default i18n