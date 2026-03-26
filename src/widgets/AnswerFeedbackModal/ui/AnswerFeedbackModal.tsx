import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { Paper, Stack, Text } from '@mantine/core'
import { Coins } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import classNames from 'shared/library/ClassNames/classNames'
import { Player } from 'shared/store/game/GameStore'
import s from './AnswerFeedbackModal.module.scss'
import Sucess from 'shared/assets/lottie/Sucess.lottie?url'
import Failed from 'shared/assets/lottie/Failed.lottie?url'
import { useStore } from 'app/StoreProvider'

interface AnswerFeedbackModalProps {
	isCorrect: boolean
	correctAnswer: string
	player: Player
	price: number
	theme: string
	originalTotalScore: number
	onContinue: () => void
}

export const AnswerFeedbackModal = ({
	isCorrect,
	correctAnswer,
	player,
	price,
	theme,
	originalTotalScore,
	onContinue,
}: AnswerFeedbackModalProps) => {
	const { t } = useTranslation('AnswerFeedbackModal')
	const { soundStore } = useStore()

	useEffect(() => {
		soundStore.play(isCorrect ? 'success' : 'wrong')
	}, [isCorrect, soundStore])

	useEffect(() => {
		const timer = setTimeout(() => {
			onContinue()
		}, 3000)
		return () => clearTimeout(timer)
	}, [onContinue])

	useEffect(() => {
		let handle: () => void
		const attachTimer = setTimeout(() => {
			handle = () => onContinue()
			window.addEventListener('keydown', handle)
		}, 500)

		return () => {
			clearTimeout(attachTimer)
			if (handle) window.removeEventListener('keydown', handle)
		}
	}, [onContinue])

	const coinsEarned = isCorrect ? Math.floor(price / 100) : 0
	const newScore = isCorrect ? originalTotalScore + price : originalTotalScore - price

	return (
		<div className={s.overlay}>
			<Paper className={classNames(s.card, { [s.correct]: isCorrect, [s.incorrect]: !isCorrect })}>
				<div className={s.header}>
					<Text size="sm" tt="uppercase" fw={600} c="dimmed">{theme}</Text>
					<Text fw={700} c={isCorrect ? 'green' : 'red'}>
						{isCorrect ? '+' : '−'} {price}
					</Text>
				</div>

				{isCorrect && (
					<div className={s.answerBlock}>
						<Text size="xs" c="dimmed" tt="uppercase" mb={4}>{t('Правильный ответ')}</Text>
						<Text size="xl" fw={700}>{correctAnswer}</Text>
					</div>
				)}

				<div className={s.lottieBlock}>
					<DotLottieReact
						src={isCorrect
							? Sucess
							: Failed
						}
						autoplay
						loop={false}
						style={{ width: 140, height: 140 }}
						renderConfig={{ devicePixelRatio: window.devicePixelRatio }}
					/>
				</div>

				<Stack align="center" gap={4}>
					<div
						className={s.playerAvatar}
						style={{ backgroundColor: player.color, borderColor: player.color }}
					>
						{player.avatar || player.name[0]}
					</div>
					<Text fw={600}>{player.name}</Text>
					<Text c={isCorrect ? 'green' : 'red'} fw={700}>
						{isCorrect ? t('ответил правильно!') : t('ответил неправильно')}
					</Text>
					<Text size="lg" fw={700} mt="sm">
						{t('Счет:')} <Text span c="yellow">{newScore}</Text>
					</Text>
					{isCorrect && coinsEarned > 0 && (
						<Text size="md" c="yellow" fw={600} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
							+{coinsEarned} <Coins size={16} />
						</Text>
					)}
				</Stack>
			</Paper>
		</div>
	)
}
