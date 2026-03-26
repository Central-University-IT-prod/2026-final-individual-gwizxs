import { makeAutoObservable } from 'mobx'

export interface BoardCell {
	themeIndex: number
	priceIndex: number
	price: number
	isAnswered: boolean
	isSpecial?: 'cat' | 'auction'
}

export interface Theme {
	name: string
	questions: Question[]
}

export interface Question {
	id: string
	theme: string
	price: number
	text: string
	answer: string
	type: 'normal' | 'cat' | 'auction'
	catTheme?: string
	mediaType?: 'image' | 'video'
	mediaUrl?: string
}

export class GameBoardStore {
	private readonly CACHE_VERSION = 'v2' 

	themes: Theme[] = []
	currentRound: 1 | 2 | 3 = 1
	answeredCells: Set<string> = new Set()

	constructor() {
		makeAutoObservable(this)
		this.loadFromStorage()
	}

	private saveToStorage = () => {
		try {
			const cellsArray: string[] = []
			this.answeredCells.forEach(val => cellsArray.push(val))
			const data = {
				version: this.CACHE_VERSION,
				themes: this.themes,
				currentRound: this.currentRound,
				answeredCells: cellsArray
			}
			localStorage.setItem('game_board', JSON.stringify(data))
		} catch (error) {
			console.error('Failed to save board to storage:', error)
		}
	}

	private loadFromStorage = () => {
		try {
			const saved = localStorage.getItem('game_board')
			if (saved) {
				const data = JSON.parse(saved)
				if (data.version !== this.CACHE_VERSION) {
					console.warn('[GameBoardStore] Cache version mismatch, clearing stale data')
					localStorage.removeItem('game_board')
					return
				}
				this.themes = data.themes
				this.currentRound = data.currentRound
				this.answeredCells = new Set(data.answeredCells)
			}
		} catch (error) {
			console.error('Failed to load board from storage:', error)
		}
	}

	initializeBoard = (themes: Theme[], round: 1 | 2 | 3) => {
		this.themes = themes
		this.currentRound = round
		this.answeredCells.clear()
		this.saveToStorage()
	}

	markCellAsAnswered = (themeIndex: number, priceIndex: number) => {
		const cellKey = `${themeIndex}-${priceIndex}`
		this.answeredCells.add(cellKey)
		this.saveToStorage()
	}

	isCellAnswered = (themeIndex: number, priceIndex: number): boolean => {
		const cellKey = `${themeIndex}-${priceIndex}`
		return this.answeredCells.has(cellKey)
	}

	markAllCellsAsAnswered = () => {
		this.themes.forEach((theme, themeIndex) => {
			theme.questions.forEach((_, priceIndex) => {
				const cellKey = `${themeIndex}-${priceIndex}`
				this.answeredCells.add(cellKey)
			})
		})
		this.saveToStorage()
	}

	getQuestion = (themeIndex: number, priceIndex: number): Question | null => {
		if (themeIndex >= this.themes.length) return null
		const theme = this.themes[themeIndex]
		if (priceIndex >= theme.questions.length) return null
		return theme.questions[priceIndex]
	}

	get prices(): number[] {
		return this.currentRound === 1
			? [100, 200, 300, 400, 500]
			: [200, 400, 600, 800, 1000]
	}

	get allQuestionsAnswered(): boolean {
		const totalQuestions = this.themes.length * (this.themes[0]?.questions.length || 0)
		return this.answeredCells.size >= totalQuestions
	}
}
