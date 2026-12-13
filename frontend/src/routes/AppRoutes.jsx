import { Routes, Route } from "react-router-dom";

import ROUTES from "./routePaths";
import GuestRoute from "./GuestRoute";
import UserRoute from "./UserRoute";
import AdminRoute from "./AdminRoute";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

import HomePage from "../features/events/pages/HomePage";
import EventsPage from "../features/events/pages/EventsPage";
import EventDetailsPage from "../features/events/pages/EventDetailsPage";

import MyBookingsPage from "../features/bookings/pages/MyBookingsPage";
import UserDashboard from "../features/user/pages/UserDashboard";
import AdminDashboard from "../features/admin/pages/AdminDashboard";

import NotFoundPage from "../features/../components/common/NotFoundPage";



const AppRoutes = () => {
    return (
        <Routes>

            {/* Guest Only Routes */}
            <Route element={<GuestRoute />}>
                <Route path={ROUTES.HOME} element={<HomePage />} />
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            </Route>

            {/* Public Event Browsing */}
            <Route path={ROUTES.EVENTS} element={<EventsPage />} />
            <Route
                path={ROUTES.EVENT_DETAILS}
                element={<EventDetailsPage />}
            />

            {/* Normal User Routes */}
            <Route element={<UserRoute />}>
                <Route
                    path={ROUTES.USER_DASHBOARD}
                    element={<UserDashboard />}
                />
                <Route
                    path={ROUTES.MY_BOOKINGS}
                    element={<MyBookingsPage />}
                />
            </Route>

            {/* Admin Routes */}
            <Route element={<AdminRoute />}>
                <Route
                    path={ROUTES.ADMIN}
                    element={<AdminDashboard />}
                />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />

        </Routes>
    );
};

export default AppRoutes;