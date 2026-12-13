
import { Link } from "react-router-dom";
import ROUTES from "../../../routes/routePaths";

const HomeCTA = () => {
  return (
    <section className="cta-section">
      <h2>Ready for Your Next Experience?</h2>

      <p>
        Discover exciting events, book your tickets,
        and create unforgettable memories with EventHub.
      </p>

      <Link to={ROUTES.EVENTS} className="primary-button">
        Explore Events →
      </Link>
    </section>
  );
};

export default HomeCTA;
