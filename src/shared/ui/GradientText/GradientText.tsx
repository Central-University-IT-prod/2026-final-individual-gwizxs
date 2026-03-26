import { CSSProperties } from 'react'
import s from './GradientText.module.scss'
interface GradientTextProps {
	children: React.ReactNode
	variant?: 'gold-metallic' | 'neon'
	className?: string
	style?: CSSProperties
}

export const GradientText = ({ children, variant = 'gold-metallic', className = '', style }: GradientTextProps) => {
	return (
		<span className={`${s.gradientText} ${s[variant]} ${className}`} style={style}>
			{children}
		</span>
	)
}
