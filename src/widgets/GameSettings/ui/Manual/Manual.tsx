import { Badge, Group, Modal } from '@mantine/core'
import { Cat, ChevronLeft, ChevronRight, CircleDollarSign, Clock, Trophy, Users } from 'lucide-react'
import { useRef, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import s from './Manual.module.scss'

interface SlideKey {
	id: string
	icon: React.ReactNode
	hasBadge?: 'cat' | 'auction'
	paragraphs: number
}

const SLIDE_CONFIGS: SlideKey[] = [
	{ id: 'setup', icon: <Users size={20} />, paragraphs: 5 },
	{ id: 'normal', icon: <Clock size={20} />, paragraphs: 5 },
	{ id: 'cat', icon: <Cat size={20} />, hasBadge: 'cat', paragraphs: 6 },
	{ id: 'auction', icon: <CircleDollarSign size={20} />, hasBadge: 'auction', paragraphs: 5 },
	{ id: 'final', icon: <Trophy size={20} />, paragraphs: 5 },
]

interface ManualProps {
	opened: boolean
	onClose: () => void
}

export const Manual = ({ opened, onClose }: ManualProps) => {
	const { t } = useTranslation('Manual')
	const [index, setIndex] = useState(0)
	const dragStartX = useRef<number | null>(null)

	const prev = () => setIndex(i => Math.max(0, i - 1))
	const next = () => setIndex(i => Math.min(SLIDE_CONFIGS.length - 1, i + 1))

	const onPointerDown = (e: React.PointerEvent) => {
		dragStartX.current = e.clientX
	}


	const slideConfig = SLIDE_CONFIGS[index]

	const renderLabel = () => {
		const labelText = t(`slides.${slideConfig.id}.label`)
		if (slideConfig.hasBadge === 'cat') return <span className={s.badgeCat}>{labelText}</span>
		if (slideConfig.hasBadge === 'auction') return <span className={s.badgeAuction}>{labelText}</span>
		return labelText
	}

	return (
		<Modal
			opened={opened}
			onClose={() => { onClose(); setIndex(0) }}
			title={
				<Group gap="sm">
					<span className={s.title}>{t('title')}</span>
					<Badge color="yellow" variant="light" size="lg">{t('badge')}</Badge>
				</Group>
			}
			centered
			size="md"
			classNames={{ content: s.modalContent, header: s.modalHeader, body: s.modalBody }}
		>
			<div
				className={s.carousel}
				onPointerDown={onPointerDown}
			>
				<div className={s.slide}>
					<div className={s.slideHeader}>
						<span className={s.slideIcon}>{slideConfig.icon}</span>
						<span className={s.slideLabel}>{renderLabel()}</span>
					</div>
					<div className={s.slideBody}>
						<ul>
							{Array.from({ length: slideConfig.paragraphs }).map((_, i) => (
								<li key={i}>
									<Trans
										t={t}
										i18nKey={`slides.${slideConfig.id}.p${i + 1}`}
										components={{ 1: <strong /> }}
									/>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className={s.controls}>
					<button
						className={s.arrow}
						onClick={prev}
						disabled={index === 0}
						aria-label={t('controls.prev')}
					>
						<ChevronLeft size={20} />
					</button>

					<div className={s.dots}>
						{SLIDE_CONFIGS.map((_, i) => (
							<button
								key={i}
								className={`${s.dot} ${i === index ? s.dotActive : ''}`}
								onClick={() => setIndex(i)}
								aria-label={t('controls.slide', { current: i + 1 })}
							/>
						))}
					</div>

					<button
						className={s.arrow}
						onClick={next}
						disabled={index === SLIDE_CONFIGS.length - 1}
						aria-label={t('controls.next')}
					>
						<ChevronRight size={20} />
					</button>
				</div>
			</div>
		</Modal>
	)
}
