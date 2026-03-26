import { Popover, Tabs, Tooltip } from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { EMOJIS } from '../../model/helpers'
import { AvatarSelectorProps } from '../../model/types'
import s from './AvatarSelector.module.scss'
import { AvatarTrigger } from './AvatarTrigger'
import { ColorPicker } from './ColorPicker'
import { EffectToggle } from './EffectToggle'
import { EmojiGrid } from './EmojiGrid'
import { FrameSelector } from './FrameSelector'

export const AvatarSelector = (props: AvatarSelectorProps) => {
	const {
		value,
		onChange,
		color,
		onColorChange,
		frame,
		onFrameChange,
		effect,
		onEffectChange,
		defaultLabel,
		inventory = [],
		unavailableColors = [],
		unavailableEmojis = [],
		showHint = false
	} = props
	const [opened, setOpened] = useState(false)
	const [hintDismissed, setHintDismissed] = useState(
		() => !!localStorage.getItem('avatar_hint_shown')
	)
	const { t } = useTranslation()
	const availableEmojis = EMOJIS.filter(e => e !== value && !unavailableEmojis.includes(e))

	const handleEmojiSelect = (emoji: string) => {
		onChange(emoji)
		setOpened(false)
	}

	return (
		<Popover
			opened={opened}
			onChange={setOpened}
			radius="md"
			withArrow
			shadow="md"
			position="bottom"
			width={360}
		>
			<Popover.Target>
				<Tooltip
					label={t('Нажмите, чтобы изменить профиль')}
					position="top"
					opened={showHint && !value && !opened && !hintDismissed}
					withArrow
					zIndex={100}
				>
					<div>
						<AvatarTrigger
							value={value}
							defaultLabel={defaultLabel}
							frame={frame}
							effect={effect}
							color={color}
							onClick={() => {
								setOpened(o => !o)
								if (!hintDismissed) {
									setHintDismissed(true)
									localStorage.setItem('avatar_hint_shown', 'true')
								}
							}}
						/>
					</div>
				</Tooltip>
			</Popover.Target>

			<Popover.Dropdown className={s.dropdown}>
				<Tabs defaultValue="emoji" color="yellow">
					<Tabs.List grow>
						<Tabs.Tab value="emoji">{t('Аватар')}</Tabs.Tab>
						<Tabs.Tab value="style">{t('Стиль')}</Tabs.Tab>
					</Tabs.List>

					<Tabs.Panel value="emoji" pt="md">
						<EmojiGrid
							emojis={availableEmojis}
							onSelect={handleEmojiSelect}
						/>
					</Tabs.Panel>

					<Tabs.Panel value="style" pt="md">
						<div className={s.styleSection}>
							<ColorPicker
								color={color}
								onColorChange={onColorChange}
								inventory={inventory}
								unavailableColors={unavailableColors}
							/>

							<FrameSelector
								frame={frame}
								onFrameChange={onFrameChange}
								inventory={inventory}
							/>

							{onEffectChange && (
								<EffectToggle
									effect={effect}
									onEffectChange={onEffectChange}
									inventory={inventory}
								/>
							)}
						</div>
					</Tabs.Panel>
				</Tabs>
			</Popover.Dropdown>
		</Popover>
	)
}
