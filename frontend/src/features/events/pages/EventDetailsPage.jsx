

import { useEffect, useState } from "react";
import {
    Link,
    useParams,
    useNavigate,
    useLocation,
} from "react-router-dom";
import toast from "react-hot-toast";

import { getEvents } from "../api/eventApi";
import { bookTickets } from "../../bookings/api/bookingApi";
import useAuth from "../../auth/hooks/useAuth";

import ROUTES from "../../../routes/routePaths";
import "./EventDetailsPage.css";






const EventDetailsPage = () => {
    const { id } = useParams();

    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated } = useAuth();
    const [bookingLoading, setBookingLoading] = useState(false);

    const [event, setEvent] = useState(null);
    const [tickets, setTickets] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getEvents();

                if (!response.success) {
                    throw new Error("Unable to fetch event details");
                }

                const selectedEvent = response.data.find(
                    (item) => item._id === id
                );

                if (!selectedEvent) {
                    setError("Event not found or no longer available.");
                    return;
                }

                setEvent(selectedEvent);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Failed to load event details"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    if (loading) {
        return <div className="details-message">Loading event details...</div>;
    }

    if (error || !event) {
        return (
            <div className="details-message">
                <h2>{error || "Event not found"}</h2>
                <Link to={ROUTES.EVENTS}>Back to Events</Link>
            </div>
        );
    }

    const totalPrice = event.ticketPrice * tickets;
    const isSoldOut = event.seatsAvailable <= 0;

    const formattedDate = new Date(event.date).toLocaleString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    const handleTicketChange = (value) => {
        const quantity = Number(value);

        if (
            Number.isInteger(quantity) &&
            quantity >= 1 &&
            quantity <= event.seatsAvailable
        ) {
            setTickets(quantity);
        }
    };

    const handleBooking = async () => {
        if (!isAuthenticated) {
            toast.error("Please login to book tickets.");

            navigate(ROUTES.LOGIN, {
                state: { from: location },
            });

            return;
        }

        if (tickets < 1 || tickets > event.seatsAvailable) {
            toast.error("Please select a valid ticket quantity.");
            return;
        }

        try {
            setBookingLoading(true);

            const response = await bookTickets(event._id, tickets);

            if (!response.success) {
                throw new Error(response.message || "Booking failed");
            }

            toast.success("Tickets booked successfully!");

            navigate(ROUTES.MY_BOOKINGS);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to book tickets"
            );
        } finally {
            setBookingLoading(false);
        }
    };

    return (
        <main className="event-details-page">
            <div className="details-breadcrumb">
                <Link to={ROUTES.EVENTS}>Events</Link>
                <span>/</span>
                <span>{event.name}</span>
            </div>

            <div className="details-layout">
                <section className="event-main-details">
                    <div className={`details-banner ${event.category}`}>
                        <span>
                            {event.category === "concert" && "🎵"}
                            {event.category === "conference" && "💻"}
                            {event.category === "sports" && "🏆"}
                            {event.category === "theatre" && "🎭"}
                        </span>
                    </div>

                    <span className="details-category">
                        {event.category}
                    </span>

                    <h1>{event.name}</h1>

                    <div className="details-information">
                        <p>📅 <strong>Date & Time:</strong> {formattedDate}</p>
                        <p>📍 <strong>Venue:</strong> {event.venue}</p>
                        <p>🎟️ <strong>Event Code:</strong> {event.eventCode}</p>
                    </div>

                    <div className="availability-section">
                        <h3>Ticket Availability</h3>
                        <p>
                            {isSoldOut
                                ? "All tickets are sold out."
                                : `${event.seatsAvailable} tickets available`}
                        </p>
                    </div>
                </section>

                <aside className="ticket-booking-card">
                    <span className="booking-label">TICKET BOOKING</span>

                    <h2>₹{event.ticketPrice}</h2>
                    <p>Price per ticket</p>

                    <div className="ticket-quantity">
                        <label htmlFor="ticketQuantity">
                            Number of tickets
                        </label>

                        <input
                            id="ticketQuantity"
                            type="number"
                            min="1"
                            max={event.seatsAvailable}
                            value={tickets}
                            disabled={isSoldOut}
                            onChange={(e) =>
                                handleTicketChange(e.target.value)
                            }
                        />

                        <small>
                            Maximum {event.seatsAvailable} tickets available
                        </small>
                    </div>

                    <div className="price-summary">
                        <div>
                            <span>Ticket price</span>
                            <strong>₹{event.ticketPrice}</strong>
                        </div>

                        <div>
                            <span>Quantity</span>
                            <strong>{tickets}</strong>
                        </div>

                        <div className="total-price">
                            <span>Total amount</span>
                            <strong>₹{totalPrice}</strong>
                        </div>
                    </div>

                    <button
                        type="button"
                        disabled={isSoldOut || bookingLoading}
                        onClick={handleBooking}
                        className="book-ticket-button"
                    >
                        {isSoldOut
                            ? "Sold Out"
                            : bookingLoading
                                ? "Booking..."
                                : "Book Tickets"}
                    </button>

                    <small className="booking-note">
                        You can review your booking before confirmation.
                    </small>
                </aside>
            </div>
        </main>
    );
};

export default EventDetailsPage;
