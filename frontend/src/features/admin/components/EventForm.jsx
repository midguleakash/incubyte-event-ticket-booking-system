
import { useState } from "react";
import toast from "react-hot-toast";
import { createEvent } from "../api/adminEventApi";
import "./EventForm.css";

const initialForm = {
  eventCode: "",
  name: "",
  venue: "",
  category: "concert",
  date: "",
  ticketPrice: "",
  seatsAvailable: "",
};

const EventForm = ({ onEventCreated }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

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

    if (!Number.isInteger(seatsAvailable) || seatsAvailable < 1) {
      toast.error("Seats must be a whole number greater than zero.");
      return;
    }

    if (Number.isNaN(eventDate.getTime()) || eventDate <= new Date()) {
      toast.error("Choose a future event date.");
      return;
    }

    try {
      setLoading(true);

      await createEvent({
        ...form,
        eventCode: form.eventCode.trim().toUpperCase(),
        name: form.name.trim(),
        venue: form.venue.trim(),
        ticketPrice,
        seatsAvailable,
      });

      toast.success("Event created successfully!");
      setForm(initialForm);
      onEventCreated?.();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="event-form-section">
      <h2>Create New Event</h2>

      <form className="event-form" onSubmit={handleSubmit}>
        <label>
          Event Code
          <input
            name="eventCode"
            value={form.eventCode}
            onChange={handleChange}
            placeholder="EVT001"
            required
          />
        </label>

        <label>
          Event Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter event name"
            required
          />
        </label>

        <label>
          Venue
          <input
            name="venue"
            value={form.venue}
            onChange={handleChange}
            placeholder="Enter venue"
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
            min="1"
            step="1"
            value={form.seatsAvailable}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </section>
  );
};

export default EventForm;
