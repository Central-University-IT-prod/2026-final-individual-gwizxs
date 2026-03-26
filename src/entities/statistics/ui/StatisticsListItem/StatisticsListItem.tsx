import { Accordion, Badge, Group, Text } from '@mantine/core'
import { Calendar, Clock } from 'lucide-react'
import { PlayerColor } from 'shared/const/game'
import classNames from 'shared/library/ClassNames/classNames'
import { getColorVar } from 'shared/library/utils/colorUtils'
import type { MatchDetails } from 'shared/store/global-stats/types'
import { useStatisticsListItem } from '../../model/useStatisticsListItem'
import s from './StatisticsListItem.module.scss'

interface StatisticsListItemProps {
	className?: string
	match: MatchDetails
}

export const StatisticsListItem = (props: StatisticsListItemProps) => {
	const { className, match } = props
	const { t, dateStr, timeStr, durationMins, winner } = useStatisticsListItem(match)

	const rows = match.players.map((p) => {
		const colorVar = getColorVar(p.color as PlayerColor)
		return (
			<tr key={p.playerId} className={s.tableRow}>
				<td className={s.playerCell}>
					<div className={s.playerMeta}>
						{p.avatar && p.avatar.startsWith('http') ? (
							<img
								src={p.avatar}
								alt=""
								className={s.avatarImg}
								style={{
									boxShadow: `0 0 8px ${colorVar}`,
									border: `2px solid ${colorVar}`,
								}}
							/>
						) : (
							<div
								className={s.avatarFallback}
								style={{
									background: `${colorVar}22`,
									border: `2px solid ${colorVar}`,
									color: colorVar,
									boxShadow: `0 0 8px ${colorVar}66`,
								}}
							>
								{p.avatar || p.name[0]}
							</div>
						)}
						<Text size="sm" fw={500} c="white">{p.name}</Text>
					</div>
				</td>
				<td><Text size="sm" ta="center" c="var(--text-color-secondary)">{p.round1Points}</Text></td>
				<td><Text size="sm" ta="center" c="var(--text-color-secondary)">{p.round2Points}</Text></td>
				<td><Text size="sm" ta="center" c="var(--text-color-secondary)">{p.finalPoints}</Text></td>
				<td><Text size="sm" ta="center" c="white" fw={700}>{p.totalPoints}</Text></td>
				<td><Text size="sm" ta="center" c="var(--tertiary-text-color)">{p.averageResponseTimeMs > 0 ? `${(p.averageResponseTimeMs / 1000).toFixed(1)}с` : '-'}</Text></td>
			</tr>
		)
	})

	return (
		<div className={classNames(s.StatisticsListItem, {}, [className])}>
			<Group justify="space-between" align="center" mb={8}>
				<Group gap="xs">
					<Calendar size={14} className={s.icon} />
					<Text size="sm" c="var(--text-color-secondary)">{dateStr}</Text>
					<Clock size={14} className={s.icon} />
					<Text size="sm" c="var(--text-color-secondary)">{timeStr}</Text>
					{durationMins > 0 && <Text size="xs" c="var(--tertiary-text-color)">({durationMins} {t('мин')})</Text>}
				</Group>
				<Group gap="xs">
					<Text size="xs" fw={500} c="var(--text-color-secondary)">{t('Победитель')}:</Text>
					{winner ? (
						<Badge
							style={{ background: 'var(--accent-color)', color: '#000' }}
							variant="filled"
							size="sm"
						>{winner.name}</Badge>
					) : (
						<Badge color="gray" variant="light" size="sm">{t('Ничья')}</Badge>
					)}
				</Group>
			</Group>

			<Accordion variant="default" radius="md" classNames={{ item: s.accordionItem, control: s.accordionControl, panel: s.accordionPanel }}>
				<Accordion.Item value="details">
					<Accordion.Control>
						<Text size="xs" fw={500} c="var(--text-color-secondary)">{t('Подробная статистика игроков')}</Text>
					</Accordion.Control>
					<Accordion.Panel>
						<div className={s.tableWrapper}>
							<table className={s.table}>
								<thead>
									<tr className={s.tableHead}>
										<th>{t('Игрок')}</th>
										<th>{t('Раунд 1')}</th>
										<th>{t('Раунд 2')}</th>
										<th>{t('Финал')}</th>
										<th>{t('Итог')}</th>
										<th>{t('Ср. ответ')}</th>
									</tr>
								</thead>
								<tbody>{rows}</tbody>
							</table>
						</div>
					</Accordion.Panel>
				</Accordion.Item>
			</Accordion>
		</div>
	)
}
