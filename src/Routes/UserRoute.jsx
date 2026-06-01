import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function UserRoute() {

  const user = JSON.parse(localStorage.getItem("currentUser"));

  // Check User Login
  if (!user || user.role !== "user") {
    return <Navigate to="/" />;
  }

  return <Outlet />;
}