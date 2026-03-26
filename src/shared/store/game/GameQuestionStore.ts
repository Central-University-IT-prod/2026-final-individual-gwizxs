import { action, makeAutoObservable } from 'mobx'
import { Question } from './GameBoardStore'

export interface BuzzerState {
	playerId: number | null
	timestamp: number
}

export class GameQuestionStore {
	currentQuestion: Question | null = null
	timerSeconds: number = 30
	isTimerRunning: boolean = false
	buzzerState: BuzzerState | null = null
	playersAttempted: Set<number> = new Set()

	isCatInBag: boolean = false
	catTargetPlayer: number | null = null
	catBetAmount: number | null = null

	isAuction: boolean = false
	auctionWinnerPlayer: number | null = null
	auctionBetAmount: number | null = null

	questionStartTimeMs: number = 0

	onTimeout: (() => void) | null = null

	private _intervalId: ReturnType<typeof setInterval> | null = null

	constructor() {
		makeAutoObservable(this)
		this.loadFromStorage()
	}

	private saveToStorage = () => {
		try {
			const players: number[] = []
			this.playersAttempted.forEach(val => players.push(val))

			const data = {
				currentQuestion: this.currentQuestion,
				timerSeconds: this.timerSeconds,
				isTimerRunning: this.isTimerRunning,
				buzzerState: this.buzzerState,
				playersAttempted: players,
				isCatInBag: this.isCatInBag,
				catTargetPlayer: this.catTargetPlayer,
				catBetAmount: this.catBetAmount,
				isAuction: this.isAuction,
				auctionWinnerPlayer: this.auctionWinnerPlayer,
				auctionBetAmount: this.auctionBetAmount,
				questionStartTimeMs: this.questionStartTimeMs,
			}
			localStorage.setItem('game_question', JSON.stringify(data))
		} catch (error) {
			console.error('Failed to save question state to storage:', error)
		}
	}

	private loadFromStorage = () => {
		try {
			const saved = localStorage.getItem('game_question')
			if (saved) {
				const data = JSON.parse(saved)
				this.currentQuestion = data.currentQuestion
				this.timerSeconds = data.timerSeconds
				this.isTimerRunning = data.isTimerRunning
				this.buzzerState = data.buzzerState
				this.playersAttempted = new Set(data.playersAttempted)
				this.isCatInBag = data.isCatInBag
				this.catTargetPlayer = data.catTargetPlayer
				this.catBetAmount = data.catBetAmount
				this.isAuction = data.isAuction
				this.auctionWinnerPlayer = data.auctionWinnerPlayer
				this.auctionBetAmount = data.auctionBetAmount
				this.questionStartTimeMs = data.questionStartTimeMs || 0

				if (this.isTimerRunning) {
					this.startInterval()
				}
			}
		} catch (error) {
			console.error('Failed to load question state from storage:', error)
		}
	}

	// ──────────── Timer internal ────────────

	private startInterval = () => {
		this.stopInterval()
		this._intervalId = setInterval(
			action(() => {
				if (!this.isTimerRunning) {
					this.stopInterval()
					return
				}
				if (this.timerSeconds > 0) {
					this.timerSeconds -= 1
					this.saveToStorage()
				}
				if (this.timerSeconds === 0) {
					this.isTimerRunning = false
					this.stopInterval()
					this.saveToStorage()
					this.onTimeout?.()
				}
			}),
			1000
		)
	}

	private stopInterval = () => {
		if (this._intervalId !== null) {
			clearInterval(this._intervalId)
			this._intervalId = null
		}
	}

	// ──────────── Public ────────────

	openQuestion = (question: Question) => {
		this.currentQuestion = question
		this.timerSeconds = 30
		this.buzzerState = null
		this.playersAttempted.clear()

		this.isCatInBag = question.type === 'cat'
		this.catTargetPlayer = null
		this.catBetAmount = null

		this.isAuction = question.type === 'auction'
		this.auctionWinnerPlayer = null
		this.auctionBetAmount = null

		if (question.type === 'normal') {
			this.isTimerRunning = true
			this.questionStartTimeMs = Date.now()
			this.startInterval()
		} else {
			this.isTimerRunning = false
			this.questionStartTimeMs = Date.now()
		}
		this.saveToStorage()
	}

	closeQuestion = () => {
		this.stopInterval()
		this.currentQuestion = null
		this.isTimerRunning = false
		this.buzzerState = null
		this.playersAttempted.clear()

		this.isCatInBag = false
		this.catTargetPlayer = null
		this.catBetAmount = null

		this.isAuction = false
		this.auctionWinnerPlayer = null
		this.auctionBetAmount = null

		localStorage.removeItem('game_question')
	}

	pressBuzzer = (playerId: number) => {
		if (!this.buzzerState && !this.playersAttempted.has(playerId)) {
			this.buzzerState = { playerId, timestamp: Date.now() }
			this.isTimerRunning = false
			this.stopInterval()
			this.saveToStorage()
		}
	}

	recordAttempt = (playerId: number) => {
		this.playersAttempted.add(playerId)
		this.buzzerState = null
		this.saveToStorage()
	}

	resetBuzzer = () => {
		this.buzzerState = null
		this.isTimerRunning = true
		this.startInterval()
		this.saveToStorage()
	}

	setCatTargetPlayer = (playerId: number) => {
		this.catTargetPlayer = playerId
		this.saveToStorage()
	}

	setCatBetAmount = (amount: number) => {
		this.catBetAmount = amount
		this.timerSeconds = 30
		this.isTimerRunning = true
		this.questionStartTimeMs = Date.now()
		this.startInterval()
		this.saveToStorage()
	}

	get canAnswer(): boolean {
		return this.buzzerState !== null && this.currentQuestion !== null
	}

	get hasAttempted() {
		return (playerId: number) => this.playersAttempted.has(playerId)
	}
}
