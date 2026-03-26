import { Text, Title } from '@mantine/core'
import { getColorVar } from 'features/player-config/model/helpers'
import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import type { PlayerScoreInfo } from '../../model/types'
import s from './FinalResults.module.scss'

interface FinalPodiumProps {
	top3: PlayerScoreInfo[]
}

export const FinalPodium = observer(({ top3 }: FinalPodiumProps) => {
	const { t } = useTranslation('FinalRound')

	if (top3.length === 0 || top3[0].score <= 0) {
		return (
			<div className={s.winnerBox}>
				<Title order={2} c="red" mb="md">{t('Нет победителей')}</Title>
				<Text size="lg" c="dimmed">{t('Никто не набрал очков выше нуля.')}</Text>
			</div>
		)
	}

	const podiumOrder = []
	if (top3[1]) podiumOrder.push({ ...top3[1], rank: 2 })
	if (top3[0]) podiumOrder.push({ ...top3[0], rank: 1 })
	if (top3[2]) podiumOrder.push({ ...top3[2], rank: 3 })

	return (
		<div className={s.podiumContainer}>
			{podiumOrder.map(({ player, score, rank }) => {
				const colorVar = getColorVar(player.color)
				const displayValue = player.avatar || `P${player.id}`
				const frameClass = player.frame || 'circle'
				const hasGlow = player.effect === 'glow'

				return (
					<div key={player.id} className={`${s.podiumColumn} ${s[`rank${rank}`]}`}>
						{rank === 1 && (
							<Text size="xs" c="dimmed" tt="uppercase" fw={800} mb={6} className={s.winnerLabel}>
								{t('Победитель')}
							</Text>
						)}

						<div
							className={[
								s.avatar,
								s[frameClass],
								hasGlow ? s.glowEffect : '',
							].join(' ')}
							style={{
								borderColor: colorVar,
								color: colorVar,
								marginBottom: '12px',
							}}
						>
							<span className={s.avatarEmoji}>{displayValue}</span>
						</div>

						<Title order={rank === 1 ? 3 : 4} c={colorVar} className={s.podiumName}>
							{player.name}
						</Title>

						<div className={s.scoreChip} style={{ borderColor: `${colorVar}40`, backgroundColor: `${colorVar}15` }}>
							<Text size={rank === 1 ? "md" : "sm"} fw={800} c="yellow">{score}</Text>
							<Text size="xs" c="dimmed">{t('очков')}</Text>
						</div>
					</div>
				)
			})}
		</div>
	)
})
