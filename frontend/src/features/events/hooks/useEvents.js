
import { useCallback, useEffect, useState } from "react";
import { getEvents, searchEvents } from "../api/eventApi";

const useEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchEvents = useCallback(async (filters = {}) => {
        setLoading(true);
        setError("");

        try {
            const hasFilters = Object.values(filters).some(
                (value) => value !== "" && value !== undefined
            );

            const response = hasFilters
                ? await searchEvents(filters)
                : await getEvents();

            if (!response.success) {
                throw new Error("Unable to fetch events");
            }

            setEvents(response.data || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Something went wrong"
            );
            setEvents([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    return {
        events,
        loading,
        error,
        fetchEvents,
    };
};

export default useEvents;
