import { Button, Stack, Text } from '@mantine/core'
import classNames from 'shared/library/ClassNames/classNames'
import s from './BuzzerButton.module.scss'

interface BuzzerButtonProps {
	className?: string
	playerKey: string
	playerName: string
	playerId: number
	disabled?: boolean
	onPress: (playerId: number) => void
}

export const BuzzerButton = ({
	className,
	playerKey,
	playerName,
	playerId,
	disabled = false,
	onPress,
}: BuzzerButtonProps) => (
	<Button
		className={classNames(s.BuzzerButton, { [s.disabled]: disabled }, [className])}
		onClick={() => onPress(playerId)}
		disabled={disabled}
		variant="outline"
		color="yellow"
		h={72}
		px="xl"
	>
		<Stack gap={2} align="center">
			<Text fw={700} size="lg">[{playerKey}]</Text>
			<Text size="xs" c={disabled ? 'dimmed' : 'yellow'}>{playerName}</Text>
		</Stack>
	</Button>
)
