
import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
    const eventDate = new Date(event.date);

    const formattedDate = eventDate.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    const isSoldOut = event.seatsAvailable <= 0;

    return (
        <article className="event-list-card">
            <div className={`event-card-banner ${event.category}`}>
                <span>
                    {event.category === "concert" && "🎵"}
                    {event.category === "conference" && "💻"}
                    {event.category === "sports" && "🏆"}
                    {event.category === "theatre" && "🎭"}
                </span>
            </div>

            <div className="event-list-content">
                <span className="event-category">
                    {event.category}
                </span>

                <h3>{event.name}</h3>

                <p>📍 {event.venue}</p>
                <p>📅 {formattedDate}</p>

                <div className="event-list-details">
                    <div>
                        <strong>₹{event.ticketPrice}</strong>
                        <small>Per ticket</small>
                    </div>

                    <div className="event-seats">
                        {isSoldOut
                            ? "Sold Out"
                            : `${event.seatsAvailable} seats left`}
                    </div>
                </div>

                <Link
                    to={`/events/${event._id}`}
                    className={`event-details-button ${
                        isSoldOut ? "disabled" : ""
                    }`}
                    onClick={(e) => {
                        if (isSoldOut) e.preventDefault();
                    }}
                    aria-disabled={isSoldOut}
                >
                    {isSoldOut ? "Sold Out" : "View Details"}
                </Link>
            </div>
        </article>
    );
};

export default EventCard;
