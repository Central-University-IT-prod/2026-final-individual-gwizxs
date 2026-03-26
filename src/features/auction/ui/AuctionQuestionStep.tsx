import { Group, Stack, Text } from '@mantine/core'
import { AnswerInput } from 'features/answer-question'
import { observer } from 'mobx-react-lite'
import { RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { Player } from 'shared/store/game/GameStore'
import s from './AuctionModal.module.scss'

interface AuctionQuestionStepProps {
	theme: string
	bid: number
	winner: Player
	questionText: string
	correctAnswer: string
	inputRef: RefObject<HTMLInputElement | null>
	onSubmit: (isCorrect: boolean) => void
}

export const AuctionQuestionStep = observer((props: AuctionQuestionStepProps) => {
	const { theme, bid, winner, questionText, correctAnswer, inputRef, onSubmit } = props
	const { t } = useTranslation('Auction')
	return (
		<Stack gap="md" w="100%">
			<Group justify="space-between">
				<div className={s.themeBadge}>{theme}</div>
				<div className={s.bidBadge}>{t('Аукцион:')} {bid}</div>
			</Group>

			<Text size="xl" fw={700} ta="center" className={s.questionText}>
				{questionText}
			</Text>

			<Group gap={8} justify="center">
				<Text c="dimmed" size="sm">{t('Отвечает:')}</Text>
				<span className={s.answerPlayerDot} style={{ background: winner.color }} />
				<Text fw={700} size="sm" c="white">{winner.name}</Text>
			</Group>

			<AnswerInput
				inputRef={inputRef}
				correctAnswer={correctAnswer}
				onSubmit={onSubmit}
			/>
		</Stack>
	)
})
