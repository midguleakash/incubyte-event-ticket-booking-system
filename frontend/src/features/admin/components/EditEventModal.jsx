
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { updateEvent } from "../api/adminEventApi";
import "./EditEventModal.css";

const getLocalDateTime = (date) => {
  const value = new Date(date);
  const offset = value.getTimezoneOffset() * 60000;
  return new Date(value.getTime() - offset).toISOString().slice(0, 16);
};

const EditEventModal = ({ event, onClose, onEventUpdated }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    eventCode: "",
    name: "",
    venue: "",
    category: "concert",
    date: "",
    ticketPrice: "",
    seatsAvailable: "",
  });

  useEffect(() => {
    if (event) {
      setForm({
        eventCode: event.eventCode || "",
        name: event.name || "",
        venue: event.venue || "",
        category: event.category || "concert",
        date: getLocalDateTime(event.date),
        ticketPrice: event.ticketPrice ?? "",
        seatsAvailable: event.seatsAvailable ?? "",
      });
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ticketPrice = Number(form.ticketPrice);
    const seatsAvailable = Number(form.seatsAvailable);
    const eventDate = new Date(form.date);

    if (!Number.isFinite(ticketPrice) || ticketPrice < 0) {
      toast.error("Enter a valid ticket price.");
      return;
    }

    if (!Number.isInteger(seatsAvailable) || seatsAvailable < 0) {
      toast.error("Seats must be a whole number and cannot be negative.");
      return;
    }

    if (Number.isNaN(eventDate.getTime()) || eventDate <= new Date()) {
      toast.error("Choose a future event date.");
      return;
    }

    try {
      setLoading(true);

      await updateEvent(event._id, {
        ...form,
        eventCode: form.eventCode.trim().toUpperCase(),
        name: form.name.trim(),
        venue: form.venue.trim(),
        date: eventDate.toISOString(),
        ticketPrice,
        seatsAvailable,
      });

      toast.success("Event updated successfully.");
      onEventUpdated();
      onClose();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-modal-overlay">
      <section className="edit-modal">
        <div className="edit-modal-header">
          <h2>Edit Event</h2>
          <button type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form className="edit-event-form" onSubmit={handleSubmit}>
          <label>
            Event Code
            <input
              name="eventCode"
              value={form.eventCode}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Event Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Venue
            <input
              name="venue"
              value={form.venue}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="concert">Concert</option>
              <option value="conference">Conference</option>
              <option value="sports">Sports</option>
              <option value="theatre">Theatre</option>
            </select>
          </label>

          <label>
            Event Date and Time
            <input
              type="datetime-local"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Ticket Price (₹)
            <input
              type="number"
              name="ticketPrice"
              min="0"
              step="0.01"
              value={form.ticketPrice}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Available Seats
            <input
              type="number"
              name="seatsAvailable"
              min="0"
              step="1"
              value={form.seatsAvailable}
              onChange={handleChange}
              required
            />
          </label>

          <div className="edit-modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default EditEventModal;
