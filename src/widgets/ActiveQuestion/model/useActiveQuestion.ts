import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { useEffect, useRef, useState } from 'react'

interface FeedbackData {
	isCorrect: boolean
	playerId: number
}

interface UseActiveQuestionProps {
	onAnswerSubmit: (isCorrect: boolean) => void
}

/**
 * Хук управления логикой активного вопроса.
 *
 * - Состояния:
 *   - feedback: данные для модалки обратной связи (кто ответил, верно ли)
 *
 * - Refs:
 *   - inputRef: реф для автофокуса поля ввода при нажатии buzzer'а
 *
 * Хук реализует:
 * - Автофокус инпута после нажатия buzzer'а (50мс задержка для анимаций)
 * - Клавиатурный buzzer: игрок нажимает свою клавишу для нажатия buzzer'а
 * - Показ модалки фидбэка после любого ответа
 * - Блокировку buzzer'а во время отображения фидбэка
 *
 * @param onAnswerSubmit Callback для передачи результата в useGameFlow
 */
export const useActiveQuestion = ({ onAnswerSubmit }: UseActiveQuestionProps) => {
	const { gameStore, gameQuestionStore, gameSessionStore } = useStore()
	const { currentQuestion, buzzerState, timerSeconds, isTimerRunning } = gameQuestionStore
	const players = gameStore.players
	const inputRef = useRef<HTMLInputElement>(null)
	const [feedback, setFeedback] = useState<FeedbackData | null>(null)

	const buzzerPlayer = buzzerState ? players.find((p) => p.id === buzzerState.playerId) : null
	const feedbackPlayer = feedback ? players.find((p) => p.id === feedback.playerId) : null

	useEffect(() => {
		if (buzzerState) {
			setTimeout(() => inputRef.current?.focus(), 50)
		}
	}, [buzzerState])

	useEffect(() => {
		if (feedback) return
		const handleKeyDown = (e: KeyboardEvent) => {
			if (buzzerState) return
			const player = players.find((p) => p.key.toLowerCase() === e.key.toLowerCase())
			if (player && !gameQuestionStore.hasAttempted(player.id)) {
				gameQuestionStore.pressBuzzer(player.id)
			}
		}
		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [buzzerState, players, gameQuestionStore, feedback])

	const handleAnswer = (isCorrect: boolean) => {
		const playerId = buzzerState?.playerId
		if (!playerId) return
		setFeedback({ isCorrect, playerId })
	}

	const handleFeedbackContinue = () => {
		if (!feedback) return
		const result = feedback.isCorrect
		setFeedback(null)
		onAnswerSubmit(result)
	}

	return {
		currentQuestion,
		buzzerState,
		buzzerPlayer,
		timerSeconds,
		isTimerRunning,
		players,
		inputRef,
		feedback,
		feedbackPlayer,
		gameQuestionStore,
		gameSessionStore,
		handleAnswer,
		handleFeedbackContinue,
	}
}
