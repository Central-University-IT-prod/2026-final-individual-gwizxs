import { GameStore } from './game'
import { GameBoardStore } from './game/GameBoardStore'
import { GameQuestionStore } from './game/GameQuestionStore'
import { GameSessionStore } from './game/GameSessionStore'
import { SoundStore } from './game/SoundStore'
import { GlobalStatsStore } from './global-stats/global-stats-store'

export class RootStore {
	gameStore = new GameStore()
	gameBoardStore = new GameBoardStore()
	gameSessionStore = new GameSessionStore()
	gameQuestionStore = new GameQuestionStore()
	soundStore = new SoundStore(
		() => this.gameStore.settings.soundEnabled,
		() => this.gameStore.settings.soundVolume ?? 0.7
	)
	globalStatsStore = new GlobalStatsStore()
}