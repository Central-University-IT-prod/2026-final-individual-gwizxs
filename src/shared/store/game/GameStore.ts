import { makeAutoObservable } from 'mobx'
import { GameLanguage, PlayerColor } from 'shared/const/game'

const STORAGE_KEY_PLAYERS = 'game_players'
const STORAGE_KEY_SETTINGS = 'game_settings'
const STORAGE_KEY_HISTORY = 'game_match_history'

export interface MatchRecord {
	winnerId: number
	timestamp: number
}

export interface Player {
	id: number
	name: string
	key: string
	avatar: string
	frame: string
	color: PlayerColor
	coins: number
	inventory: string[]
	wins: number
	effect?: string
}

export interface GameSettings {
	soundEnabled: boolean
	soundVolume: number
	language: GameLanguage
	coinsPerVictory: number
}

const DEFAULT_PLAYERS: Player[] = [
	{
		id: 1,
		name: 'Вадим',
		key: 'V',
		avatar: '',
		frame: 'circle',
		color: PlayerColor.Cyan,
		coins: 0,
		inventory: [],
		wins: 0
	},
	{
		id: 2,
		name: 'Захар',
		key: 'Z',
		avatar: '',
		frame: 'circle',
		color: PlayerColor.Magenta,
		coins: 0,
		inventory: [],
		wins: 0
	},
	{
		id: 3,
		name: 'Я',
		key: 'I',
		avatar: '',
		frame: 'circle',
		color: PlayerColor.Gold,
		coins: 0,
		inventory: [],
		wins: 0
	},
]

const DEFAULT_SETTINGS: GameSettings = {
	soundEnabled: true,
	soundVolume: 0.7,
	language: GameLanguage.RU,
	coinsPerVictory: 100
}

export class GameStore {
	players: Player[] = DEFAULT_PLAYERS
	settings: GameSettings = DEFAULT_SETTINGS
	matchHistory: MatchRecord[] = []

	constructor() {
		makeAutoObservable(this)
		this.loadFromStorage()
	}

	recordMatch = (winnerId: number) => {
		this.matchHistory.push({ winnerId, timestamp: Date.now() })
		this.incrementWin(winnerId)
	}

	updatePlayerAvatar = (playerId: number, avatar: string) => {
		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.avatar = avatar
			this.saveToStorage()
		}
	}

	updatePlayerName = (playerId: number, name: string) => {
		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.name = name
			this.saveToStorage()
		}
	}

	updatePlayerColor = (playerId: number, color: PlayerColor) => {
		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.color = color
			this.saveToStorage()
		}
	}

	updatePlayerFrame = (playerId: number, frame: string) => {
		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.frame = frame
			this.saveToStorage()
		}
	}

	updatePlayerEffect = (playerId: number, effect: string) => {
		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.effect = effect
			this.saveToStorage()
		}
	}

	updatePlayerCoins = (playerId: number, amount: number) => {
		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.coins = amount
			this.saveToStorage()
		}
	}

	incrementWin = (playerId: number) => {
		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.wins = (player.wins || 0) + 1
			this.saveToStorage()
		}
	}

	addToInventory = (playerId: number, itemId: string) => {
		const player = this.players.find(p => p.id === playerId)
		if (player && !player.inventory.includes(itemId)) {
			player.inventory.push(itemId)
			this.saveToStorage()
		}
	}

	setCoinsPerVictory = (amount: number) => {
		this.settings.coinsPerVictory = amount
		this.saveToStorage()
	}

	updatePlayerKey = (playerId: number, key: string): boolean => {
		// Check if key is already taken by another player
		const isKeyTaken = this.players.some(p => p.key === key && p.id !== playerId)
		if (isKeyTaken) {
			return false
		}

		const player = this.players.find(p => p.id === playerId)
		if (player) {
			player.key = key
			this.saveToStorage()
			return true
		}
		return false
	}

	toggleSound = () => {
		this.settings.soundEnabled = !this.settings.soundEnabled
		this.saveToStorage()
	}

	setSoundVolume = (volume: number) => {
		this.settings.soundVolume = volume
		this.saveToStorage()
	}

	setLanguage = (lang: GameLanguage) => {
		this.settings.language = lang
		this.saveToStorage()
	}

	private saveToStorage = () => {
		try {
			localStorage.setItem(STORAGE_KEY_PLAYERS, JSON.stringify(this.players))
			localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(this.settings))
			localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(this.matchHistory))
		} catch (error) {
			console.error('Failed to save to storage:', error)
		}
	}

	private loadFromStorage = () => {
		try {
			const savedPlayers = localStorage.getItem(STORAGE_KEY_PLAYERS)
			const savedSettings = localStorage.getItem(STORAGE_KEY_SETTINGS)
			const savedHistory = localStorage.getItem(STORAGE_KEY_HISTORY)

			if (savedPlayers) {
				this.players = JSON.parse(savedPlayers)
			}
			if (savedSettings) {
				this.settings = JSON.parse(savedSettings)
			}
			if (savedHistory) {
				this.matchHistory = JSON.parse(savedHistory)
			}
		} catch (error) {
			console.error('Failed to load from storage:', error)
		}
	}
}
