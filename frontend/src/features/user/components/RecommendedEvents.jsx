
import { Link } from "react-router-dom";
import ROUTES from "../../../routes/routePaths";

const RecommendedEvents = ({ events, loading }) => {
  return (
    <section className="dashboard-panel">
      <div className="dashboard-panel-heading">
        <div>
          <span className="dashboard-tag">DISCOVER MORE</span>
          <h2>Upcoming Events</h2>
        </div>

        <Link to={ROUTES.EVENTS}>
          Explore All →
        </Link>
      </div>

      {loading ? (
        <p className="dashboard-message">Loading events...</p>
      ) : events.length === 0 ? (
        <p className="dashboard-message">
          No upcoming events available.
        </p>
      ) : (
        <div className="recommended-events-grid">
          {events.slice(0, 3).map((event) => (
            <article
              className="recommended-event-card"
              key={event._id}
            >
              <div className="recommended-event-icon">🎟️</div>

              <div className="recommended-event-info">
                <span>{event.category}</span>

                <h3>{event.name}</h3>

                <p>📍 {event.venue}</p>

                <p>
                  📅{" "}
                  {new Date(event.date).toLocaleDateString("en-IN")}
                </p>

                <div className="recommended-event-footer">
                  <strong>₹{event.ticketPrice}</strong>

                  <Link to={`/events/${event._id}`}>
                    View Details →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default RecommendedEvents;
