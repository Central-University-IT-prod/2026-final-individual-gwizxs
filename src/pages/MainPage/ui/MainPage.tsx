import { useTranslation } from 'react-i18next'
import { BackgroundEffects } from 'shared/ui/BackgroundEffects'
import { PageTitle } from 'shared/ui/PageTitle'
import { GameMenu } from 'widgets/GameMenu'
import { GameSettings } from 'widgets/GameSettings'
import { GameShop } from 'widgets/GameShop'
import { Page } from 'widgets/Page'
import s from './MainPage.module.scss'

export const MainPage = () => {
    const { t } = useTranslation('MainPage')
    return (
        <Page className={s.mainPage}>
            <BackgroundEffects />

            <section className={s.contentWrapper}>
                <PageTitle className={s.header}>
                    {t('МОЯ ИГРА')}
                </PageTitle>

                <GameMenu />
            </section>

            <footer className={s.footer}>
                <div className={s.footerContent}>
                    <GameSettings />
                    <GameShop />
                </div>
            </footer>
        </Page>
    )
}

export default MainPage