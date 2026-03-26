import { Checkbox } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import s from './GameSettings.module.scss'

const DEV_OPTIONS = [
	['scoreEditing', 'devScoreEditing', 'devScoreEditingDesc'],
	['skipRound', 'devSkipRound', 'devSkipRoundDesc'],
	['questionBadges', 'devQuestionBadges', 'devQuestionBadgesDesc'],
	['answerHint', 'devAnswerHint', 'devAnswerHintDesc'],
	['coinEditing', 'devCoinEditing', 'devCoinEditingDesc'],
] as const

export const DevOptions = observer(() => {
	const { gameSessionStore } = useStore()
	const { t } = useTranslation('GameSettings')

	const devOptions = gameSessionStore.devOptions

	return (
		<div className={s.devSubSection}>
			{DEV_OPTIONS.map(([key, i18nKey, i18nDesc]) => (
				<Checkbox
					key={key}
					label={t(i18nKey)}
					description={t(i18nDesc)}
					checked={devOptions[key]}
					onChange={() => gameSessionStore.toggleDevOption(key)}
					color="red"
					size="sm"
					classNames={{ root: s.devCheckbox, label: s.devLabel, description: s.devDesc }}
					data-testid={`dev-${key}`}
				/>
			))}
		</div>
	)
})
