import { ActionIcon, Modal, Text, Tooltip } from '@mantine/core'
import { Coins, Minus, Plus, ShoppingBag } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SHOP_ITEMS } from 'shared/const/shop'
import { useGameShop } from '../model/useGameShop'
import s from './GameShop.module.scss'
import { ShopItemCard } from './ShopItem'

export const GameShop = observer(() => {
	const [opened, setOpened] = useState(false)
	const {
		players,
		selectedPlayerId,
		setSelectedPlayerId,
		handleBuy,
		getPlayerById,
		isDevMode,
		adjustCoins
	} = useGameShop()
	const { t } = useTranslation('GameShop')

	return (
		<>
			<Tooltip label={t('Магазин')}>
				<ActionIcon
					variant="default"
					size="xl"
					radius="xl"
					className={s.shopButton}
					onClick={() => setOpened(true)}
					data-testid="shop-button"
				>
					<ShoppingBag size={28} />
				</ActionIcon>
			</Tooltip>

			<Modal
				opened={opened}
				onClose={() => setOpened(false)}
				title={<span className={s.modalTitle}>{t('Магазин')}</span>}
				centered
				size="lg"
				classNames={{ content: s.modalContent, header: s.modalHeader, body: s.modalBody }}
				data-testid="shop-modal"
			>
				<div className={s.playerSelector}>
					<Text size="md" c="white">{t('Покупатель:')}</Text>
					<div className={s.avatars}>
						{players.map(p => (
							<div
								key={p.id}
								className={`${s.playerOption} ${selectedPlayerId === p.id ? s.active : ''}`}
								onClick={() => setSelectedPlayerId(p.id)}
								data-testid={`player-option-${p.id}`}
							>
								<div className={s.playerAvatar}>{p.avatar || `P${p.id}`}</div>
								<div className={s.playerInfo}>
									<span className={s.playerName}>{p.name}</span>
									<span className={s.playerCoins} data-testid={`player-coins-${p.id}`}>
										<Coins size={14} style={{ marginRight: 4 }} />
										{isDevMode && (
											<ActionIcon size="xs" variant="subtle" color="red" onClick={(e) => { e.stopPropagation(); adjustCoins(p.id, -10) }} mx={2}>
												<Minus size={12} />
											</ActionIcon>
										)}
										{p.coins}
										{isDevMode && (
											<ActionIcon size="xs" variant="subtle" color="green" onClick={(e) => { e.stopPropagation(); adjustCoins(p.id, 10) }} mx={2}>
												<Plus size={12} />
											</ActionIcon>
										)}
									</span>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className={s.shopGrid}>
					{SHOP_ITEMS.map(item => (
						<ShopItemCard
							key={item.id}
							item={item}
							selectedPlayer={getPlayerById(selectedPlayerId)}
							onBuy={handleBuy}
						/>
					))}
				</div>
			</Modal>
		</>
	)
})
