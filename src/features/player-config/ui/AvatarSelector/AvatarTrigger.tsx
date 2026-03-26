import { Edit } from 'lucide-react'
import { forwardRef } from 'react'
import { getColorVar } from '../../model/helpers'
import s from './AvatarSelector.module.scss'

interface AvatarTriggerProps {
	value: string
	defaultLabel?: string
	frame: string
	effect?: string
	color: string
	onClick: () => void
}

export const AvatarTrigger = forwardRef<HTMLDivElement, AvatarTriggerProps>((props, ref) => {
	const { value, defaultLabel, frame, effect, color, onClick } = props
	const displayValue = value || defaultLabel || '?'

	return (
		<div
			ref={ref}
			className={`${s.avatarTrigger} ${s[frame]} ${effect === 'glow' ? s.glowEffect : ''}`}
			onClick={onClick}
			style={{ borderColor: getColorVar(color), color: getColorVar(color) }}
			data-testid="avatar-trigger"
		>
			<span className={s.avatarEmoji}>{displayValue}</span>
			<div className={s.overlay}>
				<Edit size={24} color="white" />
			</div>
		</div>
	)
})
