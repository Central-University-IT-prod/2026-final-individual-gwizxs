import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { Bell, Coins } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import classNames from 'shared/library/ClassNames/classNames'
import { Player } from 'shared/store/game/GameStore'
import s from './PlayerScoreCard.module.scss'

interface PlayerScoreCardProps {
	className?: string
	player: Player
	score: number
	isActive?: boolean
	hasBuzzer?: boolean
}

const frameClass: Record<string, string> = {
	circle: s.frameCircle,
	square: s.frameSquare,
	hexagon: s.frameHexagon,
}

export const PlayerScoreCard = observer((props: PlayerScoreCardProps) => {
	const { className, player, score, isActive = false, hasBuzzer = false } = props
	const { gameSessionStore } = useStore()

	const changeScore = (e: React.MouseEvent, amount: number) => {
		e.stopPropagation()
		gameSessionStore.setScore(player.id, score + amount)
	}

	return (
		<div
			className={classNames(
				s.PlayerScoreCard,
				{
					[s.active]: isActive,
					[s.buzzer]: hasBuzzer
				},
				[className]
			)}
			style={{ borderColor: player.color }}
			data-testid={`player-score-card-${player.id}`}
		>
			<div
				className={classNames(s.avatar, {
					[s.glowEffect]: player.effect === 'glow'
				}, [frameClass[player.frame] || s.frameCircle])}
				style={{
					borderColor: player.color,
					color: player.color
				}}
			>
				{player.avatar || `P${player.id}`}
			</div>
			<div className={s.info}>
				<div className={s.name}>{player.name}</div>
				<div className={s.scoreWrapper}>
					{gameSessionStore.isDevMode && gameSessionStore.devOptions.scoreEditing && (
						<button className={s.devScoreBtn} onClick={(e) => changeScore(e, -100)}>−</button>
					)}
					<div className={s.score}>{score}</div>
					{gameSessionStore.isDevMode && gameSessionStore.devOptions.scoreEditing && (
						<button className={s.devScoreBtn} onClick={(e) => changeScore(e, 100)}>+</button>
					)}
				</div>
			</div>
			<div className={s.rightCol}>
				<div className={s.keyHint}>[{player.key}]</div>
				<div className={s.coins}>
					<Coins size={11} />
					{player.coins ?? 0}
				</div>
			</div>
			{hasBuzzer && (
				<div className={s.buzzerIndicator}>
					<Bell size={20} />
				</div>
			)}
		</div>
	)
})
