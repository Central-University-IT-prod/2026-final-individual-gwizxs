import { Button } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import classNames from 'shared/library/ClassNames/classNames'
import s from './ErrorPage.module.scss'

interface ErrorPageProps {
    className?: string
}

export const ErrorPage = ({ className }: ErrorPageProps) => {
    const { t } = useTranslation('ErrorPage')

    const reloadPage = () => {
        location.reload()
    }

    return (
        <main className={classNames(s.PageError, {}, [className])}>
            <p>{t('Произошла непредвиденная ошибка')}</p>
            <Button variant="filled" color="red" onClick={reloadPage}>
                {t('Обновить страницу')}
            </Button>
        </main>
    )
}

export default ErrorPage