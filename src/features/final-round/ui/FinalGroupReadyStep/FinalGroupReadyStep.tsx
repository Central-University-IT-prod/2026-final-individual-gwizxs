import { getColorVar } from 'features/player-config/model/helpers'
import { observer } from 'mobx-react-lite'
import { useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import type { Player } from 'shared/store/game/GameStore'
import { GlowCard } from 'shared/ui/GlowCard'
import s from './FinalGroupReadyStep.module.scss'

interface FinalGroupReadyStepProps {
	players: Player[]
	readyPlayerIds: number[]
	onPlayerReady: (playerId: number) => void
}

export const FinalGroupReadyStep = observer((props: FinalGroupReadyStepProps) => {
	const { players, readyPlayerIds, onPlayerReady } = props
	const { t } = useTranslation('FinalRound')

	const handleKeyDown = useCallback((e: KeyboardEvent) => {
		if (
			document.activeElement instanceof HTMLInputElement ||
			document.activeElement instanceof HTMLTextAreaElement
		) return

		const pressedKey = e.key.toUpperCase()
		const player = players.find(p => p.key.toUpperCase() === pressedKey)
		if (player && !readyPlayerIds.includes(player.id)) {
			onPlayerReady(player.id)
		}
	}, [players, readyPlayerIds, onPlayerReady])

	useEffect(() => {
		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [handleKeyDown])

	return (
		<GlowCard className={s.readyStep}>
			<h2 className={s.header}>{t('ФИНАЛЬНЫЙ РАУНД')}</h2>

			<p className={s.subtitle}>
				{t('Каждый игрок нажимает свою клавишу, чтобы подтвердить готовность')}
			</p>

			<div className={s.playersRow}>
				{players.map(player => {
					const isReady = readyPlayerIds.includes(player.id)
					const colorVar = getColorVar(player.color)
					const displayValue = player.avatar || `P${player.id}`
					const frameClass = player.frame || 'circle'
					const hasGlow = player.effect === 'glow'

					return (
						<div
							key={player.id}
							className={s.playerCard}
							style={isReady
								? {
									borderColor: colorVar,
									boxShadow: `0 0 18px ${colorVar}33`,
								}
								: undefined
							}
						>
							<div
								className={[
									s.avatar,
									s[frameClass],
									hasGlow ? s.glowEffect : '',
								].join(' ')}
								style={{
									borderColor: colorVar,
									color: colorVar,
								}}
							>
								<span className={s.avatarEmoji}>{displayValue}</span>
							</div>

							<span className={s.playerName} style={{ color: colorVar }}>
								{player.name}
							</span>

							<span
								className={`${s.statusBadge} ${isReady ? s.ready : s.notReady}`}
								style={isReady ? { background: colorVar } : undefined}
							>
								{isReady ? t('Готов') : t('Не готов')}
							</span>

							<div
								className={`${s.keyBadge} ${isReady ? s.readyKey : ''}`}
								style={isReady ? {
									background: colorVar,
									borderColor: colorVar,
								} : undefined}
							>
								{player.key.toUpperCase()}
							</div>
						</div>
					)
				})}
			</div>
		</GlowCard>
	)
})
