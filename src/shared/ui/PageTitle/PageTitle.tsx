import { ReactNode } from 'react'
import classNames from 'shared/library/ClassNames/classNames'
import s from './PageTitle.module.scss'

interface PageTitleProps {
	children: ReactNode
	className?: string
}

export const PageTitle = ({ children, className }: PageTitleProps) => {
	return (
		<header className={classNames(s.header, {}, [className])}>
			<h1 className={s.title}>
				<span className="gold-metallic">{children}</span>
			</h1>
		</header>
	)
}
