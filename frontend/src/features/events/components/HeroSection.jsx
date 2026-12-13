
import { Link } from "react-router-dom";
import ROUTES from "../../../routes/routePaths";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-tag">
          YOUR NEXT EXPERIENCE STARTS HERE
        </span>

        <h1>
          Discover Events.
          <br />
          <span>Book Experiences.</span>
        </h1>

        <p>
          From live concerts to exciting sports events,
          discover experiences you love and book your tickets
          in just a few clicks.
        </p>

        <div className="hero-actions">
          <Link to={ROUTES.EVENTS} className="primary-button">
            Explore Events →
          </Link>

          <Link to={ROUTES.REGISTER} className="secondary-button">
            Create Account
          </Link>
        </div>

        <div className="hero-trust">
          <span>✓ Easy Booking</span>
          <span>✓ Secure Account</span>
          <span>✓ Manage Tickets</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-card">
          <div className="hero-image-content">
            <span className="hero-image-icon">🎤</span>
            <span className="live-label">LIVE EXPERIENCES</span>
            <h2>Make Every Moment Count</h2>
            <p>Find your next unforgettable experience.</p>
          </div>
        </div>

        <div className="floating-card">
          <span>🎫</span>
          <div>
            <strong>Your next event</strong>
            <small>Just one click away</small>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
