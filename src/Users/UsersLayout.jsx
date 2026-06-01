import React from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../Dashboard/sidebar/Sidebar";
import Navbar from "../Dashboard/Navbar";

export default function UserLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <div className="w-64">
        <Sidebar />
      </div>

      {/* Main */}
      <div className="flex-1">

        <Navbar />

        <main className="p-4">
          <Outlet />
        </main>

      </div>
    </div>
  );
}