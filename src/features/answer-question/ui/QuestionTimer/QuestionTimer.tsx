import { Group, Progress, Stack, Text } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import classNames from 'shared/library/ClassNames/classNames'
import s from './QuestionTimer.module.scss'

interface QuestionTimerProps {
	className?: string
	seconds: number
	totalSeconds?: number
}

export const QuestionTimer = ({ className, seconds, totalSeconds = 30 }: QuestionTimerProps) => {
	const percentage = Math.max(0, (seconds / totalSeconds) * 100)
	const isLowTime = seconds <= 10
	const color = isLowTime ? 'red' : 'yellow'
	const { t } = useTranslation()
	const { soundStore } = useStore()
	const timeLeftPlayed = useRef(false)

	useEffect(() => {
		if (seconds === 3 && !timeLeftPlayed.current) {
			timeLeftPlayed.current = true
			soundStore.play('timeLeft')
		}
		if (seconds > 3) {
			timeLeftPlayed.current = false
		}
	}, [seconds, soundStore])

	return (
		<Stack
			gap={6}
			className={classNames(s.QuestionTimer, { [s.lowTime]: isLowTime }, [className])}
		>
			<Group justify="space-between" align="center">
				<Text size="xs" c="dimmed" tt="uppercase" style={{ letterSpacing: 1 }}>
					{t('Время')}
				</Text>
				<Text fw={700} size="lg" c={isLowTime ? 'red' : 'yellow'}>
					{seconds}с
				</Text>
			</Group>
			<Progress
				value={percentage}
				color={color}
				size="xl"
				radius="xl"
				className={s.bar}
				animated={seconds > 0}
			/>
		</Stack>
	)
}
