import { TextInput } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { observer } from 'mobx-react-lite'
import { useTranslation } from 'react-i18next'
import { PlayerColor } from 'shared/const/game'
import type { Player } from 'shared/store/game/GameStore'
import { KeybindInput } from 'shared/ui/KeybindInput'
import { AvatarSelector } from '../AvatarSelector/AvatarSelector'
import s from './PlayerConfigRow.module.scss'

interface PlayerConfigRowProps {
	player: Player
	unavailableColors?: PlayerColor[]
	unavailableEmojis?: string[]
	showHint?: boolean
}

export const PlayerConfigRow = observer(({ player, unavailableColors, unavailableEmojis, showHint }: PlayerConfigRowProps) => {
	const { gameStore } = useStore()
	const { t } = useTranslation('PlayerConfig')

	const isNameInvalid = !player.name.trim() || player.name.trim().length > 15

	return (
		<div className={s.playerRow} data-color={player.color}>
			<div className={s.avatarWrapper}>
				<AvatarSelector
					value={player.avatar}
					onChange={(val) => gameStore.updatePlayerAvatar(player.id, val)}
					color={player.color}
					onColorChange={(c) => gameStore.updatePlayerColor(player.id, c)}
					frame={player.frame || 'circle'}
					onFrameChange={(f) => gameStore.updatePlayerFrame(player.id, f)}
					effect={player.effect}
					onEffectChange={(e) => gameStore.updatePlayerEffect(player.id, e || '')}
					defaultLabel={`P${player.id}`}
					inventory={player.inventory}
					unavailableColors={unavailableColors}
					unavailableEmojis={unavailableEmojis}
					showHint={showHint}
				/>
			</div>

			<div className={s.inputWrapper}>
				<TextInput
					value={player.name}
					onChange={(e) => gameStore.updatePlayerName(player.id, e.currentTarget.value)}
					placeholder={t('Имя игрока')}
					error={isNameInvalid ? t('Имя должно быть от 1 до 15 символов') : null}
					radius="xl"
					classNames={{
						input: s.nameInput
					}}
				/>
				<div className={s.keybindWrapper}>
					<KeybindInput
						value={player.key}
						onChange={(key) => {
							const success = gameStore.updatePlayerKey(player.id, key)
							if (!success) {
								notifications.show({
									title: t('Ошибка'),
									message: t('Эта клавиша уже используется другим игроком'),
									color: 'red'
								})
							}
						}}
						color={player.color}
					/>
				</div>
			</div>
		</div>
	)
})
