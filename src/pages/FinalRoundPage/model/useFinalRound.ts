import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { useNavigate } from 'react-router-dom'
import { RoutePath } from 'shared/config/routeConfig/routeConfig'
import { MOCK_FINAL_QUESTION } from 'shared/mocks/FinalQuestion'
import type { MatchPlayerStats } from 'shared/store/global-stats/types'

export const useFinalRound = () => {
	const { gameSessionStore, gameStore, globalStatsStore } = useStore()
	const navigate = useNavigate()

	const eligiblePlayersIds = gameSessionStore.eligibleFinalPlayers
	const eligiblePlayers = eligiblePlayersIds.map(id => gameStore.players.find(p => p.id === id)!)

	const currentPlayerId = eligiblePlayersIds[gameSessionStore.currentFinalPlayerIndex]
	const currentPlayer = currentPlayerId
		? gameStore.players.find(p => p.id === currentPlayerId)
		: null

	const finalPhase = gameSessionStore.finalPhase
	const finalBets = gameSessionStore.finalBets
	const finalAnswers = gameSessionStore.finalAnswers
	const finalReadyPlayers = gameSessionStore.finalReadyPlayers

	const question = MOCK_FINAL_QUESTION

	const getSortedPlayersInfo = () =>
		gameSessionStore.sortedPlayers
			.map(p => ({
				player: gameStore.players.find(gp => gp.id === p.playerId)!,
				score: p.score,
			}))
			.filter(p => p.player)

	const handlePlayerReady = (playerId: number) => {
		gameSessionStore.setFinalReady(playerId)
	}

	const handleBetConfirm = (bet: number) => {
		if (currentPlayer) {
			gameSessionStore.setFinalBet(currentPlayer.id, bet)
			gameSessionStore.nextFinalPlayer()
		}
	}

	const handleAnswerConfirm = (answer: string) => {
		if (currentPlayer) {
			gameSessionStore.setFinalAnswer(currentPlayer.id, answer)
			gameSessionStore.nextFinalPlayer()
		}
	}

	const handlePlayerEvaluated = (playerId: number, isCorrect: boolean) => {
		const bet = gameSessionStore.finalBets.get(playerId) || 0
		if (isCorrect) {
			gameSessionStore.addScore(playerId, bet)
			const coinsToAdd = Math.floor(bet / 100)
			if (coinsToAdd > 0) {
				const player = gameStore.players.find(p => p.id === playerId)
				if (player) {
					gameStore.updatePlayerCoins(playerId, (player.coins || 0) + coinsToAdd)
				}
			}
		} else {
			gameSessionStore.subtractScore(playerId, bet)
		}
	}

	const handleFinishReveal = () => {
		gameSessionStore.setFinalResultsPhase()
	}

	const handleFinishGame = () => {
		const sorted = gameSessionStore.sortedPlayers
		const winnerId = sorted[0]?.playerId ?? null
		if (winnerId !== null) {
			gameStore.recordMatch(winnerId)
		}

		const playersStats: MatchPlayerStats[] = gameStore.players.map(p => {
			const times = gameSessionStore.answerTimes.get(p.id) || []
			const avgTime = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0

			return {
				playerId: p.id,
				name: p.name,
				avatar: p.avatar,
				color: p.color,
				totalPoints: gameSessionStore.playerScores.get(p.id) || 0,
				round1Points: gameSessionStore.round1Scores.get(p.id) || 0,
				round2Points: gameSessionStore.round2Scores.get(p.id) || 0,
				finalPoints: gameSessionStore.round3Scores.get(p.id) || 0,
				averageResponseTimeMs: avgTime
			}
		})

		globalStatsStore.addMatch({
			id: crypto.randomUUID(),
			timestamp: gameSessionStore.matchStartTimeMs || Date.now(),
			winnerId: winnerId || 0,
			players: playersStats,
			durationMs: Date.now() - (gameSessionStore.matchStartTimeMs || Date.now())
		})

		gameSessionStore.gameStarted = false
		navigate(RoutePath.main)
	}

	return {
		eligiblePlayers,
		currentPlayer,
		finalPhase,
		finalBets,
		finalAnswers,
		finalReadyPlayers,
		question,
		getPlayerScore: gameSessionStore.getPlayerScore,
		getSortedPlayersInfo,
		handlePlayerReady,
		handleBetConfirm,
		handleAnswerConfirm,
		handlePlayerEvaluated,
		handleFinishReveal,
		handleFinishGame,
	}
}
