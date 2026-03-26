import { Button, Flex, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { RoutePath } from 'shared/config/routeConfig/routeConfig'
import s from './NotFoundPage.module.scss'


export const NotFoundPage = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('NotFoundPage')
  return (
    <Flex justify="center" align="center" gap="1rem" direction="column" className={s.NotFoundPage}>
      <div className={s.NotFoundPage}>
        <Title order={1}>{t('Страница не найдена')}</Title>
        <Button size="lg" onClick={() => navigate(RoutePath.main)}>
          {t('На главную')}
        </Button>
      </div>
    </Flex>
  )
}
