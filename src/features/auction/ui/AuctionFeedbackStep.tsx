import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { Button, Group, Stack, Text } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { Coins } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Failed from 'shared/assets/lottie/Failed.lottie?url'
import Sucess from 'shared/assets/lottie/Sucess.lottie?url'
import s from './AuctionModal.module.scss'

interface AuctionFeedbackStepProps {
	isCorrect: boolean
	bid: number
	winnerName: string
	newScore: number
	coinsEarned: number
	onContinue: () => void
}

export const AuctionFeedbackStep = ({
	isCorrect,
	bid,
	winnerName,
	newScore,
	coinsEarned,
	onContinue,
}: AuctionFeedbackStepProps) => {
	const { t } = useTranslation('Auction')
	const { soundStore } = useStore()

	useEffect(() => {
		soundStore.play(isCorrect ? 'success' : 'wrong')
	}, [isCorrect, soundStore])

	return (
		<Stack align="center" gap="sm">
			<DotLottieReact
				src={isCorrect ? Sucess : Failed}
				autoplay
				loop={false}
				className={s.lottieAnim}
				renderConfig={{ devicePixelRatio: window.devicePixelRatio }}
			/>
			<Text fw={700} size="xl" c={isCorrect ? 'green' : 'red'}>
				{isCorrect ? t('Правильно!') : t('Неправильно')}
			</Text>
			<Text c="dimmed" size="md">
				{isCorrect ? '+' : '−'}{bid} {t('очков →')} {winnerName}
			</Text>
			<Text size="md" fw={700}>
				{t('Счет:')} <Text span c="yellow">{newScore}</Text>
			</Text>
			{isCorrect && coinsEarned > 0 && (
				<Group gap={4} c="yellow">
					<Text fw={600}>+{coinsEarned}</Text>
					<Coins size={16} />
				</Group>
			)}
			<Button size="lg" radius="xl" color="yellow" mt="sm" onClick={onContinue}>
				{t('Продолжить')}
			</Button>
		</Stack>
	)
}
