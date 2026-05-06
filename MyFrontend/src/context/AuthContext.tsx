import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { AuthContextType, User } from "../../interfaces/AuthTypes";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Check localStorage/sessionStorage on app load
  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const userJson = localStorage.getItem("user") || sessionStorage.getItem("user");

    if (token) setLoggedIn(true);
    if (userJson) {
      try {
        setUser(JSON.parse(userJson));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const login = (token: string, remember: boolean = true, userObj: User | null = null) => {
    if (remember) {
      localStorage.setItem("token", token);
      if (userObj) localStorage.setItem("user", JSON.stringify(userObj));
    } else {
      sessionStorage.setItem("token", token);
      if (userObj) sessionStorage.setItem("user", JSON.stringify(userObj));
    }
    setLoggedIn(true);
    if (userObj) setUser(userObj);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setLoggedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ loggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
