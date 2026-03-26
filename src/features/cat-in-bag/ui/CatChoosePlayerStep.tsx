import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import { Player } from 'shared/store/game/GameStore'
import s from './CatInBagModal.module.scss'

interface CatChoosePlayerStepProps {
	theme: string
	otherPlayers: Player[]
	onSelect: (playerId: number) => void
	onClose: () => void
}

export const CatChoosePlayerStep = observer((props: CatChoosePlayerStepProps) => {
	const { theme, otherPlayers, onSelect, onClose } = props
	const { t } = useTranslation('CatInBag')
	return (
		<div className={s.stepStackLeft}>
			<div className={s.stepTitle}>{t('Кому передать вопрос?')}</div>
			<div className={s.stepSubtitle}>
				{t('Тема:')} <span className={s.stepSubtitleAccent}>{theme}</span>
			</div>
			<div className={s.btnGroup} style={{ flexDirection: 'column', marginTop: 'var(--spacing-8)' }}>
				{otherPlayers.map((player) => (
					<button
						key={player.id}
						className={s.outlineBtn}
						style={{ width: '100%' }}
						onClick={() => onSelect(player.id)}
					>
						{player.name}
					</button>
				))}
			</div>
			<button className={s.ghostBtn} onClick={onClose}>
				{t('Закрыть')}
			</button>
		</div>
	)
})
