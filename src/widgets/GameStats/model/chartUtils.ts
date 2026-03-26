import { getColorVar } from 'shared/library/utils/colorUtils'
import type { MatchRecord, Player } from 'shared/store/game/GameStore'

export function buildChartData(players: Player[], matchHistory: MatchRecord[]) {
	const cumWins: Record<number, number> = {}
	players.forEach(p => { cumWins[p.id] = 0 })

	const startPoint: Record<string, number | string> = { match: '0' }
	players.forEach(p => { startPoint[p.name] = 0 })

	if (matchHistory.length === 0) {
		return {
			data: [startPoint, { ...startPoint, match: '1' }],
			series: players.map(p => ({ name: p.name, color: getColorVar(p.color) })),
		}
	}

	const data: Record<string, number | string>[] = [startPoint]

	matchHistory.forEach((record, idx) => {
		if (cumWins[record.winnerId] !== undefined) {
			cumWins[record.winnerId]++
		}
		const point: Record<string, number | string> = { match: String(idx + 1) }
		players.forEach(p => { point[p.name] = cumWins[p.id] })
		data.push(point)
	})

	return {
		data,
		series: players.map(p => ({ name: p.name, color: getColorVar(p.color) })),
	}
}
