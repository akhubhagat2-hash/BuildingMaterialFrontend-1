import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function VendorLayout() {

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
            <div className="ml-64 flex-1 p-6">
              <Navbar/>
              <Outlet />
            </div>
      </div>
  );
}