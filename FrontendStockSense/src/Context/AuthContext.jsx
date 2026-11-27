import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [role, setRole] = useState(
        localStorage.getItem("role")
    );

    const [email, setEmail] = useState(
        localStorage.getItem("email")
    );

    const login = (response) => {

        localStorage.setItem("token", response.token);
        localStorage.setItem("role", response.role);
        localStorage.setItem("email", response.email);

        setToken(response.token);
        setRole(response.role);
        setEmail(response.email);
    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("email");

        setToken(null);
        setRole(null);
        setEmail(null);
    };

    return (
        <AuthContext.Provider
            value={{ token, role, email, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);