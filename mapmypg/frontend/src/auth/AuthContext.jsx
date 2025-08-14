import React from "react";
import { setupInterceptors, axiosInstance } from "../api/axios";

export const AuthContext = React.createContext();

export default function AuthProvider({ children }) {
  const [auth, setAuth] = React.useState(() => {
    const refresh = localStorage.getItem("refresh");
    return { access: null, refresh };
  });

  const login = async (username, password) => {
    const res = await axiosInstance.post("/api/token/", { username, password });
    localStorage.setItem("refresh", res.data.refresh);
    setAuth({ access: res.data.access, refresh: res.data.refresh });
  };

  const logout = () => {
    localStorage.removeItem("refresh");
    setAuth({ access: null, refresh: null });
  };

  React.useEffect(() => {
    setupInterceptors(auth, setAuth, logout);
  }, [auth]);

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
