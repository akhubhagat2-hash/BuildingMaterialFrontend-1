import React from "react";
import { Navigate } from "react-router-dom";

export default function VendorRoute({ children }) {

  const user = JSON.parse(localStorage.getItem("currentUser"));

  // Check Vendor Login
  if (!user || user.role !== "vendor") {
    return <Navigate to="/" />;
  }

  return children;
}