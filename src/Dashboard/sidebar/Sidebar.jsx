import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { HomeIcon, Square2StackIcon, TicketIcon, MegaphoneIcon, Cog6ToothIcon,} from "@heroicons/react/24/solid";

import { HeartIcon } from "@heroicons/react/20/solid";

import { useCart } from "../../CartContext";
import { useWishlist } from "../components/WishlistContext";
import { authAPI } from "../../api/axios"; // ADD THIS

function Sidebar() {

  const navigate = useNavigate();

  const { wishlist } = useWishlist();

  // UPDATED LOGOUT
  const handleLogout = async () => {

    try {

      await authAPI.post("/logout");

    } catch (error) {

      console.log(error);

    } finally {

      localStorage.removeItem("user");

      localStorage.removeItem("currentUser");

      localStorage.removeItem("token");

      window.dispatchEvent(new Event("storage"));

      navigate("/");

      window.location.reload();

    }
  };

  const menu = [
    { name: "Products", icon: Square2StackIcon, path: "/steeltable" },
    { name: "Orders", icon: TicketIcon, path: "/orders" },
    { name: "Wishlist", icon: HeartIcon, path: "/wishlist", showCount: true },
    { name: "Contact", icon: MegaphoneIcon, path: "/contact" },
  ];

  return (
    <div className="fixed top-20 left-0 h-[calc(100vh-80px)] w-48 bg-linear-to-b from-[#7595e0] to-[#000209] text-white shadow-xl border-r border-white/10">

      {/* LOGO / TITLE */}
      <div className=" ml-3 px-6 py-4 text-xl font-semibold ">
        Dashboard
      </div>

      <div className="tracking-wide border-b border-white/20"></div>

      {/* MENU */}
      <ul className="p-4 space-y-2">
        {menu.map((item, index) => {

          const Icon = item.icon;

          return (
            <li key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group
                  ${isActive ? "bg-blue-600 shadow-lg" : "hover:bg-white/10"}`
                }
              >

                {/* LEFT SIDE */}
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 group-hover:scale-110 transition" />

                  <span className="text-sm font-medium tracking-wide">
                    {item.name}
                  </span>
                </div>

                {/* BADGE */}
                {item.showCount && (
                  <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {wishlist?.length || 0}
                  </span>
                )}

              </NavLink>
            </li>
          );
        })}
      </ul>

      {/* Logout Button */}
      <div className="absolute bottom-2 w-full px-4">

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-600 w-full transition"
        >

          <Cog6ToothIcon className="h-5 w-5" />

          Logout

        </button>

      </div>

    </div>
  );
}

export default Sidebar;