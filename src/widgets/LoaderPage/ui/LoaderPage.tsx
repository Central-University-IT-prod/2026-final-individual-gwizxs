import s from './LoaderPage.module.scss'

export const LoaderPage = () => {
    return (
        <div className={s.wrapper}>
            <span className={s.loader}></span>
        </div>
    )
}