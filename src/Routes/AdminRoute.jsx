import React from "react";
import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
}