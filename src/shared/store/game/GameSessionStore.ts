import { makeAutoObservable } from 'mobx'

export interface PlayerScore {
	playerId: number
	score: number
}

export class GameSessionStore {
	currentPlayerTurn: number = 1
	playerScores: Map<number, number> = new Map()
	round: 1 | 2 | 3 = 1
	gameStarted: boolean = false

	isDevMode: boolean = false

	devOptions = {
		scoreEditing: true,
		skipRound: true,
		questionBadges: true,
		answerHint: true,
		coinEditing: true,
	}

	eligibleFinalPlayers: number[] = []
	finalBets: Map<number, number> = new Map()
	finalAnswers: Map<number, string> = new Map()
	finalPhase: 'ready' | 'bets' | 'answers' | 'reveal' | 'results' = 'ready'
	currentFinalPlayerIndex: number = 0
	finalReadyPlayers: number[] = []

	matchStartTimeMs: number = 0
	round1Scores: Map<number, number> = new Map()
	round2Scores: Map<number, number> = new Map()
	round3Scores: Map<number, number> = new Map()
	answerTimes: Map<number, number[]> = new Map()

	constructor() {
		makeAutoObservable(this)
		this.loadFromStorage()
	}

	private saveToStorage = () => {
		try {
			const scoresArray: [number, number][] = []
			this.playerScores.forEach((value, key) => scoresArray.push([key, value]))
			const betsArray: [number, number][] = []
			this.finalBets.forEach((value, key) => betsArray.push([key, value]))
			const answersArray: [number, string][] = []
			this.finalAnswers.forEach((value, key) => answersArray.push([key, value]))

			const r1Array: [number, number][] = []
			this.round1Scores.forEach((value, key) => r1Array.push([key, value]))
			const r2Array: [number, number][] = []
			this.round2Scores.forEach((value, key) => r2Array.push([key, value]))
			const r3Array: [number, number][] = []
			this.round3Scores.forEach((value, key) => r3Array.push([key, value]))
			const atArray: [number, number[]][] = []
			this.answerTimes.forEach((value, key) => atArray.push([key, value]))

			const readyArray: number[] = Array.from(this.finalReadyPlayers)

			const data = {
				currentPlayerTurn: this.currentPlayerTurn,
				playerScores: scoresArray,
				round: this.round,
				gameStarted: this.gameStarted,
				eligibleFinalPlayers: this.eligibleFinalPlayers,
				finalBets: betsArray,
				finalAnswers: answersArray,
				finalPhase: this.finalPhase,
				currentFinalPlayerIndex: this.currentFinalPlayerIndex,
				finalReadyPlayers: readyArray,
				isDevMode: this.isDevMode,
				devOptions: { ...this.devOptions },
				matchStartTimeMs: this.matchStartTimeMs,
				round1Scores: r1Array,
				round2Scores: r2Array,
				round3Scores: r3Array,
				answerTimes: atArray,
			}
			localStorage.setItem('game_session', JSON.stringify(data))
		} catch (error) {
			console.error('Failed to save session to storage:', error)
		}
	}

	private loadFromStorage = () => {
		try {
			const saved = localStorage.getItem('game_session')
			if (saved) {
				const data = JSON.parse(saved)
				this.currentPlayerTurn = data.currentPlayerTurn
				this.playerScores = new Map(data.playerScores)
				this.round = data.round
				this.gameStarted = data.gameStarted

				this.eligibleFinalPlayers = data.eligibleFinalPlayers || []
				this.finalBets = new Map(data.finalBets || [])
				this.finalAnswers = new Map(data.finalAnswers || [])
				this.finalPhase = data.finalPhase || 'ready'
				this.currentFinalPlayerIndex = data.currentFinalPlayerIndex || 0
				this.finalReadyPlayers = data.finalReadyPlayers || []
				this.isDevMode = data.isDevMode || false
				if (data.devOptions) {
					this.devOptions = { ...this.devOptions, ...data.devOptions }
				}

				this.matchStartTimeMs = data.matchStartTimeMs || 0
				this.round1Scores = new Map(data.round1Scores || [])
				this.round2Scores = new Map(data.round2Scores || [])
				this.round3Scores = new Map(data.round3Scores || [])
				this.answerTimes = new Map(data.answerTimes || [])
			}
		} catch (error) {
			console.error('Failed to load session from storage:', error)
		}
	}

	startGame = (playerIds: number[]) => {
		this.gameStarted = true
		this.round = 1
		this.currentPlayerTurn = playerIds[0]
		this.playerScores.clear()
		this.round1Scores.clear()
		this.round2Scores.clear()
		this.round3Scores.clear()
		this.answerTimes.clear()
		this.matchStartTimeMs = Date.now()

		playerIds.forEach(id => {
			this.playerScores.set(id, 0)
			this.round1Scores.set(id, 0)
			this.round2Scores.set(id, 0)
			this.round3Scores.set(id, 0)
			this.answerTimes.set(id, [])
		})

		this.eligibleFinalPlayers = []
		this.finalBets.clear()
		this.finalAnswers.clear()
		this.finalPhase = 'bets'
		this.currentFinalPlayerIndex = 0

		this.saveToStorage()
	}

