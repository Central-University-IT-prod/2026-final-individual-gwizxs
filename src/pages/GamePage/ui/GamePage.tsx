import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { AuctionModal } from 'features/auction'
import { CatInBagModal } from 'features/cat-in-bag'
import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'

import classNames from 'shared/library/ClassNames/classNames'
import { ActiveQuestion } from 'widgets/ActiveQuestion'
import { GameBoard } from 'widgets/GameBoard'
import { GameHeader } from 'widgets/GameHeader'
import { Page } from 'widgets/Page'
import { RoundResults } from 'widgets/RoundResults'
import { useGameFlow } from '../model/useGameFlow'
import s from './GamePage.module.scss'

interface GamePageProps {
	className?: string
}

export const GamePage = observer((props: GamePageProps) => {
	const { className } = props
	const { gameSessionStore, gameQuestionStore, gameStore } = useStore()
	const { selectQuestion, confirmCatInBag, confirmAuction, submitAnswer, closeQuestion, switchToRound2 } = useGameFlow()
	const { t } = useTranslation('GamePage')

	const q = gameQuestionStore.currentQuestion

	const isCatPending = q?.type === 'cat'
	const isAuctionPending = q?.type === 'auction'
	const showNormalQuestion = !!q && !isCatPending && !isAuctionPending

	return (
		<Page className={classNames(s.GamePage, {}, [className])}>
			<GameHeader />
			<GameBoard onSelectQuestion={selectQuestion} />

			<RoundResults onNextRound={switchToRound2} />

			{isCatPending && q && (
				<CatInBagModal
					players={gameStore.players}
					currentPlayerId={gameSessionStore.currentPlayerTurn}
					theme={q.catTheme || t('Неизвестная тема')}
					nominal={q.price}
					round={gameSessionStore.round as 1 | 2}
					currentQuestion={{ text: q.text, answer: q.answer, mediaType: q.mediaType }}
					onConfirm={confirmCatInBag}
					onClose={closeQuestion}
					getScore={gameSessionStore.getPlayerScore}
				/>
			)}

			{isAuctionPending && q && (
				<AuctionModal
					players={gameStore.players}
					currentPlayerId={gameSessionStore.currentPlayerTurn}
					theme={q.theme}
					nominal={q.price}
					currentQuestion={{ text: q.text, answer: q.answer, mediaType: q.mediaType }}
					onConfirm={confirmAuction}
					getScore={gameSessionStore.getPlayerScore}
				/>
			)}

			{showNormalQuestion && (
				<ActiveQuestion
					onClose={closeQuestion}
					onAnswerSubmit={submitAnswer}
				/>
			)}
		</Page>
	)
})

export default GamePage