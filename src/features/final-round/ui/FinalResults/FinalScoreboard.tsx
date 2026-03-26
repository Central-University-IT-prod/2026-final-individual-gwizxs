import { Stack, Text } from '@mantine/core'
import { getColorVar } from 'features/player-config/model/helpers'
import { RANK_ICONS } from '../../model/constants'
import type { PlayerScoreInfo } from '../../model/types'
import s from './FinalResults.module.scss'
import { observer } from 'mobx-react-lite'

interface FinalScoreboardProps {
	sortedPlayers: PlayerScoreInfo[]
}

export const FinalScoreboard = observer((props: FinalScoreboardProps) => {
	const { sortedPlayers } = props
	return (
		<Stack gap="xs">
			{sortedPlayers.map((p, index) => (
				<div
					key={p.player.id}
					className={s.scoreRow}
					style={{ borderLeftColor: getColorVar(p.player.color) }}
				>
					<div className={s.rowLeft}>
						<span className={s.medal}>{RANK_ICONS[index] ?? <Text size="sm" c="dimmed">{index + 1}.</Text>}</span>
						<Text fw={index === 0 ? 700 : 400} c={index === 0 ? getColorVar(p.player.color) : 'white'} size="sm">
							{p.player.name}
						</Text>
					</div>
					<Text fw={700} c="yellow" size="md">{p.score}</Text>
				</div>
			))}
		</Stack>
	)
})
