
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import useAuth from "../../features/auth/hooks/useAuth";
import ROUTES from "../../routes/routePaths";

import "./Navbar.css";

const Navbar = () => {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully.");
    navigate(ROUTES.HOME);
  };

  return (
    <header className="app-navbar">
      <Link to={ROUTES.HOME} className="app-brand">
        🎟️ Event<span>Hub</span>
      </Link>

      <nav className="app-nav-links">
        <Link to={ROUTES.HOME}>Home</Link>
        <Link to={ROUTES.EVENTS}>Explore Events</Link>

        {isAuthenticated && !isAdmin && (
          <>
            <Link to={ROUTES.USER_DASHBOARD}>
              User Dashboard
            </Link>
            <Link to={ROUTES.MY_BOOKINGS}>
              My Bookings
            </Link>
          </>
        )}

        {isAuthenticated && isAdmin && (
          <Link to={ROUTES.ADMIN}>Admin Dashboard</Link>
        )}
      </nav>

      <div className="app-nav-actions">
        {isAuthenticated ? (
          <>
            <span className="app-user-name">
              Hi, {user?.name || (isAdmin ? "Admin" : "User")}
            </span>

            <button
              type="button"
              onClick={handleLogout}
              className="logout-button"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to={ROUTES.LOGIN} className="nav-login">
              Login
            </Link>

            <Link to={ROUTES.REGISTER} className="nav-register">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
