import { Check } from 'lucide-react'
import classNames from 'shared/library/ClassNames/classNames'
import s from './QuestionGridItem.module.scss'

interface QuestionGridItemProps {
	className?: string
	price: number
	isAnswered: boolean
	devHighlightType?: 'cat' | 'auction'
	devMediaType?: 'image' | 'video'
	onClick: () => void
}

export const QuestionGridItem = (props: QuestionGridItemProps) => {
	const { className, price, isAnswered, devHighlightType, devMediaType, onClick } = props

	return (
		<div
			className={classNames(s.QuestionGridItem, {
				[s.answered]: isAnswered,
				[s.catHighlight]: devHighlightType === 'cat',
				[s.auctionHighlight]: devHighlightType === 'auction',
				[s.mediaHighlight]: !!devMediaType && !devHighlightType,
			}, [className])}
			onClick={isAnswered ? undefined : onClick}
		>
			{devMediaType && !isAnswered && (
				<div className={s.devMediaBadge} title={`Вопрос содержит медиа: ${devMediaType}`} />
			)}
			{isAnswered
				? (
					<div className={s.answeredMark}>
						<Check size={16} strokeWidth={2.5} color="rgba(255,255,255,0.4)" />
					</div>
				)
				: <span className={s.price}>{price}</span>
			}
		</div>
	)
}
