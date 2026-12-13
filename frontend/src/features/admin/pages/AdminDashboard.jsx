
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getEvents } from "../../events/api/eventApi";
import { deleteEvent } from "../api/adminEventApi";
import EventForm from "../components/EventForm";
import EditEventModal from "../components/EditEventModal";
import AddSeatsModal from "../components/AddSeatsModal";

import "./AdminDashboard.css";

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [seatsEvent, setSeatsEvent] = useState(null);

    const fetchEvents = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getEvents();
            setEvents(response.data || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load events."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    const handleDelete = async (eventId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmed) return;

        try {
            await deleteEvent(eventId);
            toast.success("Event deleted successfully.");
            fetchEvents();
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to delete event."
            );
        }
    };


    return (
        <main className="admin-dashboard">
            <div className="admin-header">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Manage your events and ticket availability.</p>
                </div>

                <div className="admin-summary">
                    <span>Total Events</span>
                    <strong>{events.length}</strong>
                </div>
            </div>

            <EventForm onEventCreated={fetchEvents} />

            {error && <p className="admin-error">{error}</p>}

            <section className="admin-events">
                <h2>Event Management</h2>

                {loading ? (
                    <p className="admin-message">Loading events...</p>
                ) : events.length === 0 ? (
                    <p>No events available.</p>
                ) : (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Event</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Price</th>
                                    <th>Seats</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {events.map((event) => (
                                    <tr key={event._id}>
                                        <td>{event.name}</td>
                                        <td>{event.category}</td>
                                        <td>
                                            {new Date(event.date).toLocaleDateString()}
                                        </td>
                                        <td>₹{event.ticketPrice}</td>
                                        <td>{event.seatsAvailable}</td>
                                        <td>
                                            <div className="admin-actions">
                                                <button
                                                    className="admin-edit-btn"
                                                    onClick={() => setSelectedEvent(event)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="admin-delete-btn"
                                                    onClick={() => handleDelete(event._id)}
                                                >
                                                    Delete
                                                </button>
                                                <button
                                                    className="admin-seats-btn"
                                                    onClick={() => setSeatsEvent(event)}
                                                >
                                                    Add Seats
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {selectedEvent && (
                <EditEventModal
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                    onEventUpdated={fetchEvents}
                />
            )}

            {seatsEvent && (
                <AddSeatsModal
                    event={seatsEvent}
                    onClose={() => setSeatsEvent(null)}
                    onSeatsAdded={fetchEvents}
                />
            )}
        </main>
    );
};

export default AdminDashboard;
