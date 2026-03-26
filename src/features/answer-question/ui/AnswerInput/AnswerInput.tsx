import { ActionIcon, Button, Group, Portal, TextInput } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { Mic, MicOff } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import { RefObject, useState } from 'react'
import { useTranslation } from 'react-i18next'
import classNames from 'shared/library/ClassNames/classNames'
import { useSpeechRecognition } from '../../model/useSpeechRecognition'
import { validateAnswer } from '../../model/validateAnswer'
import s from './AnswerInput.module.scss'

interface AnswerInputProps {
	className?: string
	correctAnswer: string
	onSubmit: (isCorrect: boolean) => void
	disabled?: boolean
	inputRef?: RefObject<HTMLInputElement | null>
}

export const AnswerInput = observer((props: AnswerInputProps) => {
	const { className, correctAnswer, onSubmit, disabled = false, inputRef } = props
	const [answer, setAnswer] = useState('')
	const { t } = useTranslation()
	const { gameSessionStore } = useStore()

	const { isListening, recognition, toggleListening } = useSpeechRecognition({
		onResult: (transcript) => setAnswer(transcript)
	})

	const handleSubmit = () => {
		if (!answer.trim()) return
		const isCorrect = validateAnswer(answer, correctAnswer)
		onSubmit(isCorrect)
		setAnswer('')
	}

	return (
		<Group className={classNames(s.AnswerInput, {}, [className])} gap="sm">
			{gameSessionStore.isDevMode && gameSessionStore.devOptions.answerHint && (
				<Portal>
					<div className={s.devAnswer}>[Dev] Ответ: {correctAnswer}</div>
				</Portal>
			)}
			<TextInput
				ref={inputRef}
				flex={1}
				value={answer}
				onChange={(e) => setAnswer(e.target.value)}
				onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
				placeholder="Введите ответ..."
				disabled={disabled}
				size="lg"
				leftSection={
					recognition ? (
						<ActionIcon
							variant={isListening ? 'filled' : 'subtle'}
							color={isListening ? 'red' : 'gray'}
							onClick={toggleListening}
							disabled={disabled}
							data-testid="voice-btn"
						>
							{isListening ? <MicOff size={18} /> : <Mic size={18} />}
						</ActionIcon>
					) : null
				}
				data-testid="answer-input"
			/>
			<Button
				onClick={handleSubmit}
				disabled={disabled || !answer.trim()}
				size="lg"
				variant="filled"
				color="yellow"
				data-testid="answer-submit-btn"
			>
				{t('Ответить')}
			</Button>
		</Group>
	)
})
