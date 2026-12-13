
import { useState } from "react";
import EventCard from "../components/EventCard";
import useEvents from "../hooks/useEvents";
import "./EventsPage.css";

const initialFilters = {
    name: "",
    category: "",
    venue: "",
    startDate: "",
    endDate: "",
    minPrice: "",
    maxPrice: "",
};

const EventsPage = () => {
    const [filters, setFilters] = useState(initialFilters);

    const { events, loading, error, fetchEvents } = useEvents();

    const handleChange = (event) => {
        setFilters({
            ...filters,
            [event.target.name]: event.target.value,
        });
    };

    const handleSearch = (event) => {
        event.preventDefault();

        const cleanedFilters = Object.fromEntries(
            Object.entries(filters).filter(
                ([, value]) => value !== ""
            )
        );

        fetchEvents(cleanedFilters);
    };

    const handleReset = () => {
        setFilters(initialFilters);
        fetchEvents();
    };

    return (
        <main className="events-page">
            <section className="events-hero">
                <span>FIND YOUR NEXT EXPERIENCE</span>
                <h1>Discover Amazing Events</h1>
                <p>
                    Explore concerts, conferences, sports and theatre
                    events. Find your experience and book your tickets.
                </p>
            </section>

            <section className="events-container">
                <form className="event-search-form" onSubmit={handleSearch}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Search event name"
                        value={filters.name}
                        onChange={handleChange}
                    />

                    <select
                        name="category"
                        value={filters.category}
                        onChange={handleChange}
                    >
                        <option value="">All Categories</option>
                        <option value="concert">Concert</option>
                        <option value="conference">Conference</option>
                        <option value="sports">Sports</option>
                        <option value="theatre">Theatre</option>
                    </select>

                    <input
                        type="text"
                        name="venue"
                        placeholder="Search venue"
                        value={filters.venue}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="minPrice"
                        placeholder="Min price"
                        min="0"
                        value={filters.minPrice}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="maxPrice"
                        placeholder="Max price"
                        min="0"
                        value={filters.maxPrice}
                        onChange={handleChange}
                    />

                    <div className="date-input-group">
                        <label htmlFor="startDate">Start Date</label>
                        <input
                            type="date"
                            id="startDate"
                            name="startDate"
                            value={filters.startDate}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="date-input-group">
                        <label htmlFor="endDate">End Date</label>
                        <input
                            type="date"
                            id="endDate"
                            name="endDate"
                            value={filters.endDate}
                            min={filters.startDate || undefined}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit">Search Events</button>
                    <button
                        type="button"
                        className="reset-button"
                        onClick={handleReset}
                    >
                        Reset
                    </button>
                </form>

                <div className="events-heading">
                    <div>
                        <h2>Upcoming Events</h2>
                        <p>{events.length} events found</p>
                    </div>
                </div>

                {loading && (
                    <div className="events-message">
                        Loading events...
                    </div>
                )}

                {!loading && error && (
                    <div className="events-message error-message">
                        <p>{error}</p>
                        <button onClick={() => fetchEvents(filters)}>
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && events.length === 0 && (
                    <div className="events-message">
                        <h3>No events found</h3>
                        <p>Try changing your search filters.</p>
                    </div>
                )}

                {!loading && !error && events.length > 0 && (
                    <div className="events-list-grid">
                        {events.map((event) => (
                            <EventCard
                                key={event._id}
                                event={event}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
};

export default EventsPage;
