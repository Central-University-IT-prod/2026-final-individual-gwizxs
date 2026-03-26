import s from './BackgroundEffects.module.scss'

export const BackgroundEffects = () => {
	return (
		<div className={s.backgroundLayer}>
			<div className={s.particles} />
			<div className={s.gradient} />
			<div className={s.movingLineUp} />
			<div className={s.movingLineDown} />
		</div>
	)
}
