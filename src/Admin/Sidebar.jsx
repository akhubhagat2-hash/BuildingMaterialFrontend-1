import React, { useState } from "react";
import { Link, useLocation, useNavigate,} from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, Layers, LogOut, ChevronDown,} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  // DROPDOWN STATES
  const [openMenu, setOpenMenu] = useState({
    products: false,
    orders: false,
    users: false,
  });

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("currentUser");

    window.dispatchEvent(new Event("storage"));

    navigate("/");
  };

  return (
    <div className="w-64 h-screen fixed left-0 top-0 bg-blue-700 text-white p-5 overflow-y-auto">
      
      {/* LOGO */}
      <img
        src="src/assets/images/Mobile_Logo_White_New-D_kgI1ek.svg"
        alt="logo"
        className="ml-2.5 h-12 mb-5"
      />

      <div className="space-y-2">

        {/* DASHBOARD */}
        <Link
          to="/admin"
          className={`flex items-center gap-3 p-3 rounded-lg transition ${
            location.pathname === "/admin"
              ? "bg-white text-blue-700"
              : "hover:bg-blue-600"
          }`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        {/* PRODUCTS DROPDOWN */}
        <div>
          <button
            onClick={() => toggleMenu("products")}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-blue-600 transition"
          >
            <span className="flex items-center gap-3">
              <Package size={20} />
              Products
            </span>

            <ChevronDown
              size={18}
              className={`transition-transform duration-300 ${
                openMenu.products ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              openMenu.products
                ? "max-h-40 opacity-100 mt-1"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="ml-8 space-y-1">

              <Link to="/admin/products"
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
              location.pathname === "/admin/products"
              ? "bg-white text-blue-700"
              : "hover:bg-blue-600"
            }`}
          >
              Product List
            </Link>

              {/* <Link
                to="/admin/products"
                className="block py-2 px-3 rounded-lg text-sm hover:bg-blue-600"
              >
                Add Product
              </Link> */}

            </div>
          </div>
        </div>

        {/* ORDERS DROPDOWN */}
        <div>
          <button
            onClick={() => toggleMenu("orders")}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-blue-600 transition"
          >
            <span className="flex items-center gap-3">
              <ShoppingCart size={20} />
              Orders
            </span>

            <ChevronDown
              size={18}
              className={`transition-transform duration-300 ${
                openMenu.orders ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              openMenu.orders
                ? "max-h-40 opacity-100 mt-1"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="ml-8 space-y-1">

              <Link to="/admin/orders"
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
              location.pathname === "/admin/orders"
              ? "bg-white text-blue-700"
              : "hover:bg-blue-600"
            }`}
          >
              All Orders
            </Link>

              {/* <Link to="/admin/orders"
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
              location.pathname === "/admin/orders"
              ? "bg-white text-blue-700"
              : "hover:bg-blue-600"
            }`}
          >
              Pending Orders
            </Link> */}

            </div>
          </div>
        </div>

        {/* USERS DROPDOWN */}
        <div>
          <button
            onClick={() => toggleMenu("users")}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-blue-600 transition"
          >
            <span className="flex items-center gap-3">
              <Users size={20} />
              Users & Roles
            </span>

            <ChevronDown
              size={18}
              className={`transition-transform duration-300 ${
                openMenu.users ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              openMenu.users
                ? "max-h-40 opacity-100 mt-1"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="ml-8 space-y-1">

              <Link to="/admin/users"
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
              location.pathname === "/admin/users"
              ? "bg-white text-blue-700"
              : "hover:bg-blue-600"
            }`}
          >
              User List
            </Link>

              <Link to="/admin/roles"
                className={`flex items-center gap-3 p-3 rounded-lg transition ${
              location.pathname === "/admin/roles"
              ? "bg-white text-blue-700"
              : "hover:bg-blue-600"
            }`}
              >
                Roles & Permissions
              </Link>

            </div>
          </div>
        </div>

        {/* CATEGORIES */}
        <Link
          to="/admin/categories"
          className={`flex items-center gap-3 p-3 rounded-lg transition ${
            location.pathname === "/admin/categories"
              ? "bg-white text-blue-700"
              : "hover:bg-blue-600"
          }`}
        >
          <Layers size={20} />
          Categories
        </Link>
      </div>

      {/* LOGOUT */}
      <div className="absolute bottom-5 left-0 w-full px-5">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-600 w-full transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}