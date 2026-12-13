
const DashboardStats = ({ bookings }) => {
  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const upcomingBookings = bookings.filter((booking) => {
    const eventDate = booking.event?.date;
    return (
      booking.status === "confirmed" &&
      eventDate &&
      new Date(eventDate) > new Date()
    );
  }).length;

  const stats = [
    {
      icon: "🎫",
      label: "Total Bookings",
      value: totalBookings,
    },
    {
      icon: "✓",
      label: "Confirmed Bookings",
      value: confirmedBookings,
    },
    {
      icon: "📅",
      label: "Upcoming Bookings",
      value: upcomingBookings,
    },
  ];

  return (
    <section className="dashboard-stats">
      {stats.map((stat) => (
        <article className="dashboard-stat-card" key={stat.label}>
          <span className="dashboard-stat-icon">{stat.icon}</span>

          <div>
            <p>{stat.label}</p>
            <h2>{stat.value}</h2>
          </div>
        </article>
      ))}
    </section>
  );
};

export default DashboardStats;
