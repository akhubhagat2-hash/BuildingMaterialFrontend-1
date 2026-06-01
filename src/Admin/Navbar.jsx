import React from "react";
import { Menu, Search, Moon, Bell,} from "lucide-react";
import ProfileDropdown from "./ProfileDropdown";
import { useSearch } from "../Admin/SearchContext";


export default function Navbar() {
      const { search, setSearch } = useSearch();

  return (
    <div className="w-full shadow-sm px-4 sm:px-6 py-4 flex items-center justify-between rounded-none">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-4">

        {/* MENU BUTTON */}
        <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-200 transition">
          <Menu size={22} />
        </button>


        {/* SEARCH BAR */}
        <div className="hidden lg:flex relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
            console.log(e.target.value);
            setSearch(e.target.value);
            }}    
            className="w-72 xl:w-96 bg-gray-100 border border-gray-200 dark:border-gray-700 rounded-xl pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3 sm:gap-5">

        {/* DARK MODE */}
        <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-200 transition">
          <Moon size={20} />
        </button>

        {/* NOTIFICATION */}
        <button className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-200 transition">

          <Bell size={20} />

          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-blue-600"></span>
        </button>

        {/* PROFILE */}
        {/* <div className="cursor-pointer">
          <img
            src="public/favicon.png"
            alt="user"
            className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
          />
        </div> */}

        <ProfileDropdown/>

      </div>
    </div>
  );
}