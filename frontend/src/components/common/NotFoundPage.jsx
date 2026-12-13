import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import ROUTES from "../../routes/routePaths";
import "./NotFoundPage.css";

const NotFoundPage = () => {
    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <h1>404</h1>

                <h2>Oops! Page Not Found</h2>

                <p>
                    The page you are looking for doesn't exist
                    or may have been moved.
                </p>

                <div className="not-found-actions">
                    <Link to={ROUTES.HOME} className="not-found-btn primary">
                        <Home size={18} />
                        Go Home
                    </Link>

                    <button
                        className="not-found-btn secondary"
                        onClick={() => window.history.back()}
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;