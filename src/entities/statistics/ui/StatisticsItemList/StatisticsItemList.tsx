import { Stack, Text } from '@mantine/core'
import classNames from 'shared/library/ClassNames/classNames'
import type { MatchDetails } from 'shared/store/global-stats/types'
import { useStatisticsItemList } from '../../model/useStatisticsItemList'
import { StatisticsListItem } from '../StatisticsListItem/StatisticsListItem'
import s from './StatisticsItemList.module.scss'

interface StatisticsItemListProps {
	className?: string
	matches: MatchDetails[]
}

export const StatisticsItemList = (props: StatisticsItemListProps) => {
	const { className, matches } = props
	const { t, sortedMatches } = useStatisticsItemList(matches)

	if (!matches.length) {
		return (
			<Text ta="center" c="var(--tertiary-text-color)" mt="xl" size="sm">
				{t('Пока нет сыгранных матчей')}
			</Text>
		)
	}

	return (
		<Stack className={classNames(s.StatisticsItemList, {}, [className])} gap="sm">
			{sortedMatches.map(match => (
				<StatisticsListItem key={match.id} match={match} />
			))}
		</Stack>
	)
}
