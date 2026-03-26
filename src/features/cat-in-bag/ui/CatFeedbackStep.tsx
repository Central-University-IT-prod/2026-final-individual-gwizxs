import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { ArrowRight, Coins } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Failed from 'shared/assets/lottie/Failed.lottie?url'
import Sucess from 'shared/assets/lottie/Sucess.lottie?url'
import s from './CatInBagModal.module.scss'

interface CatFeedbackStepProps {
	isCorrect: boolean
	bet: number
	playerName: string
	newScore: number
	coinsEarned: number
	onContinue: () => void
}

export const CatFeedbackStep = observer((props: CatFeedbackStepProps) => {
	const { isCorrect, bet, playerName, newScore, coinsEarned, onContinue } = props
	const { t } = useTranslation('CatInBag')
	const { soundStore } = useStore()

	useEffect(() => {
		soundStore.play(isCorrect ? 'success' : 'wrong')
	}, [isCorrect, soundStore])

	return (
		<div className={s.stepStack}>
			<DotLottieReact
				src={isCorrect ? Sucess : Failed}
				autoplay
				loop={false}
				className={s.lottieAnim}
				renderConfig={{ devicePixelRatio: window.devicePixelRatio }}
			/>
			<div className={isCorrect ? s.feedbackCorrect : s.feedbackWrong}>
				{isCorrect ? t('Правильно!') : t('Неправильно')}
			</div>
			<div className={s.stepSubtitle}>
				{isCorrect ? '+' : '−'}{bet} {t('очков')} <ArrowRight size={16} /> {playerName}
			</div>
			<div className={s.feedbackScore}>
				{t('Счет:')} <span className={s.feedbackScoreValue}>{newScore}</span>
			</div>
			{isCorrect && coinsEarned > 0 && (
				<span className={s.coinsText}>
					+{coinsEarned} <Coins size={16} />
				</span>
			)}
			<button className={s.primaryBtn} onClick={onContinue}>
				{t('Продолжить')}
			</button>
		</div>
	)
})
