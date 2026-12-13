
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth";
import ROUTES from "./routePaths";

const UserRoute = () => {
    const { isAuthenticated, isAdmin } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.LOGIN} replace />;
    }

    if (isAdmin) {
        return <Navigate to={ROUTES.ADMIN} replace />;
    }

    return <Outlet />;
};

export default UserRoute;
