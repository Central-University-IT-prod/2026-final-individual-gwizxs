import { Button } from '@mantine/core'
import { Coins } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PlayerColor } from 'shared/const/game'
import { ShopItem } from 'shared/const/shop'
import { getColorVar } from 'shared/library/utils/colorUtils'
import { Player } from 'shared/store/game/GameStore'
import s from './GameShop.module.scss'

interface ShopItemCardProps {
	item: ShopItem
	selectedPlayer?: Player
	onBuy: (itemId: string, price: number) => void
}

export const ShopItemCard = ({ item, selectedPlayer, onBuy }: ShopItemCardProps) => {
	const { t } = useTranslation('GameShop')
	const isOwned = selectedPlayer?.inventory?.includes(item.id) ?? false
	const canAfford = (selectedPlayer?.coins || 0) >= item.price

	return (
		<div className={s.shopItem} data-testid={`shop-item-${item.id}`}>
			<div className={s.itemPreview}>
				{item.type === 'color' && (
					<div
						className={s.colorPreview}
						style={{
							background: getColorVar(item.value as PlayerColor)
						}}
					/>
				)}
				{(item.type === 'frame' || item.type === 'accessory') && (
					<div className={s.framePreviewContainer}>
						<div
							className={s.frameDemo}
							data-frame={item.value}
						/>
					</div>
				)}
				{isOwned && <div className={s.ownedBadge}>{t('Куплено')}</div>}
			</div>
			<div className={s.itemInfo}>
				<span className={s.itemName}>{item.name}</span>
				<span className={s.itemPrice}>
					<Coins size={14} style={{ marginRight: 2 }} />
					{item.price}
				</span>
			</div>
			<Button
				size="xs"
				color={isOwned ? 'gray' : !canAfford ? 'gray' : 'yellow'}
				disabled={isOwned || !canAfford}
				onClick={() => onBuy(item.id, item.price)}
				fullWidth
				data-testid={`buy-button-${item.id}`}
			>
				{isOwned ? t('Куплено') : t('Купить')}
			</Button>
		</div>
	)
}
