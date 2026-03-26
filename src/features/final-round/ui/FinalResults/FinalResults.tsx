import { Button, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { GlowCard } from 'shared/ui/GlowCard'
import type { PlayerScoreInfo } from '../../model/types'
import { FinalPodium } from './FinalPodium'
import s from './FinalResults.module.scss'
import { FinalScoreboard } from './FinalScoreboard'

interface FinalResultsProps {
	sortedPlayers: PlayerScoreInfo[]
	onFinishGame: () => void
}

export const FinalResults = (props: FinalResultsProps) => {
	const { sortedPlayers, onFinishGame } = props
	const { t } = useTranslation('FinalRound')
	const top3 = sortedPlayers.slice(0, 3)

	return (
		<GlowCard className={s.resultsStep}>
			<Title order={3} ta="center" mb="lg" className={s.winnerTitle}>
				{t('ИГРА ЗАВЕРШЕНА')}
			</Title>

			<FinalPodium top3={top3} />

			<Title order={4} ta="center" mt="xl" mb="md">{t('Итоговая таблица')}</Title>

			<FinalScoreboard sortedPlayers={sortedPlayers} />

			<Button fullWidth h={44} radius={40} mt="xl" onClick={onFinishGame} color="yellow">
				{t('Завершить и выйти в меню')}
			</Button>
		</GlowCard>
	)
}
