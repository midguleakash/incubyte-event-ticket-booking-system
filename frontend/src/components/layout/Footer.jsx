
import { Link } from "react-router-dom";
import ROUTES from "../../routes/routePaths";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="app-footer">
      <Link to={ROUTES.HOME} className="footer-brand">
        🎟️ Event<span>Hub</span>
      </Link>

      <p>Discover events. Create memories.</p>

      <div className="footer-links">
        <Link to={ROUTES.HOME}>Home</Link>
        <Link to={ROUTES.EVENTS}>Explore Events</Link>
        <Link to={ROUTES.LOGIN}>Login</Link>
        <Link to={ROUTES.REGISTER}>Register</Link>
      </div>

      <small>
        © {new Date().getFullYear()} EventHub. All rights reserved.
      </small>
    </footer>
  );
};

export default Footer;
