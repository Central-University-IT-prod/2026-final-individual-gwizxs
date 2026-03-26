import { ActionIcon, Badge, Group, Tooltip } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { PlayerScoreCard } from 'entities/player'
import { FastForward } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import classNames from 'shared/library/ClassNames/classNames'
import s from './GameHeader.module.scss'

interface GameHeaderProps {
	className?: string
}

export const GameHeader = observer(({ className }: GameHeaderProps) => {
	const { gameStore, gameSessionStore, gameQuestionStore, gameBoardStore } = useStore()
	const { t } = useTranslation('GameHeader')
	const { players } = gameStore
	const { currentPlayerTurn, round, getPlayerScore } = gameSessionStore
	const buzzerPlayerId = gameQuestionStore.buzzerState?.playerId

	return (
		<header className={classNames(s.GameHeader, {}, [className])}>
			<Group gap="sm">
				<Badge className={s.roundBadge} size="xl" variant="gradient" gradient={{ from: 'yellow', to: 'orange' }}>
					{t('Раунд')} {round}
				</Badge>
				{gameSessionStore.isDevMode && gameSessionStore.devOptions.skipRound && (
					<Tooltip label={t('Пропустить раунд (Dev mode)')}>
						<ActionIcon
							variant="subtle"
							color="gray"
							onClick={() => gameBoardStore.markAllCellsAsAnswered()}
						>
							<FastForward size={20} />
						</ActionIcon>
					</Tooltip>
				)}
			</Group>
			<Group gap="md" className={s.playersList}>
				{players.map((player) => (
					<PlayerScoreCard
						key={player.id}
						player={player}
						score={getPlayerScore(player.id)}
						isActive={player.id === currentPlayerTurn}
						hasBuzzer={player.id === buzzerPlayerId}
					/>
				))}
			</Group>
		</header>
	)
})
