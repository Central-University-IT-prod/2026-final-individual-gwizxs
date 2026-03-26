import { ActionIcon, Group, Modal, Stack, Text, Tooltip } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { StatisticsItemList } from 'entities/statistics/ui/StatisticsItemList/StatisticsItemList'
import { BarChart2 } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { GameStatsProps } from '../model/types'
import s from './GameStats.module.scss'

export const GameStats = observer(({ className }: GameStatsProps) => {
	const { globalStatsStore, gameStore } = useStore()
	const { t } = useTranslation('GameStats')
	const [opened, setOpened] = useState(false)

	const totalMatches = globalStatsStore.totalMatchesPlayed
	const mostActiveDay = globalStatsStore.mostActiveDayOfWeek
	const maxWinsPlayer = gameStore.players.reduce((best, p) => {
		const w = globalStatsStore.getPlayerWins(p.id)
		return w > (best?.wins ?? 0) ? { ...p, wins: w } : best
	}, null as null | (typeof gameStore.players[0] & { wins: number }))

	return (
		<>
			<Tooltip label={t('Статистика')} position="bottom">
				<ActionIcon
					variant="default"
					size="xl"
					radius="xl"
					className={className}
					onClick={() => setOpened(true)}
					data-testid="game-stats-btn"
				>
					<BarChart2 size={28} />
				</ActionIcon>
			</Tooltip>

			<Modal
				opened={opened}
				onClose={() => setOpened(false)}
				title={<span className={s.modalTitle}>{t('Статистика')}</span>}
				centered
				size="xl"
				classNames={{
					content: s.modalContent,
					header: s.modalHeader,
					body: s.modalBody,
				}}
				data-testid="game-stats-modal"
			>
				<Stack gap="md">
					<Group align="center" justify="space-evenly" className={s.overviewSection}>
						<Stack gap={2} align="center">
							<Text size="28px" fw={700} c="var(--accent-color)">{totalMatches}</Text>
							<Text size="xs" c="var(--text-color-secondary)">{t('Всего матчей')}</Text>
						</Stack>

						<div className={s.divider} />

						<Stack gap={2} align="center">
							<Text size="28px" fw={700} c="var(--accent-color-tertiary)">
								{maxWinsPlayer?.wins ?? 0}
							</Text>
							<Text size="xs" c="var(--text-color-secondary)">{t('Макс. побед')}</Text>
						</Stack>

						<div className={s.divider} />

						<Stack gap={2} align="center">
							<Text size="18px" fw={600} c="white">{t(mostActiveDay)}</Text>
							<Text size="xs" c="var(--text-color-secondary)">{t('Активный день')}</Text>
						</Stack>
					</Group>

					<div className={s.matchesSection}>
						<Text size="md" fw={600} mb="xs" c="white">{t('История матчей')}</Text>
						<div className={s.matchesScroll}>
							<StatisticsItemList matches={globalStatsStore.matchHistory} />
						</div>
					</div>
				</Stack>
			</Modal>
		</>
	)
})
