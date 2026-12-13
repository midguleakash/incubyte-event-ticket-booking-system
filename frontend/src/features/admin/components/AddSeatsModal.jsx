
import { useState } from "react";
import toast from "react-hot-toast";
import { addSeats } from "../api/adminEventApi";
import "./AddSeatsModal.css";

const AddSeatsModal = ({ event, onClose, onSeatsAdded }) => {
  const [seats, setSeats] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const seatCount = Number(seats);

    if (!Number.isInteger(seatCount) || seatCount < 1) {
      toast.error("Enter a valid number of seats (minimum 1).");
      return;
    }

    try {
      setLoading(true);

      await addSeats(event._id, seatCount);

      toast.success("Seats added successfully!");
      onSeatsAdded();
      onClose();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add seats."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-seats-overlay">
      <section className="add-seats-modal">
        <h2>Add Seats</h2>

        <p>
          Event: <strong>{event.name}</strong>
        </p>

        <p>
          Currently available seats:{" "}
          <strong>{event.seatsAvailable}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="additional-seats">
            Number of additional seats
          </label>

          <input
            id="additional-seats"
            type="number"
            min="1"
            step="1"
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            placeholder="Enter number of seats"
            required
          />

          <div className="add-seats-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Seats"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default AddSeatsModal;
