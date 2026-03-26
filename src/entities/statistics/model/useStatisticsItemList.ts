import { useTranslation } from 'react-i18next'
import type { MatchDetails } from 'shared/store/global-stats/types'

export const useStatisticsItemList = (matches: MatchDetails[]) => {
	const { t } = useTranslation('GameStats')

	const sortedMatches = [...matches].sort((a, b) => b.timestamp - a.timestamp)

	return {
		t,
		sortedMatches,
	}
}
