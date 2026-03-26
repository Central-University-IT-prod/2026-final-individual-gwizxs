import { FinalRoundPage } from 'pages/FinalRoundPage'
import { GamePage } from "pages/GamePage"
import { MainPage } from "pages/MainPage"
import { NotFoundPage } from "pages/NotFoundPage"
import { RouteProps } from "react-router-dom"

export interface MyAppRoutes {
    hideLayout?: boolean
}

export enum AppRoutes {
    MAIN = 'main',
    GAME = 'game',
    FINAL = 'final',
    // ДОЛЖНО БЫТЬ ПОСЛЕДНИМ
    NOT_FOUND = 'not_found',
}

export const RoutePath: Record<AppRoutes, string> = {
    [AppRoutes.MAIN]: '/',
    [AppRoutes.GAME]: '/game',
    [AppRoutes.FINAL]: '/final',
    // ДОЛЖНО БЫТЬ ПОСЛЕДНИМ
    [AppRoutes.NOT_FOUND]: '*',

}

export const routeConfig: Record<AppRoutes, RouteProps & MyAppRoutes> = {
    [AppRoutes.MAIN]: {
        path: RoutePath.main,
        element: <MainPage />,
    },
    [AppRoutes.GAME]: {
        path: RoutePath.game,
        element: <GamePage />,
        hideLayout: true,
    },
    [AppRoutes.FINAL]: {
        path: RoutePath.final,
        element: <FinalRoundPage />,
        hideLayout: true,
    },
    // ДОЛЖНО БЫТЬ ПОСЛЕДНИМ
    [AppRoutes.NOT_FOUND]: {
        path: RoutePath.not_found,
        element: <NotFoundPage />,
        hideLayout: true,
    },
}