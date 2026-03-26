import { Button, Progress, Stack, Text, Title } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { observer } from 'mobx-react-lite'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { RoutePath } from 'shared/config/routeConfig/routeConfig'
import classNames from 'shared/library/ClassNames/classNames'
import s from './RoundResults.module.scss'

interface RoundResultsProps {
	className?: string
	onNextRound?: () => void
}

export const RoundResults = observer((props: RoundResultsProps) => {
	const { className, onNextRound  } = props
	const { gameBoardStore, gameSessionStore, gameStore } = useStore()
	const { t } = useTranslation('GamePage')
	const navigate = useNavigate()
	const [timeLeft, setTimeLeft] = useState(10)

	const isRound1End = gameBoardStore.allQuestionsAnswered && gameSessionStore.round === 1
	const isRound2End = gameBoardStore.allQuestionsAnswered && gameSessionStore.round === 2
	const isVisible = isRound1End || isRound2End

	const hasPlayersForFinal = gameStore.players.some(p => gameSessionStore.getPlayerScore(p.id) > 0)
	const shouldAutoProceed = isRound1End || (isRound2End && hasPlayersForFinal)

	const handleNextSequence = () => {
		if (isRound1End) {
			onNextRound?.()
		} else if (isRound2End) {
			gameSessionStore.startFinalRound()
			navigate(RoutePath.final)
		}
	}

	const handleNextSequenceRef = useRef(handleNextSequence)
	handleNextSequenceRef.current = handleNextSequence

	useEffect(() => {
		if (isVisible && shouldAutoProceed) {
			setTimeLeft(10)
			const timer = setInterval(() => {
				setTimeLeft((prev) => {
					if (prev <= 1) {
						clearInterval(timer)
						handleNextSequenceRef.current()
						return 0
					}
					return prev - 1
				})
			}, 1000)

			return () => clearInterval(timer)
		}
	}, [isVisible, shouldAutoProceed])

	if (!isVisible) return null

	return (
		<div className={classNames(s.RoundResultsWrapper, {}, [className])}>
			<div className={s.content}>
				<Title order={1} className={s.title}>
					{isRound1End ? t('Раунд 1 завершён!') : t('Раунд 2 завершён!')}
				</Title>

				<Stack gap="md" align="center" className={s.scores}>
					{gameStore.players.map((p) => (
						<div key={p.id} className={s.scoreRow}>
							<Text size="xl" fw={600} className={s.playerName}>{p.name}</Text>
							<Text size="xl" fw={800} className={s.playerScore}>
								{gameSessionStore.getPlayerScore(p.id)}
							</Text>
						</div>
					))}
				</Stack>

				{shouldAutoProceed && (
					<div className={s.timerContainer}>
						<Text size="sm" c="dimmed" mb={8} style={{ textAlign: 'center' }}>
							{isRound1End ? t('Следующий раунд через') : t('Финал через')} {timeLeft} {t('сек.')}
						</Text>
						<Progress
							value={(timeLeft / 10) * 100}
							color="yellow"
							size="sm"
							radius={40}
							striped
							animated
						/>
					</div>
				)}

				<Button
					size="lg"
					color="yellow"
					mt={shouldAutoProceed ? 'md' : 'xl'}
					className={s.nextButton}
					radius={40}
					onClick={handleNextSequence}
				>
					{isRound1End
						? t('Начать раунд 2')
						: t('Начать Финал')
					}
				</Button>
			</div>
		</div>
	)
})
