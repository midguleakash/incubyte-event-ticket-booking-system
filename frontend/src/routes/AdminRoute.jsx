
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth";
import ROUTES from "./routePaths";

const AdminRoute = () => {
    const { isAuthenticated, isAdmin } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.LOGIN} replace />;
    }

    if (!isAdmin) {
        return <Navigate to={ROUTES.EVENTS} replace />;
    }

    return <Outlet />;
};

export default AdminRoute;
