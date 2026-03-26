import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import s from './CatInBagModal.module.scss'

interface CatChooseBetStepProps {
	theme: string
	playerName: string
	betOptions: number[]
	onSelect: (bet: number) => void
}

export const CatChooseBetStep = observer((props: CatChooseBetStepProps) => {
	const { theme, playerName, betOptions, onSelect } = props
	const { t } = useTranslation('CatInBag')
	return (
		<div className={s.stepStack}>
			<div className={s.stepTitle}>{t('Ставка')}</div>
			<div className={s.stepSubtitle}>
				{t('Тема:')} <span className={s.stepSubtitleAccent}>{theme}</span>
			</div>
			<div className={s.stepSubtitle}>
				{t('Отвечает:')} <span className={s.stepMetaAccent}>{playerName}</span>
			</div>
			<div className={s.btnGroup}>
				{betOptions.map((bet) => (
					<button
						key={bet}
						className={s.outlineBtn}
						onClick={() => onSelect(bet)}
					>
						{bet}
					</button>
				))}
			</div>
		</div>
	)
})
