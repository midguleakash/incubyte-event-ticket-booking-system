
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { loginUser } from "../api/authApi";
import useAuth from "../hooks/useAuth";
import ROUTES from "../../../routes/routePaths";

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);

        try {
            const response = await loginUser(formData);

            if (!response.success) {
                throw new Error(response.message || "Login failed");
            }

            const { token, user } = response.data;

            login(token, user);
            toast.success("Login successful!");

            const destination =
                location.state?.from?.pathname ||
                (user.role === "admin" ? ROUTES.ADMIN : ROUTES.EVENTS);

            navigate(destination, { replace: true });
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to login"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Welcome Back</h1>
                <p>Login to your account</p>

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p>
                    Don't have an account?{" "}
                    <Link to={ROUTES.REGISTER}>Register</Link>
                </p>
            </form>
        </div>
    );
};

export default LoginPage;
