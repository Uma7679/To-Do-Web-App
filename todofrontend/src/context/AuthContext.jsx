import { createContext, useState } from "react";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("todo_user");
        return saved ? JSON.parse(saved) : null;
    });

    const login = ({ email, token }) => {
        const authData = { email, token };
        setUser(authData);
        localStorage.setItem("todo_user", JSON.stringify(authData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("todo_user");
    };

    const isAuthenticated = !!user?.token;

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
