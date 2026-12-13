import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../features/auth/hooks/useAuth";
import ROUTES from "./routePaths";

const GuestRoute = () => {
    const { isAuthenticated, isAdmin } = useAuth();

    if (isAuthenticated) {
        return (
            <Navigate
                to={isAdmin ? ROUTES.ADMIN : ROUTES.USER_DASHBOARD}
                replace
            />
        );
    }

    return <Outlet />;
};

export default GuestRoute;