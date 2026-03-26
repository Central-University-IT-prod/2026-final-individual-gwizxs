import { Button, Stack, Text } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import s from './AuctionModal.module.scss'

interface AuctionRevealStepProps {
	nominal: number
	onStart: () => void
	devMediaType?: 'image' | 'video'
}

export const AuctionRevealStep = ({ nominal, onStart, devMediaType }: AuctionRevealStepProps) => {
	const { t } = useTranslation('Auction')
	const { soundStore } = useStore()

	useEffect(() => {
		soundStore.play('auction')
		return () => soundStore.stop()
	}, [soundStore])

	return (
		<Stack align="center" gap="md" pos="relative">
			{devMediaType && (
				<div
					className={s.devMediaBadge}
					style={{ top: 0, right: 0 }}
					title="Медиа-вопрос"
					data-testid="media-indicator"
				/>
			)}
			<div className={s.revealTitle}>{t('АУКЦИОН!')}</div>
			<Text c="dimmed" ta="center" size="md">
				{t('Вопрос достанется тому, кто больше поставит')}
			</Text>
			<div className={s.nominalBadge}>
				{t('Номинал:')} {nominal}
			</div>
			<Button color="yellow" size="xl" radius="xl" onClick={onStart} mt="sm">
				{t('Начать торги')}
			</Button>
		</Stack>
	)
}
