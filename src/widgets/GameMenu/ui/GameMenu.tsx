import { Button } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { PlayerConfigRow } from 'features/player-config'
import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { RoutePath } from 'shared/config/routeConfig/routeConfig'
import { MOCK_THEMES_R1 } from 'shared/mocks/ThemesFirstR'
import { GlowCard } from 'shared/ui/GlowCard'
import s from './GameMenu.module.scss'

export const GameMenu = observer(() => {
	const { gameStore, gameBoardStore, gameSessionStore, gameQuestionStore } = useStore()
	const { t } = useTranslation('GameMenu')
	const navigate = useNavigate()

	const handleStartGame = () => {
		const hasInvalidNames = gameStore.players.some(p => !p.name.trim() || p.name.trim().length > 15)
		if (hasInvalidNames) {
			notifications.show({
				title: t('Старт невозможен'),
				message: t('Имена всех игроков должны быть заполнены (от 1 до 15 символов)'),
				color: 'red'
			})
			return
		}

		const hasEmptyKeys = gameStore.players.some(p => !p.key.trim())
		if (hasEmptyKeys) {
			notifications.show({
				title: t('Старт невозможен'),
				message: t('Всем игрокам должна быть назначена клавиша для ответа'),
				color: 'red'
			})
			return
		}

		const playerIds = gameStore.players.map((p) => p.id)
		gameSessionStore.startGame(playerIds)
		gameBoardStore.initializeBoard(MOCK_THEMES_R1, 1)
		gameQuestionStore.closeQuestion()

		navigate(RoutePath.game)
	}

	return (
		<section className={s.wrapper}>
			<GlowCard className={s.gameMenu}>

				<div className={s.playersContainer}>
					{gameStore.players.map((player, index) => (
						<PlayerConfigRow
							key={player.id}
							player={player}
							unavailableColors={gameStore.players
								.filter(p => p.id !== player.id)
								.map(p => p.color)
							}
							unavailableEmojis={gameStore.players
								.filter(p => p.id !== player.id && p.avatar)
								.map(p => p.avatar)
							}
							showHint={index === 0}
						/>
					))}
				</div>

				<div className={s.startButtonContainer}>
					<Button
						variant="filled"
						fullWidth
						size="md"
						onClick={handleStartGame}
					>
						{t('НАЧАТЬ ИГРУ')}
					</Button>
				</div>
			</GlowCard>
		</section>
	)
})
