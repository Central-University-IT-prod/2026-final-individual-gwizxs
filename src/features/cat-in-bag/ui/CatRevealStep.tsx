import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import CatInBag from 'shared/assets/lottie/CatInBag.lottie?url'
import s from './CatInBagModal.module.scss'

interface CatRevealStepProps {
	onNext: () => void
	devMediaType?: 'image' | 'video'
}

export const CatRevealStep = ({ onNext, devMediaType }: CatRevealStepProps) => {
	const { t } = useTranslation('CatInBag')
	const { soundStore } = useStore()

	useEffect(() => {
		soundStore.play('catInBag')
		return () => soundStore.stop()
	}, [soundStore])

	return (
		<div className={s.stepStack} style={{ position: 'relative' }}>
			{devMediaType && (
				<div
					className={s.devMediaBadge}
					style={{ top: 0, right: 0 }}
					title="Медиа-вопрос"
					data-testid="media-indicator"
				/>
			)}
			<DotLottieReact
				src={CatInBag}
				autoplay
				loop
				className={s.lottieAnim}
				renderConfig={{ devicePixelRatio: window.devicePixelRatio }}
			/>
			<div className={s.stepTitle}>{t('Кот в мешке!')}</div>
			<div className={s.stepSubtitle}>{t('Вам выпал особый вопрос с отдельной темой')}</div>
			<button className={s.primaryBtn} onClick={onNext}>
				{t('Выбрать получателя')}
			</button>
		</div>
	)
}
