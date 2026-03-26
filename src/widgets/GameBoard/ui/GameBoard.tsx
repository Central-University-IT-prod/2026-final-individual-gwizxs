import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { QuestionGridItem } from 'entities/question'
import { observer } from 'mobx-react-lite'
import classNames from 'shared/library/ClassNames/classNames'
import s from './GameBoard.module.scss'

interface GameBoardProps {
	className?: string
	onSelectQuestion: (themeIndex: number, priceIndex: number) => void
}

export const GameBoard = observer(({ className, onSelectQuestion }: GameBoardProps) => {
	const { gameBoardStore, gameSessionStore } = useStore()
	const { themes, prices } = gameBoardStore

	return (
		<section className={classNames(s.GameBoard, {}, [className])}>
			<div className={s.priceRow}>
				<div className={s.themeNameSpacer} />
				{prices.map((price) => (
					<div key={price} className={s.priceHeader}>{price}</div>
				))}
			</div>

			{themes.map((theme, themeIndex) => (
				<div key={theme.name} className={s.themeRow}>
					<div className={s.themeName}>{theme.name}</div>
					{theme.questions.map((question, priceIndex) => {
						const devHighlightType = (gameSessionStore.isDevMode && gameSessionStore.devOptions.questionBadges && question.type !== 'normal') ? question.type : undefined
						const devMediaType = (gameSessionStore.isDevMode && gameSessionStore.devOptions.questionBadges) ? question.mediaType : undefined
						return (
							<QuestionGridItem
								key={question.id}
								price={prices[priceIndex]}
								isAnswered={gameBoardStore.isCellAnswered(themeIndex, priceIndex)}
								devHighlightType={devHighlightType}
								devMediaType={devMediaType}
								onClick={() => onSelectQuestion(themeIndex, priceIndex)}
							/>
						)
					})}
				</div>
			))}
		</section>
	)
})
