import { QuestionGridItem } from "entities/question"
import { Theme } from "shared/store/game/GameBoardStore"
import s from "./GameBoard.module.scss"

export const GameRows = ({themes, prices, onSelectQuestion, isCellAnswered}: {themes: Theme[], prices: number[], onSelectQuestion: (themeIndex: number, priceIndex: number) => void, isCellAnswered: (themeIndex: number, priceIndex: number) => boolean}) => {
	return (
		themes.map((theme, themeIndex) => (
			<>
				<div key={`theme-${themeIndex}`} className={s.themeName}>
					{theme.name}
				</div>
				{prices.map((price, priceIndex) => (
					<QuestionGridItem
						key={`${themeIndex}-${priceIndex}`}
						price={price}
						isAnswered={isCellAnswered(themeIndex, priceIndex)}
						onClick={() => onSelectQuestion(themeIndex, priceIndex)}
					/>
				))}
			</>
		))
	)
}