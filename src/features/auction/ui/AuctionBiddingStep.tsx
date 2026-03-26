import { Button, Group, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Player } from 'shared/store/game/GameStore'
import s from './AuctionModal.module.scss'

interface AuctionBiddingStepProps {
	theme: string
	nominal: number
	activePlayer: Player
	winnerPlayer: Player | undefined
	currentBid: number
	selectedBet: number
	isVaBankActive: boolean
	maxAbleToBid: number
	minNextBid: number
	canMakeCustomBid: boolean
	canGoVaBank: boolean
	onSetSelectedBet: (v: number) => void
	onPass: () => void
	onBid: (amount: number, isVaBank: boolean) => void
}

export const AuctionBiddingStep = ({
	theme,
	nominal,
	activePlayer,
	winnerPlayer,
	currentBid,
	selectedBet,
	maxAbleToBid,
	minNextBid,
	canMakeCustomBid,
	canGoVaBank,
	onSetSelectedBet,
	onPass,
	onBid,
}: AuctionBiddingStepProps) => {
	const { t } = useTranslation('Auction')

	const handleDecrement = () => {
		const next = selectedBet - 100
		if (next >= minNextBid) onSetSelectedBet(next)
	}

	const handleIncrement = () => {
		const next = selectedBet + 100
		if (next <= maxAbleToBid) onSetSelectedBet(next)
	}

	return (
		<div className={s.biddingStep}>
			<Stack gap={4} align="center">
				<Text size="xl" fw={700} c="white">{t('Торги за вопрос')}</Text>
				<Text size="sm" c="dimmed">{theme} · {t('Номинал:')} {nominal}</Text>
			</Stack>

			<Stack align="center" gap="md" w="100%">
				<Group gap={8} align="center">
					<Text c="dimmed" size="sm">{t('Ход:')}</Text>
					<span className={s.turnDot} style={{ background: activePlayer.color }} />
					<Text fw={700} size="lg" c="white">{activePlayer.name}</Text>
				</Group>

				<div className={s.currentBidBlock}>
					{currentBid > 0 ? (
						<Stack gap={4} align="center">
							<Text size="xs" c="dimmed" tt="uppercase" style={{ letterSpacing: '0.08em' }}>
								{t('Текущая ставка:')}
							</Text>
							<div className={s.currentBidValue}>{currentBid}</div>
							{winnerPlayer && (
								<Text size="xs" c="dimmed">{winnerPlayer.name}</Text>
							)}
						</Stack>
					) : (
						<Text c="dimmed" size="sm">{t('Ставок ещё нет')}</Text>
					)}
				</div>

				{canMakeCustomBid && (
					<Group gap="md" align="center">
						<Button
							variant="default"
							radius="xl"
							size="md"
							onClick={handleDecrement}
							disabled={selectedBet - 100 < minNextBid}
							style={{ width: 44, height: 44, padding: 0, fontSize: 20 }}
						>
							−
						</Button>
						<Text fw={800} size="xl" c="yellow" style={{ minWidth: 80, textAlign: 'center' }}>
							{selectedBet}
						</Text>
						<Button
							variant="default"
							radius="xl"
							size="md"
							onClick={handleIncrement}
							disabled={selectedBet + 100 > maxAbleToBid}
							style={{ width: 44, height: 44, padding: 0, fontSize: 20 }}
						>
							+
						</Button>
					</Group>
				)}

				<Group gap="sm" justify="center" w="100%">
					<Button variant="default" radius="xl" size="lg" onClick={onPass}>
						{t('Пасую')}
					</Button>
					{canMakeCustomBid && (
						<Button color="yellow" radius="xl" size="lg" onClick={() => onBid(selectedBet, false)}>
							{selectedBet}
						</Button>
					)}
					{canGoVaBank && (
						<Button color="red" radius="xl" size="lg" onClick={() => onBid(maxAbleToBid, true)}>
							{t('Ва-банк')}
						</Button>
					)}
				</Group>

				{!canMakeCustomBid && !canGoVaBank && (
					<Text c="red" size="sm" ta="center">
						{t('Недостаточно очков для перебития. Только Пас.')}
					</Text>
				)}
			</Stack>
		</div>
	)
}
