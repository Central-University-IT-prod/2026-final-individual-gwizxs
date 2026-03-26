import { ActionIcon, CloseButton, Group, Paper, Stack, Text } from '@mantine/core'
import { QuestionCard } from 'entities/question'
import { AnswerInput, BuzzerButton, QuestionTimer } from 'features/answer-question'
import { Volume2, VolumeX } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import classNames from 'shared/library/ClassNames/classNames'
import { AnswerFeedbackModal } from 'widgets/AnswerFeedbackModal'
import { useActiveQuestion } from '../model/useActiveQuestion'
import { useQuestionTTS } from '../model/useQuestionTTS'
import s from './ActiveQuestion.module.scss'

interface ActiveQuestionProps {
	className?: string
	onClose: () => void
	onAnswerSubmit: (isCorrect: boolean) => void
}

export const ActiveQuestion = observer(({ className, onClose, onAnswerSubmit }: ActiveQuestionProps) => {
	const {
		currentQuestion,
		buzzerState,
		buzzerPlayer,
		timerSeconds,
		isTimerRunning,
		players,
		inputRef,
		feedback,
		feedbackPlayer,
		gameQuestionStore,
		gameSessionStore,
		handleAnswer,
		handleFeedbackContinue,
	} = useActiveQuestion({ onAnswerSubmit })
	const { t } = useTranslation('ActiveQuestion')

	const { isPlaying, handleSpeak, stopSpeaking } = useQuestionTTS(currentQuestion?.text || '')

	if (!currentQuestion) return null

	return (
		<article className={classNames(s.ActiveQuestion, {}, [className])}>
			<div className={s.overlay} />
			<Stack className={s.content} gap="lg">
				<QuestionTimer seconds={timerSeconds} />
				<Group justify="space-between">
					<ActionIcon
						size="xl"
						variant="light"
						color={isPlaying ? 'red' : 'blue'}
						onClick={handleSpeak}
						title="Озвучить вопрос"
					>
						{isPlaying ? <VolumeX size={24} /> : <Volume2 size={24} />}
					</ActionIcon>
					<CloseButton size="xl" data-testid="close-question-btn" onClick={() => {
						stopSpeaking()
						onClose()
					}} />
				</Group>

				<QuestionCard
					questionText={currentQuestion.text}
					theme={currentQuestion.theme}
					price={currentQuestion.price}
					mediaType={currentQuestion.mediaType}
					mediaUrl={currentQuestion.mediaUrl}
				/>

				<div className={s.controls}>
					{!buzzerState && isTimerRunning && !feedback && (
						<Paper className={s.buzzerSection} p="xl">
							<Text size="md" fw={600} c="dimmed" mb="md" ta="center">
								{t('Нажмите свою клавишу:')}
							</Text>
							<Group gap="sm" justify="center">
								{players.map((player) => (
									<BuzzerButton
										key={player.id}
										playerId={player.id}
										playerKey={player.key}
										playerName={player.name}
										disabled={gameQuestionStore.hasAttempted(player.id)}
										onPress={(id) => gameQuestionStore.pressBuzzer(id)}
									/>
								))}
							</Group>
						</Paper>
					)}

					{buzzerState && buzzerPlayer && !feedback && (
						<Paper className={s.answerSection} p="xl">
							<Text size="lg" fw={600} mb="md" ta="center">
								{t('Отвечает:')} <Text span c={buzzerPlayer.color} fw={700}>{buzzerPlayer.name}</Text>
							</Text>
							<AnswerInput
								inputRef={inputRef}
								correctAnswer={currentQuestion.answer}
								onSubmit={handleAnswer}
							/>
						</Paper>
					)}
				</div>
			</Stack>

			{feedback && feedbackPlayer && (
				<AnswerFeedbackModal
					isCorrect={feedback.isCorrect}
					correctAnswer={currentQuestion.answer}
					player={feedbackPlayer}
					price={currentQuestion.price}
					theme={currentQuestion.theme}
					originalTotalScore={gameSessionStore.getPlayerScore(feedback.playerId)}
					onContinue={handleFeedbackContinue}
				/>
			)}
		</article>
	)
})
