import { makeAutoObservable } from 'mobx'
import type { MatchDetails } from './types'

const STORAGE_KEY_GLOBAL_STATS = 'game_global_stats'

export class GlobalStatsStore {
	matchHistory: MatchDetails[] = []

	constructor() {
		makeAutoObservable(this)
		this.loadFromStorage()
	}

	addMatch = (match: MatchDetails) => {
		this.matchHistory.push(match)
		this.saveToStorage()
	}

	get totalMatchesPlayed(): number {
		return this.matchHistory.length
	}

	get mostActiveDayOfWeek(): string {
		if (this.matchHistory.length === 0) return '-'

		const daysCount = [0, 0, 0, 0, 0, 0, 0] 
		this.matchHistory.forEach(match => {
			const date = new Date(match.timestamp)
			daysCount[date.getDay()]++
		})

		const maxInd = daysCount.indexOf(Math.max(...daysCount))
		const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
		return days[maxInd]
	}

	getPlayerWins = (playerId: number): number => {
		return this.matchHistory.filter(m => m.winnerId === playerId).length
	}

	private saveToStorage = () => {
		try {
			localStorage.setItem(STORAGE_KEY_GLOBAL_STATS, JSON.stringify(this.matchHistory))
		} catch (error) {
			console.error('Failed to save global stats:', error)
		}
	}

	private loadFromStorage = () => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY_GLOBAL_STATS)
			if (saved) {
				this.matchHistory = JSON.parse(saved)
			}
		} catch (error) {
			console.error('Failed to load global stats:', error)
		}
	}
}
