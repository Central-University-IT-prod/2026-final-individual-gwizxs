import { AnswerInput } from 'features/answer-question'
import { RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import s from './CatInBagModal.module.scss'

interface CatQuestionStepProps {
	theme: string
	bet: number
	playerName: string
	questionText: string
	correctAnswer: string
	inputRef: RefObject<HTMLInputElement | null>
	onSubmit: (isCorrect: boolean) => void
}

export const CatQuestionStep = ({
	theme,
	bet,
	playerName,
	questionText,
	correctAnswer,
	inputRef,
	onSubmit,
}: CatQuestionStepProps) => {
	const { t } = useTranslation('CatInBag')
	return (
		<div className={s.stepStackLeft}>
			<div className={s.stepMeta}>
				<span className={s.stepMetaItem}>
					{t('Тема:')} <span className={s.stepMetaWhite}>{theme}</span>
				</span>
				<span className={s.stepMetaItem}>
					{t('Ставка:')} <span className={s.stepMetaAccent}>{bet}</span>
				</span>
			</div>
			<div className={s.stepQuestion}>{questionText}</div>
			<div className={s.stepSubtitle}>
				{t('Отвечает:')} <span className={s.stepMetaAccent}>{playerName}</span>
			</div>
			<AnswerInput
				inputRef={inputRef}
				correctAnswer={correctAnswer}
				onSubmit={onSubmit}
			/>
		</div>
	)
}
