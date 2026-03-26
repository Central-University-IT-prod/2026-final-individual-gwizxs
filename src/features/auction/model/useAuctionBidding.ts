import { useMemo, useRef, useState } from 'react'
import { Player } from 'shared/store/game/GameStore'

interface UseAuctionBiddingProps {
	players: Player[]
	currentPlayerId: number
	nominal: number
	currentQuestion: { text: string; answer: string }
	getScore: (playerId: number) => number
	onConfirm: (playerId: number, bet: number, isCorrect: boolean) => void
}

export type AuctionStep = 'reveal' | 'bidding' | 'question' | 'feedback'

/**
 * Хук логики торгов на вопросе-аукционе.
 *
 * - Состояния:
 *   - step: текущий шаг аукциона (reveal → bidding → question → feedback)
 *   - activeBidders: список игроков, ещё не спасовавших
 *   - turnIndex: чья сейчас очередь в списке activeBidders
 *   - currentBid: текущая наибольшая ставка
 *   - currentWinnerId: ID игрока, сделавшего наибольшую ставку
 *   - isVaBankActive: флаг «ва-банк» (блокирует ползунок, только ва-банк или пас)
 *   - selectedBet: значение ползунка текущего игрока
 *   - isCorrect: результат финального ответа победителя
 *
 * - Refs:
 *   - inputRef: автофокус поля ввода при переходе к шагу question
 *
 * Хук реализует:
 * - Очерёдность торгов (начиная с выбравшего вопрос)
 * - Правило ва-банка: перебить ва-банк можно только таким же ва-банком
 * - Пас: выбывание из торгов и автозавершение при одном оставшемся игроке
 *
 * @param players Список всех игроков
 * @param currentPlayerId ID игрока, открывшего вопрос
 * @param nominal Номинал вопроса (минимальная ставка)
 * @param getScore Получить текущий счёт игрока по ID
 * @param onConfirm Callback по completion аукциона
 */
export const useAuctionBidding = ({
	players,
	currentPlayerId,
	nominal,
	currentQuestion,
	getScore,
	onConfirm,
}: UseAuctionBiddingProps) => {
	const initialBidders = useMemo(() => {
		const idx = players.findIndex(p => p.id === currentPlayerId)
		if (idx === -1) return players.map(p => p.id)
		return [...players.slice(idx).map(p => p.id), ...players.slice(0, idx).map(p => p.id)]
	}, [players, currentPlayerId])

	const [step, setStep] = useState<AuctionStep>('reveal')
	const [activeBidders, setActiveBidders] = useState<number[]>(initialBidders)
	const [turnIndex, setTurnIndex] = useState(0)
	const [currentBid, setCurrentBid] = useState(0)
	const [currentWinnerId, setCurrentWinnerId] = useState<number | null>(null)
	const [isVaBankActive, setIsVaBankActive] = useState(false)
	const [selectedBet, setSelectedBet] = useState(nominal)
	const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
	const inputRef = useRef<HTMLInputElement>(null)

	const activePlayerId = activeBidders[turnIndex]
	const activePlayer = players.find(p => p.id === activePlayerId)
	const winnerPlayer = players.find(p => p.id === currentWinnerId)

	const activePlayerScore = activePlayer ? getScore(activePlayer.id) : 0
	const maxAbleToBid = activePlayerScore
	const minNextBid = currentBid === 0 ? nominal : currentBid + 100
	const canMakeCustomBid = !isVaBankActive && maxAbleToBid >= minNextBid
	const canGoVaBank = !isVaBankActive && maxAbleToBid > currentBid && maxAbleToBid >= minNextBid

	const currentScore = currentWinnerId ? getScore(currentWinnerId) : 0
	const coinsEarned = isCorrect ? Math.floor(nominal / 100) : 0
	const newScore = isCorrect ? currentScore + currentBid : currentScore - currentBid

	const finishBidding = (winnerId: number, bet: number) => {
		setCurrentWinnerId(winnerId)
		setCurrentBid(bet)
		setStep('question')
		setTimeout(() => inputRef.current?.focus(), 100)
	}

	const handlePass = () => {
		const nextBidders = activeBidders.filter(id => id !== activePlayerId)
		if (nextBidders.length === 1 && currentWinnerId !== null) {
			finishBidding(currentWinnerId, currentBid)
		} else if (nextBidders.length === 0) {
			finishBidding(currentWinnerId ?? currentPlayerId, currentBid || nominal)
		} else {
			setActiveBidders(nextBidders)
			setTurnIndex(turnIndex % nextBidders.length)
			setSelectedBet(minNextBid)
		}
	}

	const handleBid = (amount: number, isVaBank: boolean) => {
		setCurrentBid(amount)
		setCurrentWinnerId(activePlayerId)
		if (isVaBank) setIsVaBankActive(true)

		if (activeBidders.length === 1) {
			finishBidding(activePlayerId, amount)
			return
		}
		setTurnIndex((turnIndex + 1) % activeBidders.length)
		setSelectedBet(amount + 100)
	}

	const handleAnswer = (correct: boolean) => {
		setIsCorrect(correct)
		setStep('feedback')
	}

	const handleFeedbackEnd = () => {
		if (currentWinnerId) {
			onConfirm(currentWinnerId, currentBid, isCorrect ?? false)
		}
	}

	const startBidding = () => setStep('bidding')

	return {
		step,
		activePlayer,
		winnerPlayer,
		currentBid,
		selectedBet,
		setSelectedBet,
		isCorrect,
		isVaBankActive,
		maxAbleToBid,
		minNextBid,
		canMakeCustomBid,
		canGoVaBank,
		newScore,
		coinsEarned,
		inputRef,
		currentQuestion,
		startBidding,
		handlePass,
		handleBid,
		handleAnswer,
		handleFeedbackEnd,
	}
}
