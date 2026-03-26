import { notifications } from '@mantine/notifications'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export const useGameShop = () => {
	const { gameStore, gameSessionStore } = useStore()
	const { t } = useTranslation('GameShop')
	const [selectedPlayerId, setSelectedPlayerId] = useState<number>(1)

	const getPlayerById = (id: number) => gameStore.players.find(p => p.id === id)
	const selectedPlayer = getPlayerById(selectedPlayerId)

	const handleBuy = (itemId: string, price: number) => {
		if (!selectedPlayer) return
		if (selectedPlayer.coins >= price && !selectedPlayer.inventory?.includes(itemId)) {
			gameStore.updatePlayerCoins(selectedPlayer.id, selectedPlayer.coins - price)
			gameStore.addToInventory(selectedPlayer.id, itemId)

			notifications.show({
				title: t('Успешно'),
				message: t('Применено'),
				color: 'green',
				autoClose: 2000,
			})
		}
	}

	const adjustCoins = (id: number, delta: number) => {
		const p = getPlayerById(id)
		if (p) {
			gameStore.updatePlayerCoins(id, Math.max(0, p.coins + delta))
		}
	}

	return {
		players: gameStore.players,
		selectedPlayerId,
		setSelectedPlayerId,
		handleBuy,
		getPlayerById,
		isDevMode: gameSessionStore.isDevMode && gameSessionStore.devOptions.coinEditing,
		adjustCoins
	}
}
