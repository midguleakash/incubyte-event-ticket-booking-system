
import { useEffect, useState } from "react";

import useAuth from "../../auth/hooks/useAuth";
import { getEvents } from "../../events/api/eventApi";
import { getMyBookings } from "../../bookings/api/bookingApi";

import DashboardWelcome from "../components/DashboardWelcome";
import DashboardStats from "../components/DashboardStats";
import RecentBookings from "../components/RecentBookings";
import RecommendedEvents from "../components/RecommendedEvents";

import "./UserDashboard.css";

const getList = (response) => {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.bookings)) return data.bookings;
  if (Array.isArray(data?.events)) return data.events;

  return [];
};

const UserDashboard = () => {
  const { user } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [bookingResponse, eventResponse] = await Promise.all([
          getMyBookings(),
          getEvents(),
        ]);

        setBookings(getList(bookingResponse));
        setEvents(getList(eventResponse).slice(0, 3));
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <main className="user-dashboard">
      <DashboardWelcome user={user} />

      {loading ? (
        <p className="dashboard-message">
          Loading your dashboard...
        </p>
      ) : error ? (
        <p className="dashboard-error">{error}</p>
      ) : (
        <>
          <DashboardStats bookings={bookings} />

          <RecentBookings bookings={bookings} />

          <RecommendedEvents
            events={events}
            loading={loading}
          />
        </>
      )}
    </main>
  );
};

export default UserDashboard;
