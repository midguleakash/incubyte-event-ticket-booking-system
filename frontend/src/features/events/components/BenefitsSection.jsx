
const benefits = [
  {
    icon: "⚡",
    title: "Easy Booking",
    description: "Find and book your favourite events with ease.",
  },
  {
    icon: "🔒",
    title: "Secure Account",
    description: "Sign in and manage your bookings securely.",
  },
  {
    icon: "🎟️",
    title: "Manage Tickets",
    description: "View your bookings and manage cancellations.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="benefits-section">
      <span className="section-tag">WHY EVENTHUB?</span>
      <h2>Your Events, Made Easier</h2>

      <div className="benefits-grid">
        {benefits.map((benefit) => (
          <div key={benefit.title}>
            <span>{benefit.icon}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BenefitsSection;
