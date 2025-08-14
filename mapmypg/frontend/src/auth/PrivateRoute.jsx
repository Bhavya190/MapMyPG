import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "./AuthContext";

export default function PrivateRoute() {
  const { auth } = useContext(AuthContext);
  return auth.access ? <Outlet /> : <Navigate to="/login" />;
}
