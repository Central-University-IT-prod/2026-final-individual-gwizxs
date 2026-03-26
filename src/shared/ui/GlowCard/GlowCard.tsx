import { CSSProperties } from 'react'
import styles from './GlowCard.module.scss'

interface GlowCardProps {
	children: React.ReactNode
	className?: string
	style?: CSSProperties
}

export const GlowCard = ({ children, className = '', style }: GlowCardProps) => {
	return (
		<div className={`${styles.cardWrapper} ${className}`} style={style}>
			<div className={styles.cardContent}>
				{children}
			</div>
		</div>
	)
}
