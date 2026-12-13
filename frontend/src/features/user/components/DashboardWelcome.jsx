
const DashboardWelcome = ({ user }) => {
  return (
    <section className="dashboard-welcome">
      <div>
        <span className="dashboard-tag">USER DASHBOARD</span>

        <h1>
          Welcome back, {user?.name || "User"}!
        </h1>

        <p>
          Manage your bookings and discover your next
          unforgettable experience.
        </p>
      </div>

      <div className="dashboard-welcome-icon">
        🎟️
      </div>
    </section>
  );
};

export default DashboardWelcome;
