import type { Player } from 'shared/store/game/GameStore'

export interface PlayerScoreInfo {
	player: Player
	score: number
}
