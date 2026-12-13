
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
    getMyBookings,
    cancelBooking,
} from "../api/bookingApi";

import "./MyBookingsPage.css";

const MyBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancellingId, setCancellingId] = useState(null);

    const fetchBookings = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getMyBookings();

            if (!response.success) {
                throw new Error(response.message || "Unable to fetch bookings");
            }

            setBookings(response.data || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to load bookings"
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBookings();
    }, [fetchBookings]);

    const handleCancel = async (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmed) return;

        try {
            setCancellingId(bookingId);

            const response = await cancelBooking(bookingId);

            if (!response.success) {
                throw new Error(response.message || "Cancellation failed");
            }

            toast.success("Booking cancelled successfully!");
            await fetchBookings();
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                err.message ||
                "Unable to cancel booking"
            );
        } finally {
            setCancellingId(null);
        }
    };

    if (loading) {
        return (
            <div className="bookings-message">
                Loading your bookings...
            </div>
        );
    }

    if (error) {
        return (
            <div className="bookings-message">
                <h2>Unable to load bookings</h2>
                <p>{error}</p>
                <button onClick={fetchBookings}>Try Again</button>
            </div>
        );
    }

    return (
        <main className="my-bookings-page">
            <section className="bookings-header">
                <span>YOUR ACCOUNT</span>
                <h1>My Bookings</h1>
                <p>Manage your event tickets and booking history.</p>
            </section>

            <section className="bookings-container">
                <div className="bookings-title">
                    <h2>Your Booking History</h2>
                    <span>{bookings.length} bookings</span>
                </div>

                {bookings.length === 0 ? (
                    <div className="bookings-empty">
                        <span>🎟️</span>
                        <h3>No bookings yet</h3>
                        <p>
                            You haven't booked any events. Explore events
                            and reserve your tickets.
                        </p>
                        <a href="/events">Explore Events</a>
                    </div>
                ) : (
                    <div className="bookings-list">
                        {bookings.map((booking) => {
                            const event = booking.event || {};
                            const eventDate = event.date
                                ? new Date(event.date)
                                : null;

                            const isConfirmed =
                                booking.status === "confirmed";

                            const isUpcoming =
                                eventDate &&
                                !Number.isNaN(eventDate.getTime()) &&
                                eventDate > new Date();

                            const canCancel =
                                isConfirmed && isUpcoming;

                            return (
                                <article
                                    className="booking-card"
                                    key={booking._id}
                                >
                                    <div className="booking-card-header">
                                        <div>
                                            <span className="booking-reference">
                                                BOOKING ID: {booking._id}
                                            </span>
                                            <h3>{event.name || "Event unavailable"}</h3>
                                        </div>

                                        <span
                                            className={`booking-status ${
                                                isConfirmed
                                                    ? "confirmed"
                                                    : "cancelled"
                                            }`}
                                        >
                                            {booking.status}
                                        </span>
                                    </div>

                                    <div className="booking-information">
                                        <div>
                                            <small>Event Date</small>
                                            <strong>
                                                {eventDate &&
                                                !Number.isNaN(eventDate.getTime())
                                                    ? eventDate.toLocaleString(
                                                          "en-IN",
                                                          {
                                                              dateStyle: "medium",
                                                              timeStyle: "short",
                                                          }
                                                      )
                                                    : "Unavailable"}
                                            </strong>
                                        </div>

                                        <div>
                                            <small>Venue</small>
                                            <strong>
                                                {event.venue || "Unavailable"}
                                            </strong>
                                        </div>

                                        <div>
                                            <small>Tickets</small>
                                            <strong>{booking.tickets}</strong>
                                        </div>

                                        <div>
                                            <small>Total Price</small>
                                            <strong>₹{booking.totalPrice}</strong>
                                        </div>
                                    </div>

                                    <div className="booking-card-footer">
                                        <small>
                                            Booked on:{" "}
                                            {booking.bookedAt
                                                ? new Date(
                                                      booking.bookedAt
                                                  ).toLocaleDateString("en-IN")
                                                : "Unavailable"}
                                        </small>

                                        {canCancel && (
                                            <button
                                                type="button"
                                                className="cancel-booking-button"
                                                disabled={
                                                    cancellingId === booking._id
                                                }
                                                onClick={() =>
                                                    handleCancel(booking._id)
                                                }
                                            >
                                                {cancellingId === booking._id
                                                    ? "Cancelling..."
                                                    : "Cancel Booking"}
                                            </button>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </main>
    );
};

export default MyBookingsPage;
