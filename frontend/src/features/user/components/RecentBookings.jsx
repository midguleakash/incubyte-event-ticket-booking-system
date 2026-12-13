
import { Link } from "react-router-dom";
import ROUTES from "../../../routes/routePaths";

const RecentBookings = ({ bookings }) => {
  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.bookedAt) - new Date(a.bookedAt)
    )
    .slice(0, 4);

  return (
    <section className="dashboard-panel">
      <div className="dashboard-panel-heading">
        <div>
          <span className="dashboard-tag">YOUR ACTIVITY</span>
          <h2>Recent Bookings</h2>
        </div>

        <Link to={ROUTES.MY_BOOKINGS}>
          View All →
        </Link>
      </div>

      {recentBookings.length === 0 ? (
        <div className="dashboard-empty">
          <span>🎫</span>
          <p>You haven't booked any events yet.</p>
          <Link to={ROUTES.EVENTS}>Explore Events</Link>
        </div>
      ) : (
        <div className="recent-bookings-list">
          {recentBookings.map((booking) => (
            <article
              className="recent-booking-item"
              key={booking._id}
            >
              <div className="recent-booking-icon">🎟️</div>

              <div className="recent-booking-info">
                <h3>{booking.event?.name || "Event"}</h3>

                <p>
                  {booking.tickets} ticket(s) · ₹{booking.totalPrice}
                </p>

                <small>
                  Booked on{" "}
                  {new Date(booking.bookedAt).toLocaleDateString("en-IN")}
                </small>
              </div>

              <span
                className={`booking-status ${booking.status}`}
              >
                {booking.status}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default RecentBookings;
