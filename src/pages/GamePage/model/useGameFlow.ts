import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { useEffect } from 'react'
import { MOCK_THEMES_R1 } from 'shared/mocks/ThemesFirstR'
import { MOCK_THEMES_R2 } from 'shared/mocks/ThemesSecondR'

/**
 * Хук управления игровым процессом.
 *
 * - Инициализирует игровую сессию и доску при монтировании
 * - Регистрирует callback таймаута вопроса
 * - Предоставляет все игровые действия для GamePage
 *
 * @returns selectQuestion — выбор вопроса с доски
 * @returns confirmCatInBag — подтверждение результата «Кота в мешке»
 * @returns confirmAuction — подтверждение результата аукциона
 * @returns submitAnswer — отправка ответа обычного вопроса
 * @returns closeQuestion — закрытие текущего вопроса и пометка ячейки
 * @returns switchToRound2 — переход ко второму раунду
 */
export const useGameFlow = () => {
	const { gameStore, gameBoardStore, gameSessionStore, gameQuestionStore } = useStore()

	useEffect(() => {
		if (!gameSessionStore.gameStarted || !gameBoardStore.themes.length) {
			const playerIds = gameStore.players.map((p) => p.id)
			gameSessionStore.startGame(playerIds)
			gameBoardStore.initializeBoard(MOCK_THEMES_R1, 1)
		}
	}, []) // eslint-disable-line react-hooks/exhaustive-deps

	useEffect(() => {
		gameQuestionStore.onTimeout = closeQuestion
		return () => {
			gameQuestionStore.onTimeout = null
		}
	})

	const closeQuestion = () => {
		const q = gameQuestionStore.currentQuestion
		if (!q) return

		const themeIndex = gameBoardStore.themes.findIndex((t) => t.name === q.theme)
		const theme = gameBoardStore.themes[themeIndex]
		const priceIndex = theme ? theme.questions.findIndex((qu) => qu.id === q.id) : -1

		if (themeIndex >= 0 && priceIndex >= 0) {
			gameBoardStore.markCellAsAnswered(themeIndex, priceIndex)
		}

		gameQuestionStore.closeQuestion()
	}

	const selectQuestion = (themeIndex: number, priceIndex: number) => {
		const question = gameBoardStore.getQuestion(themeIndex, priceIndex)
		if (!question) return
		gameQuestionStore.openQuestion(question)
	}

	/**
	 * Начисляет монетки игроку за правильный ответ.
	 * @param playerId ID игрока
	 * @param nominalPrice Номинал вопроса (монетки = nominalPrice / 100)
	 */
	const awardCoins = (playerId: number, nominalPrice: number) => {
		const coinsToAdd = Math.floor(nominalPrice / 100)
		if (coinsToAdd <= 0) return
		const player = gameStore.players.find(p => p.id === playerId)
		if (player) {
			gameStore.updatePlayerCoins(playerId, (player.coins || 0) + coinsToAdd)
		}
	}

	/**
	 * Подтверждает результат вопроса «Кот в мешке».
	 * @param playerId Игрок, который отвечал
	 * @param bet Размер ставки (не номинал)
	 * @param isCorrect Правильность ответа
	 */
	const confirmCatInBag = (playerId: number, bet: number, isCorrect: boolean) => {
		const q = gameQuestionStore.currentQuestion

		const startMs = gameQuestionStore.questionStartTimeMs
		if (startMs > 0) {
			gameSessionStore.recordAnswerTime(playerId, Date.now() - startMs)
		}

		if (isCorrect) {
			gameSessionStore.addScore(playerId, bet)
			if (q) awardCoins(playerId, q.price)
		} else {
			gameSessionStore.subtractScore(playerId, bet)
		}
		gameSessionStore.setCurrentPlayer(playerId)
		closeQuestion()
	}

	/**
	 * Подтверждает результат вопроса-аукциона.
	 * Право хода остаётся у игрока, отвечавшего на аукцион.
	 *
	 * @param playerId Победитель аукциона
	 * @param bet Финальная ставка
	 * @param isCorrect Правильность ответа
	 */
	const confirmAuction = (playerId: number, bet: number, isCorrect: boolean) => {
		const q = gameQuestionStore.currentQuestion

		const startMs = gameQuestionStore.questionStartTimeMs
		if (startMs > 0) {
			gameSessionStore.recordAnswerTime(playerId, Date.now() - startMs)
		}

		if (isCorrect) {
			gameSessionStore.addScore(playerId, bet)
			if (q) awardCoins(playerId, q.price)
		} else {
			gameSessionStore.subtractScore(playerId, bet)
		}
		gameSessionStore.setCurrentPlayer(playerId)
		closeQuestion()
	}

	/**
	 * Обрабатывает ответ на обычный вопрос (через buzzer).
	 *
	 * - Правильный ответ: очки + монетки + смена хода + закрытие
	 * - Неправильный: снятие очков, освобождение buzzer'а, следующий игрок
	 * - Если все игроки ответили неправильно — вопрос автоматически закрывается
	 *
	 * @param isCorrect Правильность ответа
	 */
	const submitAnswer = (isCorrect: boolean) => {
		const q = gameQuestionStore.currentQuestion
		if (!q) return

		if (q.type === 'cat') {
			const playerId = gameQuestionStore.catTargetPlayer
			const bet = gameQuestionStore.catBetAmount
			if (!playerId || !bet) return

			const startMs = gameQuestionStore.questionStartTimeMs
			if (startMs > 0) {
				gameSessionStore.recordAnswerTime(playerId, Date.now() - startMs)
			}

			if (isCorrect) {
				gameSessionStore.addScore(playerId, bet)
			} else {
				gameSessionStore.subtractScore(playerId, bet)
			}
			gameSessionStore.setCurrentPlayer(playerId)
			closeQuestion()
			return
		}

		const playerId = gameQuestionStore.buzzerState?.playerId
		if (!playerId) return

		const buzzerTime = gameQuestionStore.buzzerState?.timestamp || Date.now()
		const startMs = gameQuestionStore.questionStartTimeMs
		if (startMs > 0) {
			const timeTaken = buzzerTime - startMs
			gameSessionStore.recordAnswerTime(playerId, timeTaken > 0 ? timeTaken : 0)
		}

		if (isCorrect) {
			gameSessionStore.addScore(playerId, q.price)
			awardCoins(playerId, q.price)
			gameSessionStore.setCurrentPlayer(playerId)
			closeQuestion()
		} else {
			gameSessionStore.subtractScore(playerId, q.price)
			gameQuestionStore.recordAttempt(playerId)
			gameQuestionStore.resetBuzzer()
			if (gameQuestionStore.playersAttempted.size >= gameStore.players.length) {
				closeQuestion()
			}
		}
	}

	const switchToRound2 = () => {
		gameSessionStore.switchToRound2()
		gameBoardStore.initializeBoard(MOCK_THEMES_R2, 2)
	}

	return {
		selectQuestion,
		confirmCatInBag,
		confirmAuction,
		submitAnswer,
		closeQuestion,
		switchToRound2,
	}
}
