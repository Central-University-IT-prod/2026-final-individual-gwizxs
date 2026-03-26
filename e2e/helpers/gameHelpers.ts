import { Page } from '@playwright/test'

export async function clearGameState(page: Page) {
	await page.evaluate(() => {
		['game_players', 'game_session', 'game_board', 'game_settings', 'game_match_history', 'i18nextLng'].forEach(
			(key) => localStorage.removeItem(key),
		)
	})
}

export async function injectStartedGameState(page: Page) {
	await page.evaluate(() => {
		const session = {
			currentPlayerTurn: 1,
			playerScores: [
				[1, 0],
				[2, 0],
				[3, 0],
			],
			round: 1,
			gameStarted: true,
			eligibleFinalPlayers: [],
			finalBets: [],
			finalAnswers: [],
			finalPhase: 'bets',
			currentFinalPlayerIndex: 0,
		}
		localStorage.setItem('game_session', JSON.stringify(session))
		localStorage.setItem('gwizxs_onboarding_shown', 'true')

		const themes = [
			{ name: 'Стартапы', questions: Array.from({ length: 5 }, (_, i) => ({ id: `1-${i + 1}`, theme: 'Стартапы', price: (i + 1) * 100, text: `Q${i + 1}`, answer: `A${i + 1}`, type: 'normal' })) },
			{ name: 'Программирование', questions: Array.from({ length: 5 }, (_, i) => ({ id: `2-${i + 1}`, theme: 'Программирование', price: (i + 1) * 100, text: `Q${i + 1}`, answer: `A${i + 1}`, type: 'normal' })) },
			{ name: 'История', questions: Array.from({ length: 5 }, (_, i) => ({ id: `3-${i + 1}`, theme: 'История', price: (i + 1) * 100, text: `Q${i + 1}`, answer: `A${i + 1}`, type: 'normal' })) },
			{ name: 'География', questions: Array.from({ length: 5 }, (_, i) => ({ id: `4-${i + 1}`, theme: 'География', price: (i + 1) * 100, text: `Q${i + 1}`, answer: `A${i + 1}`, type: 'normal' })) },
			{ name: 'Наука', questions: Array.from({ length: 5 }, (_, i) => ({ id: `5-${i + 1}`, theme: 'Наука', price: (i + 1) * 100, text: `Q${i + 1}`, answer: `A${i + 1}`, type: 'normal' })) },
			{ name: 'Спорт', questions: Array.from({ length: 5 }, (_, i) => ({ id: `6-${i + 1}`, theme: 'Спорт', price: (i + 1) * 100, text: `Q${i + 1}`, answer: `A${i + 1}`, type: 'normal' })) },
		]
		const board = { version: 'v2', themes, currentRound: 1, answeredCells: [] }
		localStorage.setItem('game_board', JSON.stringify(board))
	})
}

export async function injectRound1CompletedState(page: Page) {
	await page.evaluate(() => {
		const session = {
			currentPlayerTurn: 1,
			playerScores: [
				[1, 300],
				[2, 200],
				[3, 100],
			],
			round: 1,
			gameStarted: true,
			eligibleFinalPlayers: [],
			finalBets: [],
			finalAnswers: [],
			finalPhase: 'bets',
			currentFinalPlayerIndex: 0,
		}
		localStorage.setItem('game_session', JSON.stringify(session))

		const answeredCells: string[] = []
		for (let t = 0; t < 6; t++) {
			for (let p = 0; p < 5; p++) {
				answeredCells.push(`${t}-${p}`)
			}
		}

		const themes = [
			{ name: 'Стартапы', questions: Array.from({ length: 5 }, (_, i) => ({ id: `1-${i + 1}`, theme: 'Стартапы', price: (i + 1) * 100, text: `Q`, answer: `A`, type: 'normal' })) },
			{ name: 'Программирование', questions: Array.from({ length: 5 }, (_, i) => ({ id: `2-${i + 1}`, theme: 'Программирование', price: (i + 1) * 100, text: `Q`, answer: `A`, type: 'normal' })) },
			{ name: 'История', questions: Array.from({ length: 5 }, (_, i) => ({ id: `3-${i + 1}`, theme: 'История', price: (i + 1) * 100, text: `Q`, answer: `A`, type: 'normal' })) },
			{ name: 'География', questions: Array.from({ length: 5 }, (_, i) => ({ id: `4-${i + 1}`, theme: 'География', price: (i + 1) * 100, text: `Q`, answer: `A`, type: 'normal' })) },
			{ name: 'Наука', questions: Array.from({ length: 5 }, (_, i) => ({ id: `5-${i + 1}`, theme: 'Наука', price: (i + 1) * 100, text: `Q`, answer: `A`, type: 'normal' })) },
			{ name: 'Спорт', questions: Array.from({ length: 5 }, (_, i) => ({ id: `6-${i + 1}`, theme: 'Спорт', price: (i + 1) * 100, text: `Q`, answer: `A`, type: 'normal' })) },
		]
		const board = { version: 'v2', themes, currentRound: 1, answeredCells }
		localStorage.setItem('game_board', JSON.stringify(board))
	})
}

export async function injectFinalRoundState(page: Page) {
	await page.evaluate(() => {
		const session = {
			currentPlayerTurn: 1,
			playerScores: [
				[1, 500],
				[2, 300],
				[3, -100],
			],
			round: 'final',
			gameStarted: true,
			eligibleFinalPlayers: [1, 2],
			finalBets: [],
			finalAnswers: [],
			finalPhase: 'bets',
			currentFinalPlayerIndex: 0,
		}
		localStorage.setItem('game_session', JSON.stringify(session))
	})
}

export async function injectFinalRoundTieState(page: Page) {
	await page.evaluate(() => {
		const session = {
			currentPlayerTurn: 1,
			playerScores: [
				[1, 500],
				[2, 500],
				[3, -100],
			],
			answerTimes: [
				[1, [2000, 3000]],
				[2, [1000, 1500]]
			],
			round: 'final',
			gameStarted: true,
			eligibleFinalPlayers: [1, 2],
			finalBets: [],
			finalAnswers: [],
			finalPhase: 'bets',
			currentFinalPlayerIndex: 0,
		}
		localStorage.setItem('game_session', JSON.stringify(session))
	})
}
