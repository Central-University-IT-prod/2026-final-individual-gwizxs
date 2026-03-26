import { Button, Text, Title } from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Player } from 'shared/store/game/GameStore'
import { GlowCard } from 'shared/ui/GlowCard'
import s from './FinalRevealStep.module.scss'

interface FinalRevealStepProps {
	eligiblePlayers: Player[]
	finalBets: Map<number, number>
	finalAnswers: Map<number, string>
	questionAnswer: string
	onPlayerEvaluated: (playerId: number, isCorrect: boolean) => void
	onFinish: () => void
}

export const FinalRevealStep = ({
	eligiblePlayers,
	finalBets,
	finalAnswers,
	questionAnswer,
	onPlayerEvaluated,
	onFinish
}: FinalRevealStepProps) => {
	const [currentIndex, setCurrentIndex] = useState(-1)
	const { t } = useTranslation()

	const handleProceed = () => {
		setCurrentIndex(0)
	}

	const handleNext = (isCorrect: boolean) => {
		const player = eligiblePlayers[currentIndex]
		onPlayerEvaluated(player.id, isCorrect)

		if (currentIndex < eligiblePlayers.length - 1) {
			setCurrentIndex(prev => prev + 1)
		} else {
			onFinish()
		}
	}

	if (currentIndex === -1) {
		return (
			<GlowCard className={s.revealStep}>
				<Title order={2} ta="center" mb="xl">{t('ВРЕМЯ УЗНАТЬ ПРАВДУ')}</Title>
				<Title order={1} ta="center" className={s.correctAnswer} mb="xl">
					{t('Правильный ответ:')} <br /> {questionAnswer}
				</Title>
				<Button h={48} radius={40} fullWidth color="yellow" onClick={handleProceed}>
					{t('Проверить ответы игроков')}
				</Button>
			</GlowCard>
		)
	}

	const player = eligiblePlayers[currentIndex]
	const bet = finalBets.get(player.id) ?? 0
	const answer = finalAnswers.get(player.id) ?? 'Нет ответа'

	const isCorrect = answer.trim().toLowerCase() === questionAnswer.trim().toLowerCase()

	return (
		<GlowCard className={s.revealStep}>
			<Title order={3} ta="center" mb="lg">
				{t('Ответ игрока')} <Text span inherit c={player.color}>{player.name}</Text>
			</Title>

			<div className={s.infoBox}>
				<Text size="xl" c="dimmed">{t('Ставка:')}</Text>
				<Title order={3} c="yellow" mb="lg">{bet}</Title>

				<Text size="xl" c="dimmed">{t('Ответ:')}</Text>
				<Title order={2} c="white" mb="sm">{answer}</Title>
			</div>

			<Text ta="center" size="lg" mb="sm">{t('Результат:')}</Text>
			<Title order={2} ta="center" c={isCorrect ? 'green' : 'red'} mb="xl">
				{isCorrect ? t('Верно!') : t('Неверно!')}
			</Title>

			<Button h={48} radius={40} fullWidth color={player.color} onClick={() => handleNext(isCorrect)}>
				{t('Далее')}
			</Button>
		</GlowCard>
	)
}
