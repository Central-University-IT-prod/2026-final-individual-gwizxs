import { useRef, useState } from 'react'
import { Player } from 'shared/store/game/GameStore'

interface UseCatInBagProps {
	players: Player[]
	currentPlayerId: number
	nominal: number
	round: 1 | 2
	currentQuestion: { text: string; answer: string }
	getScore: (playerId: number) => number
	onConfirm: (playerId: number, bet: number, isCorrect: boolean) => void
	onClose: () => void
}

export type CatStep = 'reveal' | 'choose-player' | 'choose-bet' | 'question' | 'feedback'

/**
 * Хук управления шагами «Кота в мешке».
 *
 * - Состояния:
 *   - step: текущий шаг (reveal → choose-player → choose-bet → question → feedback)
 *   - selectedPlayerId: кому передан вопрос
 *   - selectedBet: выбранная ставка
 *   - isCorrect: результат ответа
 *
 * - Refs:
 *   - inputRef: автофокус ввода на шаге question
 *
 * @param players Все игроки партии
 * @param currentPlayerId ID игрока, открывшего ячейку
 * @param nominal Номинал вопроса (для монеток)
 * @param round Текущий раунд (определяет варианты ставок)
 * @param getScore Получить счёт игрока по ID
 * @param onConfirm Callback с результатом
 * @param onClose Callback закрытия модалки
 */
export const useCatInBag = ({
	players,
	currentPlayerId,
	nominal,
	round,
	currentQuestion,
	getScore,
	onConfirm,
	onClose,
}: UseCatInBagProps) => {
	const [step, setStep] = useState<CatStep>('reveal')
	const [selectedPlayerId, setSelectedPlayerId] = useState<number | null>(null)
	const [selectedBet, setSelectedBet] = useState<number | null>(null)
	const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
	const inputRef = useRef<HTMLInputElement>(null)

	const betOptions = round === 1 ? [100, 500] : [200, 1000]
	const otherPlayers = players.filter((p) => p.id !== currentPlayerId)
	const selectedPlayer = players.find(p => p.id === selectedPlayerId)

	const currentScore = selectedPlayerId ? getScore(selectedPlayerId) : 0
	const coinsEarned = isCorrect ? Math.floor(nominal / 100) : 0
	const newScore = isCorrect
		? currentScore + (selectedBet || 0)
		: currentScore - (selectedBet || 0)

	const handleSelectPlayer = (playerId: number) => {
		setSelectedPlayerId(playerId)
		setStep('choose-bet')
	}

	const handleSelectBet = (bet: number) => {
		setSelectedBet(bet)
		setStep('question')
		setTimeout(() => inputRef.current?.focus(), 100)
	}

	const handleAnswer = (correct: boolean) => {
		setIsCorrect(correct)
		setStep('feedback')
	}

	const handleFeedbackEnd = () => {
		if (selectedPlayerId && selectedBet !== null && isCorrect !== null) {
			onConfirm(selectedPlayerId, selectedBet, isCorrect)
		}
		onClose()
	}

	return {
		step,
		setStep,
		otherPlayers,
		selectedPlayer,
		selectedBet,
		betOptions,
		isCorrect,
		coinsEarned,
		newScore,
		inputRef,
		currentQuestion,
		handleSelectPlayer,
		handleSelectBet,
		handleAnswer,
		handleFeedbackEnd,
	}
}
