import React from "react";
import { Bell, Search, User, LogOut,} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("currentUser"));

  // Logout
  const handleLogout = () => {

    localStorage.removeItem("currentUser");

    navigate("/");
  };

  return (
    <div className="h-20 bg-white shadow-sm border-b flex items-center justify-between px-6">

      {/* Left Side */}
      <div>

        <h1 className="text-2xl font-bold text-gray-800">
          Vendor Panel
        </h1>

        <p className="text-sm text-gray-500">
          Welcome back, {user?.name || "Vendor"} 👋
        </p>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl">

          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none px-2 text-sm"
          />

        </div>

        {/* Notification */}
        <button className="relative p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition">

          <Bell size={20} className="text-gray-700" />

          <span className="absolute top-1 right-1 bg-red-500 text-white text-xs h-4 w-4 flex items-center justify-center rounded-full">
            3
          </span>

        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-xl">

          <div className="bg-blue-600 text-white h-10 w-10 rounded-full flex items-center justify-center">

            <User size={20} />

          </div>

          <div className="hidden sm:block">

            <h3 className="text-sm font-semibold text-gray-800">
              {user?.name || "Vendor"}
            </h3>

            <p className="text-xs text-gray-500">
              Vendor Account
            </p>

          </div>

        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-3 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition"
        >

          <LogOut size={20} />

        </button>

      </div>
    </div>
  );
}