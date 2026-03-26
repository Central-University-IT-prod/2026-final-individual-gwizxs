import { useTranslation } from 'react-i18next'
import type { MatchDetails } from 'shared/store/global-stats/types'

export const useStatisticsListItem = (match: MatchDetails) => {
	const { t } = useTranslation('GameStats')

	const dateObj = new Date(match.timestamp)
	const dateStr = dateObj.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
	const timeStr = dateObj.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
	const durationMins = Math.round(match.durationMs / 60000)

	const winner = match.players.find(p => p.playerId === match.winnerId)

	return {
		t,
		dateStr,
		timeStr,
		durationMins,
		winner
	}
}
