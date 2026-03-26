import { FinalAnswerStep, FinalBetStep, FinalGroupReadyStep, FinalResults, FinalRevealStep } from 'features/final-round'
import { observer } from 'mobx-react-lite'
import { useFinalRound } from 'pages/FinalRoundPage/model/useFinalRound'
import { Page } from 'widgets/Page'
import s from './FinalRoundPage.module.scss'

export const FinalRoundPage = observer(() => {
	const {
		eligiblePlayers,
		currentPlayer,
		finalPhase,
		finalBets,
		finalAnswers,
		finalReadyPlayers,
		question,
		getPlayerScore,
		getSortedPlayersInfo,
		handlePlayerReady,
		handleBetConfirm,
		handleAnswerConfirm,
		handlePlayerEvaluated,
		handleFinishReveal,
		handleFinishGame,
	} = useFinalRound()

	const renderPhase = () => {
		if (eligiblePlayers.length === 0) {
			return (
				<FinalResults
					sortedPlayers={getSortedPlayersInfo()}
					onFinishGame={handleFinishGame}
				/>
			)
		}

		switch (finalPhase) {
			case 'ready':
				return (
					<FinalGroupReadyStep
						players={eligiblePlayers}
						readyPlayerIds={finalReadyPlayers}
						onPlayerReady={handlePlayerReady}
					/>
				)

			case 'bets':
				return currentPlayer ? (
					<FinalBetStep
						key={currentPlayer.id}
						player={currentPlayer}
						maxBet={getPlayerScore(currentPlayer.id)}
						onConfirm={handleBetConfirm}
					/>
				) : null

			case 'answers':
				return currentPlayer ? (
					<FinalAnswerStep
						key={currentPlayer.id}
						player={currentPlayer}
						questionText={question.text}
						theme={question.theme}
						onConfirm={handleAnswerConfirm}
					/>
				) : null

			case 'reveal':
				return (
					<FinalRevealStep
						eligiblePlayers={eligiblePlayers}
						finalBets={finalBets}
						finalAnswers={finalAnswers}
						questionAnswer={question.answer}
						onPlayerEvaluated={handlePlayerEvaluated}
						onFinish={handleFinishReveal}
					/>
				)

			case 'results':
				return (
					<FinalResults
						sortedPlayers={getSortedPlayersInfo()}
						onFinishGame={handleFinishGame}
					/>
				)

			default:
				return null
		}
	}

	return (
		<Page className={s.FinalRoundPage}>
			{renderPhase()}
		</Page>
	)
})

export default FinalRoundPage
