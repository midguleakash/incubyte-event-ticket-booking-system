
import {
    createContext,
    useCallback,
    useEffect,
    useState,
} from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(
        () => localStorage.getItem("token")
    );

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");

        try {
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            localStorage.removeItem("user");
            return null;
        }
    });

    const login = useCallback((newToken, userData) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(userData));

        setToken(newToken);
        setUser(userData);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    }, []);

    useEffect(() => {
        const handleStorageChange = (event) => {
            if (event.key === "token" || event.key === "user") {
                setToken(localStorage.getItem("token"));

                const savedUser = localStorage.getItem("user");

                try {
                    setUser(savedUser ? JSON.parse(savedUser) : null);
                } catch {
                    setUser(null);
                }
            }
        };

        window.addEventListener("storage", handleStorageChange);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    const isAuthenticated = Boolean(token && user);

    const value = {
        token,
        user,
        isAuthenticated,
        isAdmin: user?.role === "admin",
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
