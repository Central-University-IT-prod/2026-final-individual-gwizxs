import { Button, NumberInput, Text, Title } from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Player } from 'shared/store/game/GameStore'
import { GlowCard } from 'shared/ui/GlowCard'
import s from './FinalBetStep.module.scss'

interface FinalBetStepProps {
	player: Player
	maxBet: number
	onConfirm: (bet: number) => void
}

export const FinalBetStep = (props: FinalBetStepProps) => {
	const { player, maxBet, onConfirm } = props
	const { t } = useTranslation('FinalRound')
	const [bet, setBet] = useState<number | string>('')

	const handleConfirm = () => {
		const raw = typeof bet === 'number' ? bet : 1
		const finalBet = Math.min(Math.max(raw, 1), maxBet)
		onConfirm(finalBet)
	}

	return (
		<GlowCard className={s.betStep}>
			<Title order={3} ta="center" mb="sm" className={s.header}>
				{t('ФИНАЛЬНЫЙ РАУНД')}
			</Title>
			<Text size="lg" ta="center" mb="sm">
				{t('Скрытая ставка игрока')} <Text span fw={700} c={player.color}>{player.name}</Text>
			</Text>

			<Text c="dimmed" ta="center" mb="lg" size="sm">
				{t('Остальным игрокам просьба отвернуться! Ваша ставка должна быть от 1 до {{maxBet}}.', { maxBet })}
			</Text>

			<div className={s.inputWrapper}>
				<NumberInput
					value={bet}
					onChange={setBet}
					min={1}
					max={maxBet}
					size="md"
					radius={40}
					hideControls
					allowNegative={false}
					allowDecimal={false}
					placeholder={t('Введите ставку')}
					className={s.input}
					styles={{ input: { height: 48, textAlign: 'center' } }}
				/>
			</div>

			<Button
				fullWidth
				h={48}
				radius={40}
				color={player.color}
				mt="md"
				type='submit'
				onClick={handleConfirm}
				disabled={!bet || (typeof bet === 'number' && (bet > maxBet || bet < 1))}
			>
				{t('Подтвердить ставку')}
			</Button>
		</GlowCard>
	)
}
