
import { useLocation } from 'react-router-dom';
import { routeConfig } from 'shared/config/routeConfig/routeConfig';

export const Layout = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
    const currentRoute = Object.values(routeConfig).find(route => route.path === location.pathname);
    
    if (currentRoute?.hideLayout) {
        return <>{children}</>;
    }

    return (
        <>
            {children}
        </>
    );
}