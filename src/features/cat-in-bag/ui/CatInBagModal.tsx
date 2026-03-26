import { observer } from 'mobx-react-lite'
import { Player } from 'shared/store/game/GameStore'
import { useCatInBag } from '../model/useCatInBag'
import { CatChooseBetStep } from './CatChooseBetStep'
import { CatChoosePlayerStep } from './CatChoosePlayerStep'
import { CatFeedbackStep } from './CatFeedbackStep'
import s from './CatInBagModal.module.scss'
import { CatQuestionStep } from './CatQuestionStep'
import { CatRevealStep } from './CatRevealStep'

interface CatInBagModalProps {
	players: Player[]
	currentPlayerId: number
	theme: string
	nominal: number
	round: 1 | 2
	currentQuestion: { text: string; answer: string; mediaType?: string }
	onConfirm: (playerId: number, bet: number, isCorrect: boolean) => void
	onClose: () => void
	getScore: (playerId: number) => number
}

export const CatInBagModal = observer((props: CatInBagModalProps) => {
	const {
		step,
		setStep,
		otherPlayers,
		selectedPlayer,
		selectedBet,
		betOptions,
		isCorrect,
		coinsEarned,
		newScore,
		inputRef,
		currentQuestion,
		handleSelectPlayer,
		handleSelectBet,
		handleAnswer,
		handleFeedbackEnd,
	} = useCatInBag(props)

	return (
		<div className={s.catOverlay}>
			<article className={s.catContent}>
				{step === 'reveal' && (
					<CatRevealStep onNext={() => setStep('choose-player')} devMediaType={props.currentQuestion.mediaType as 'image' | 'video' | undefined} />
				)}
				{step === 'choose-player' && (
					<CatChoosePlayerStep
						theme={props.theme}
						otherPlayers={otherPlayers}
						onSelect={handleSelectPlayer}
						onClose={props.onClose}
					/>
				)}
				{step === 'choose-bet' && selectedPlayer && (
					<CatChooseBetStep
						theme={props.theme}
						playerName={selectedPlayer.name}
						betOptions={betOptions}
						onSelect={handleSelectBet}
					/>
				)}
				{step === 'question' && selectedPlayer && selectedBet !== null && (
					<CatQuestionStep
						theme={props.theme}
						bet={selectedBet}
						playerName={selectedPlayer.name}
						questionText={currentQuestion.text}
						correctAnswer={currentQuestion.answer}
						inputRef={inputRef}
						onSubmit={handleAnswer}
					/>
				)}
				{step === 'feedback' && selectedPlayer && selectedBet !== null && isCorrect !== null && (
					<CatFeedbackStep
						isCorrect={isCorrect}
						bet={selectedBet}
						playerName={selectedPlayer.name}
						newScore={newScore}
						coinsEarned={coinsEarned}
						onContinue={handleFeedbackEnd}
					/>
				)}
			</article>
		</div>
	)
})
