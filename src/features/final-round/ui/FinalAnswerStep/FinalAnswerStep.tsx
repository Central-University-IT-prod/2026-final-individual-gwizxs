import { Button, Text, TextInput, Title } from '@mantine/core'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Player } from 'shared/store/game/GameStore'
import { GlowCard } from 'shared/ui/GlowCard'
import s from './FinalAnswerStep.module.scss'

interface FinalAnswerStepProps {
	player: Player
	questionText: string
	theme: string
	onConfirm: (answer: string) => void
}

export const FinalAnswerStep = ({ player, questionText, theme, onConfirm }: FinalAnswerStepProps) => {
	const { t } = useTranslation('FinalRound')
	const [answer, setAnswer] = useState('')
	const [isReady, setIsReady] = useState(false)
	const [timeLeft, setTimeLeft] = useState(60)

	const answerRef = useRef(answer)
	const onConfirmRef = useRef(onConfirm)

	useEffect(() => {
		answerRef.current = answer
		onConfirmRef.current = onConfirm
	}, [answer, onConfirm])

	useEffect(() => {
		if (!isReady || timeLeft <= 0) return

		const timerId = setInterval(() => {
			setTimeLeft(prev => {
				if (prev <= 1) {
					onConfirmRef.current(answerRef.current)
					return 0
				}
				return prev - 1
			})
		}, 1000)

		return () => clearInterval(timerId)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isReady])

	const handleSubmit = () => {
		onConfirm(answer)
	}

	if (!isReady) {
		return (
			<GlowCard className={s.answerStep}>
				<Title order={3} ta="center" mb="md" className={s.header}>
					{t('Ответ игрока:')} <Text span inherit c={player.color}>{player.name}</Text>
				</Title>
				<Text c="dimmed" ta="center" mb="lg" size="sm">
					{t('Остальным отвернуться! Нажмите кнопку, когда будете готовы увидеть вопрос и запустить таймер (60 сек).')}
				</Text>
				<Button h={48} radius={40} fullWidth color={player.color} onClick={() => setIsReady(true)}>
					{t('Я ГОТОВ!')}
				</Button>
			</GlowCard>
		)
	}

	return (
		<GlowCard className={s.answerStep}>
			<div className={s.topBar}>
				<Text size="lg" c="dimmed">{theme}</Text>
				<Text size="xl" fw={700} c={timeLeft <= 10 ? 'red' : 'white'} className={s.timer}>
					00:{timeLeft.toString().padStart(2, '0')}
				</Text>
			</div>

			<Title order={3} ta="center" mt="xl" mb="xl" className={s.questionText}>
				{questionText}
			</Title>

			<TextInput
				placeholder={t('Ваш ответ...')}
				value={answer}
				onChange={(e) => setAnswer(e.currentTarget.value)}
				size='lg'
				mb="xl"
				radius="xl"
			/>

			<Button
				fullWidth
				h={48}
				radius={40}
				color={player.color}
				onClick={handleSubmit}
			>
				{t('Подтвердить ответ')}
			</Button>
		</GlowCard>
	)
}
