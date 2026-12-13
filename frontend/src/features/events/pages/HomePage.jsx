
import { useEffect, useState } from "react";

import { getEvents } from "../api/eventApi";

import HeroSection from "../components/HeroSection";
import CategorySection from "../components/CategorySection";
import FeaturedEvents from "../components/FeaturedEvents";
import BenefitsSection from "../components/BenefitsSection";
import HomeCTA from "../components/HomeCTA";

import "./HomePage.css";

const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeaturedEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getEvents();
        setEvents((response.data || []).slice(0, 3));
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedEvents();
  }, []);

  return (
    <main className="home-page">
      <HeroSection />

      <CategorySection />

      <FeaturedEvents
        events={events}
        loading={loading}
        error={error}
      />

      <BenefitsSection />

      <HomeCTA />
    </main>
  );
};

export default HomePage;
