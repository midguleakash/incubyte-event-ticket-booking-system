
import { Link } from "react-router-dom";
import ROUTES from "../../../routes/routePaths";

const categories = [
  { icon: "🎵", name: "Music & Concerts" },
  { icon: "💻", name: "Technology" },
  { icon: "⚽", name: "Sports" },
  { icon: "🎭", name: "Theatre" },
];

const CategorySection = () => {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <div>
          <span className="section-tag">EXPLORE</span>
          <h2>Browse by Category</h2>
        </div>

        <Link to={ROUTES.EVENTS}>View all events →</Link>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            to={ROUTES.EVENTS}
            className="category-card"
            key={category.name}
          >
            <span>{category.icon}</span>
            <h3>{category.name}</h3>
            <small>Explore events →</small>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
