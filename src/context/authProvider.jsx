import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser, getToken } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token) {
      const data = getCurrentUser();
      setUser(data);
    }
    setLoading(false);
  }, []);

  const loginAuth = (userData) => {
    setUser(userData);
  };

  const logoutAuth = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginAuth,
        logoutAuth,
        isAuthenticated: user !== null,
        isReceptionisit: user?.role === "receptionist",
        isAdmin: user?.role === "admin",
        isDoctor: user?.role === "doctor",
        isPatient: user?.role === "patient",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
