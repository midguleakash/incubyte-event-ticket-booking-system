
import { Routes, Route } from "react-router-dom";

import ROUTES from "./routePaths";
import ProtectedRoute from "./ProtectedRoute";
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

const NotFoundPage = () => <h1>404 - Page Not Found</h1>;

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path={ROUTES.HOME} element={<HomePage />} />

      <Route path={ROUTES.LOGIN} element={<LoginPage />} />

      <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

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

      {/* Any Authenticated User Routes */}
      {/* Add common authenticated routes here if needed */}
      <Route element={<ProtectedRoute />}>
        {/* Future common protected routes */}
      </Route>

      {/* 404 Route */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
