import React from "react";

import { LayoutDashboard, Package, ShoppingCart, BarChart3, Users, Star, Settings, LogOut,} from "lucide-react";

import { NavLink, useNavigate,} from "react-router-dom";

export default function Sidebar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("currentUser");

    navigate("/");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/vendor",
    },
    {
      name: "Products",
      icon: Package,
      path: "/vendor/products",
    },
    {
      name: "Orders",
      icon: ShoppingCart,
      path: "/vendor/orders",
    },
    {
      name: "Analytics",
      icon: BarChart3,
      path: "/vendor/analytics",
    },
    {
      name: "Customers",
      icon: Users,
      path: "/vendor/customers",
    },
    {
      name: "Reviews",
      icon: Star,
      path: "/vendor/reviews",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/vendor/settings",
    },
  ];

  return (
    <div className="w-64 h-screen overflow-y-auto bg-gray-900 text-white flex flex-col fixed left-0 top-0">

      {/* Logo */}
      <img
        src="src/assets/images/Mobile_Logo_White_New-D_kgI1ek.svg"
        alt="logo"
        className="h-12 mb-4 mt-5"
      />

      {/* Menu */}
      <div className="flex-1 p-4 space-y-2">

        {menuItems.map((item, index) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >

              <Icon size={22} />

              <span className="font-medium">
                {item.name}
              </span>

            </NavLink>
          );
        })}
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-gray-800">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl bg-red-500 hover:bg-red-600 transition"
        >

          <LogOut size={22} />

          <span className="font-medium">
            Logout
          </span>

        </button>

      </div>
    </div>
  );
}