import { useState, useEffect, createContext } from "react";
import { AuthContext } from "./authContext";
import { loginUser, registerUser } from "../services/UserService";
import { getToken, removeToken } from "../utils/tokenHelper.js";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token) {
      const userData = localStorage.getItem("user");
      if (userData) {
        const parsed = JSON.parse(userData);
        setUser(parsed);
        setRole(parsed.role);
        setIsAuthenticated(true);
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const token = await loginUser(credentials);
    if (token) {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      setUser(userData);
      setRole(userData.role);
      setIsAuthenticated(true);
      return token;
    }
    throw new Error("Login failed");
  };

  const register = async (userData) => {
    const result = await registerUser(userData);
    return result;
  };

  const logout = () => {
    removeToken();
    setUser(null);
    setRole(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        loading,
        login,
        logout,
        register
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;