	setCurrentPlayer = (playerId: number) => {
		this.currentPlayerTurn = playerId
		this.saveToStorage()
	}

	addScore = (playerId: number, points: number) => {
		const currentScore = this.playerScores.get(playerId) || 0
		this.playerScores.set(playerId, currentScore + points)

		if (this.round === 1) {
			this.round1Scores.set(playerId, (this.round1Scores.get(playerId) || 0) + points)
		} else if (this.round === 2) {
			this.round2Scores.set(playerId, (this.round2Scores.get(playerId) || 0) + points)
		} else if (this.round === 3) {
			this.round3Scores.set(playerId, (this.round3Scores.get(playerId) || 0) + points)
		}

		this.saveToStorage()
	}

	subtractScore = (playerId: number, points: number) => {
		this.addScore(playerId, -points)
	}

	recordAnswerTime = (playerId: number, timeMs: number) => {
		const times = this.answerTimes.get(playerId) || []
		times.push(timeMs)
		this.answerTimes.set(playerId, times)
		this.saveToStorage()
	}

	switchToRound2 = () => {
		this.round = 2
		const lowestScorePlayer = this.getPlayerWithLowestScore()
		if (lowestScorePlayer !== null) {
			this.currentPlayerTurn = lowestScorePlayer
		}
		this.saveToStorage()
	}

	startFinalRound = () => {
		this.round = 3
		this.eligibleFinalPlayers = Array.from(this.playerScores.entries())
			.filter(([, score]) => score > 0)
			.map(([id]) => id)

		this.finalPhase = 'ready'
		this.currentFinalPlayerIndex = 0
		this.finalBets.clear()
		this.finalAnswers.clear()
		this.finalReadyPlayers = []
		this.saveToStorage()
	}

	getPlayerScore = (playerId: number): number => {
		return this.playerScores.get(playerId) || 0
	}

	getPlayerWithLowestScore = (): number | null => {
		let lowestScore = Infinity
		let lowestPlayerId: number | null = null

		this.playerScores.forEach((score, playerId) => {
			if (score < lowestScore) {
				lowestScore = score
				lowestPlayerId = playerId
			}
		})

		return lowestPlayerId
	}

	get sortedPlayers(): PlayerScore[] {
		return Array.from(this.playerScores.entries())
			.map(([playerId, score]) => ({ playerId, score }))
			.sort((a, b) => {
				if (b.score !== a.score) {
					return b.score - a.score
				}

				const getAvgTime = (id: number) => {
					const times = this.answerTimes.get(id) || []
					if (times.length === 0) return Infinity
					return times.reduce((sum, t) => sum + t, 0) / times.length
				}

				return getAvgTime(a.playerId) - getAvgTime(b.playerId)
			})
	}

	// === Final Round specific actions ===

	setFinalBet = (playerId: number, betAmount: number) => {
		this.finalBets.set(playerId, betAmount)
		this.saveToStorage()
	}

	setFinalAnswer = (playerId: number, answer: string) => {
		this.finalAnswers.set(playerId, answer)
		this.saveToStorage()
	}

	setFinalReady = (playerId: number) => {
		if (!this.finalReadyPlayers.includes(playerId)) {
			this.finalReadyPlayers.push(playerId)
		}
		const allReady = this.eligibleFinalPlayers.every(id => this.finalReadyPlayers.includes(id))
		if (allReady) {
			this.finalPhase = 'bets'
			this.currentFinalPlayerIndex = 0
		}
		this.saveToStorage()
	}

	nextFinalPlayer = () => {
		if (this.currentFinalPlayerIndex < this.eligibleFinalPlayers.length - 1) {
			this.currentFinalPlayerIndex += 1
		} else {
			if (this.finalPhase === 'bets') {
				this.finalPhase = 'answers'
				this.currentFinalPlayerIndex = 0
			} else if (this.finalPhase === 'answers') {
				this.finalPhase = 'reveal'
			}
		}
		this.saveToStorage()
	}

	setFinalResultsPhase = () => {
		this.finalPhase = 'results'
		this.saveToStorage()
	}

	// === Dev Mode actions ===

	toggleDevMode = () => {
		this.isDevMode = !this.isDevMode
		if (!this.isDevMode) {
			this.devOptions = { scoreEditing: true, skipRound: true, questionBadges: true, answerHint: true, coinEditing: true }
		}
		this.saveToStorage()
	}

	toggleDevOption = (key: keyof typeof this.devOptions) => {
		this.devOptions[key] = !this.devOptions[key]
		this.saveToStorage()
	}

	setScore = (playerId: number, points: number) => {
		this.playerScores.set(playerId, points)
		this.saveToStorage()
	}
}
