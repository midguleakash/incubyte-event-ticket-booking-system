
import { Link } from "react-router-dom";
import ROUTES from "../../../routes/routePaths";

const FeaturedEvents = ({ events, loading, error }) => {
  return (
    <section className="featured-section">
      <div className="section-heading">
        <div>
          <span className="section-tag">UPCOMING EXPERIENCES</span>
          <h2>Featured Events</h2>
        </div>

        <Link to={ROUTES.EVENTS}>Explore all →</Link>
      </div>

      {loading ? (
        <p className="home-status">Loading events...</p>
      ) : error ? (
        <p className="home-error">{error}</p>
      ) : events.length === 0 ? (
        <p className="home-status">
          No upcoming events available right now.
        </p>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <article className="event-card" key={event._id}>
              <div className="event-visual">
                <span>🎟️</span>
              </div>

              <div className="event-info">
                <small>{event.category}</small>

                <h3>{event.name}</h3>

                <p>
                  📅 {new Date(event.date).toLocaleString()}
                </p>

                <p>📍 {event.venue}</p>

                <div className="event-card-footer">
                  <strong>₹{event.ticketPrice}</strong>

                  <Link to={`/events/${event._id}`}>
                    View Details →
                  </Link>
                </div>

                <p className="event-seats">
                  {event.seatsAvailable > 0
                    ? `${event.seatsAvailable} seats available`
                    : "Sold Out"}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedEvents;
