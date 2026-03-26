## Запуск проекта

```
npm install - устанавливаем зависимости
npm run start - запуск проекта
```

---

## Скрипты

- `npm run start` - Запуск frontend проекта на vite
- `npm run build` - Сборка проекта
- `npm run lint` - Линтинг
- `npm run preview` - Предпросмотр
- `npm run test` - Тестирование
- `npm run test:report` - Отчет о тестировании
- `npm run lint:large` - проверка всех файлов tsx на объем больше 150 строк
---

## Архитектура проекта

Проект написан в соответствии с методологией Feature sliced design

Более подробно о модификации FSD в проекте можно прочитать в [MIRO](https://miro.com/app/board/uXjVG8x6aFA=/?share_link_id=335341475357)

Ссылка на документацию - [feature sliced design](https://feature-sliced.github.io/documentation/)

---

## Работа с переводами

В проекте используется библиотека i18next для работы с переводами.
Файлы с переводами хранятся в public/locales.

Для комфортной работы рекомендуем установить плагин для webstorm/vscode

Документация i18next - [https://react.i18next.com/](https://react.i18next.com/)

---

## Тесты

В проекте используются 1 вид тестов:

1. e2e тестирование с Playwright `npm run test`

---

## Линтинг

В проекте используется eslint для проверки typescript кода.

##### Запуск линтеров

- `npm run lint` - Проверка ts файлов линтером


## Конфигурация проекта

Для разработки проект содержит 1 конфиг:

1. vite - vite.config.ts

---

## CI pipeline и pre commit хуки

Конфигурация gitlab actions находится в /.gitlab-ci.yml.
В ci прогоняются все виды тестов, сборка проекта и сторибука, линтинг.

В прекоммит хуках проверяем проект линтерами, конфиг в /.husky

---

### Работа с данными

Взаимодействие с данными осуществляется с помощью mobx.

Запросы на сервер отправляются с помощью [Mobx-utils](https://github.com/mobxjs/mobx-utils)

Для SSR используется подход с [root-store mobx](https://mobx-cookbook.github.io/react-integration)

---


### Интернационализация

На проекте всегда тексты должны быть обернуты в useTranslation и покрываться t() чтобы перевод работал, при создании новой страницы нужно создавать в папке public/locales рядом с translation.json новый файл 
MainPage.json - куда в итоге вносятся ключи для перевода, чтобы это сработало нужно,
 чтобы в компоненте вы добавили название. Вот пример 



```typescript
const { t } = useTranslation('Projects')
```

пример шаблонного компонента 

```typescript
import { useTranslation } from 'react-i18next';

export const component = observer(() => {
    const { t } = useTranslation('about');
  
    return (
        <div>
            {t('О сайте')}
        </div>

    );

});

export default component;
```

### Роутинг приложения (React Router DOM)

Вся конфигурация роутинга лежит в `shared/config/routeConfig/routeConfig.tsx`. 
Роутер рендерится через компонент `AppRouter` (`app/providers/router/ui/AppRouter.tsx`).

#### 1. Как добавить новую страницу
Для добавления новой страницы нужно сделать 3 шага в конфиге:

1. Добавить название в **`AppRoutes`**:
```typescript
export enum AppRoutes {
    MAIN = 'main',
    GAME = 'game',
    FINAL = 'final',
    NEW_PAGE = 'new_page', // <-- Добавляем сюда
    NOT_FOUND = 'not_found', // ДОЛЖНО БЫТЬ ПОСЛЕДНИМ
}
```

2. Указать путь в **`RoutePath`**:
```typescript
export const RoutePath: Record<AppRoutes, string> = {
    // ...
    [AppRoutes.NEW_PAGE]: '/new', // <-- URL в браузере
}
```

3. Добавить объект маршрута в **`routeConfig`**:
```typescript
export const routeConfig: Record<AppRoutes, RouteProps & MyAppRoutes> = {
    // ...
    [AppRoutes.NEW_PAGE]: {
        path: RoutePath.new_page,
        element: <NewPage />,
        // hideLayout: true, // (опционально) если true, страница рендерится без NavBar/Layout
    },
}
```

#### 2. Обертка `<Layout>` (MyAppRoutes)
В `routeConfig` мы используем расширенный тип `MyAppRoutes`, который добавляет флаг `hideLayout?: boolean`.
Контроллер `AppRouter` смотрит на этот флаг:
- Если `hideLayout: true` — страница отрисуется во весь экран.
- Если `hideLayout` не передан — страница будет обернута в компонент `<Layout>`, внутри которого обычно лежат `Navbar` / меню.

#### 3. Асинхронные роуты (Lazy Loading)
Роутер обернут в `<Suspense fallback={null}>`. Это значит, что если страница будет экспортироваться через `React.lazy()`, то во время загрузки чанка приложение не упадет, а дождется скачивания компонента.

#### 4. Обёртка <Page>
При создании новой страницы всегда оборачивайте корневой компонент контейнером `<Page>`, чтобы сохранить правильные отступы и позиционирование:
```tsx
import { Page } from 'shared/ui/Page/Page'

export const NewPage = () => {
    return (
        <Page>
             <YourContent />
        </Page>
    )
}
```

## Сущности (entities)

- [player](/src/entities/player)
- [question](/src/entities/question)
- [statistics](/src/entities/statistics)

## Фичи (features)

- [answer-question](/src/features/answer-question)
- [auction](/src/features/auction)
- [cat-in-bag](/src/features/cat-in-bag)
- [final-round](/src/features/final-round)
- [player-config](/src/features/player-config)