import { observer } from 'mobx-react-lite'
import { Player } from 'shared/store/game/GameStore'
import { useAuctionBidding } from '../model/useAuctionBidding'
import { AuctionBiddingStep } from './AuctionBiddingStep'
import { AuctionFeedbackStep } from './AuctionFeedbackStep'
import s from './AuctionModal.module.scss'
import { AuctionQuestionStep } from './AuctionQuestionStep'
import { AuctionRevealStep } from './AuctionRevealStep'

interface AuctionModalProps {
	players: Player[]
	currentPlayerId: number
	theme: string
	nominal: number
	currentQuestion: { text: string; answer: string; mediaType?: string }
	onConfirm: (playerId: number, bet: number, isCorrect: boolean) => void
	getScore: (playerId: number) => number
}

export const AuctionModal = observer((props: AuctionModalProps) => {
	const {
		step,
		activePlayer,
		winnerPlayer,
		currentBid,
		selectedBet,
		setSelectedBet,
		isCorrect,
		isVaBankActive,
		maxAbleToBid,
		minNextBid,
		canMakeCustomBid,
		canGoVaBank,
		newScore,
		coinsEarned,
		inputRef,
		currentQuestion,
		startBidding,
		handlePass,
		handleBid,
		handleAnswer,
		handleFeedbackEnd,
	} = useAuctionBidding(props)

	return (
		<div className={s.overlay}>
			<article className={s.content}>
				{step === 'reveal' && (
					<AuctionRevealStep nominal={props.nominal} onStart={startBidding} devMediaType={props.currentQuestion.mediaType as 'image' | 'video' | undefined} />
				)}
				{step === 'bidding' && activePlayer && (
					<AuctionBiddingStep
						theme={props.theme}
						nominal={props.nominal}
						activePlayer={activePlayer}
						winnerPlayer={winnerPlayer}
						currentBid={currentBid}
						selectedBet={selectedBet}
						isVaBankActive={isVaBankActive}
						maxAbleToBid={maxAbleToBid}
						minNextBid={minNextBid}
						canMakeCustomBid={canMakeCustomBid}
						canGoVaBank={canGoVaBank}
						onSetSelectedBet={setSelectedBet}
						onPass={handlePass}
						onBid={handleBid}
					/>
				)}
				{step === 'question' && winnerPlayer && (
					<AuctionQuestionStep
						theme={props.theme}
						bid={currentBid}
						winner={winnerPlayer}
						questionText={currentQuestion.text}
						correctAnswer={currentQuestion.answer}
						inputRef={inputRef}
						onSubmit={handleAnswer}
					/>
				)}
				{step === 'feedback' && winnerPlayer && isCorrect !== null && (
					<AuctionFeedbackStep
						isCorrect={isCorrect}
						bid={currentBid}
						winnerName={winnerPlayer.name}
						newScore={newScore}
						coinsEarned={coinsEarned}
						onContinue={handleFeedbackEnd}
					/>
				)}
			</article>
		</div>
	)
})
