export interface MatchPlayerStats {
	playerId: number
	name: string
	avatar: string
	color: string
	totalPoints: number
	round1Points: number
	round2Points: number
	finalPoints: number
	averageResponseTimeMs: number
}

export interface MatchDetails {
	id: string
	timestamp: number
	winnerId: number
	players: MatchPlayerStats[]
	durationMs: number
}
