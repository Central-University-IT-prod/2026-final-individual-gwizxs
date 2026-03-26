import { ActionIcon, Modal, SegmentedControl, Slider, Switch, Tooltip } from '@mantine/core'
import { useStore } from 'app/StoreProvider/ui/StoreProvider'
import { HelpCircle, Settings } from 'lucide-react'
import { observer } from 'mobx-react-lite'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GameLanguage } from 'shared/const/game'
import { GameStats } from 'widgets/GameStats'
import { DevOptions } from './DevOptions'
import s from './GameSettings.module.scss'
import { Manual } from './Manual/Manual'

export const GameSettings = observer(() => {
	const { gameStore, gameSessionStore } = useStore()
	const { t, i18n } = useTranslation('GameSettings')
	const [settingsOpen, setSettingsOpen] = useState(false)
	const [helpOpen, setHelpOpen] = useState(false)

	useEffect(() => {
		const hasSeenOnboarding = localStorage.getItem('gwizxs_onboarding_shown')
		if (!hasSeenOnboarding) {
			setHelpOpen(true)
			localStorage.setItem('gwizxs_onboarding_shown', 'true')
		}
	}, [])


	return (
		<>
			<aside className={s.utilityDock}>
				<GameStats className={s.utilityButton} />

				<Tooltip label={t('Настройки')}>
					<ActionIcon
						variant="default"
						size="xl"
						radius="xl"
						onClick={() => setSettingsOpen(true)}
						className={s.utilityButton}
						data-testid="settings-btn"
					>
						<Settings size={28} />
					</ActionIcon>
				</Tooltip>

				<Tooltip label={t('Справка')}>
					<ActionIcon
						variant="default"
						size="xl"
						radius="xl"
						onClick={() => setHelpOpen(true)}
						className={s.utilityButton}
					>
						<HelpCircle size={28} />
					</ActionIcon>
				</Tooltip>
			</aside>

			<Modal
				opened={settingsOpen}
				onClose={() => setSettingsOpen(false)}
				title={<span className={s.modalTitle}>{t('Настройки')}</span>}
				centered
				size="md"
				classNames={{ content: s.modalContent, header: s.modalHeader, body: s.modalBody }}
			>
				<div className={s.settingRow}>
					<span className={s.settingLabel}>{t('Звук')}</span>
					<Switch
						checked={gameStore.settings.soundEnabled}
						onChange={gameStore.toggleSound}
						size="md"
						data-testid="sound-switch"
					/>
				</div>

				{gameStore.settings.soundEnabled && (
					<div className={s.sliderRow}>
						<span className={s.settingLabel} style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>
							{t('Громкость')}
						</span>
						<Slider
							value={Math.round(gameStore.settings.soundVolume * 100)}
							onChange={(val) => gameStore.setSoundVolume(val / 100)}
							min={0}
							max={100}
							step={1}
							w="100%"
							color="yellow"
							label={(val) => `${Math.round(val)}%`}
							data-testid="volume-slider"
						/>
					</div>
				)}

				<div className={s.settingRow}>
					<span className={s.settingLabel}>{t('Dev Mode')}</span>
					<Switch
						checked={gameSessionStore.isDevMode}
						onChange={gameSessionStore.toggleDevMode}
						size="md"
						color="red"
						data-testid="dev-mode-switch"
						radius={40}
					/>
				</div>

				{gameSessionStore.isDevMode && <DevOptions />}

				<div className={s.settingRow}>
					<span className={s.settingLabel}>{t('Язык')}</span>
					<SegmentedControl
						radius={40}
						value={gameStore.settings.language}
						onChange={(value) => {
							gameStore.setLanguage(value as GameLanguage)
							i18n.changeLanguage(value as string)
						}}
						data={[
							{ value: GameLanguage.RU, label: 'RU' },
							{ value: GameLanguage.EN, label: 'EN' },
						]}
						data-testid="language-select"
						classNames={{ root: s.langControl }}
					/>
				</div>
			</Modal>

			<Manual opened={helpOpen} onClose={() => setHelpOpen(false)} />
		</>
	)
})
