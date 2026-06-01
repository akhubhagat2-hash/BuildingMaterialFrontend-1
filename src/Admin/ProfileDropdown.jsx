import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, NotebookPen, FileText, LogOut,} from "lucide-react";

export default function ProfileDropdown() {
    
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();

  // CLOSE DROPDOWN OUTSIDE CLICK
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("currentUser");

    window.dispatchEvent(new Event("storage"));

    navigate("/");
  };


  return (
    <div className="relative" ref={dropdownRef}>

      {/* PROFILE IMAGE */}
      <button onClick={() => setOpen(!open)}>
        <img
          src="public/favicon.png"
          alt="profile"
          className="w-10 h-10 rounded-full border-2 border-gray-200 cursor-pointer"
        />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-fadeIn">

          {/* MENU ITEMS */}
          <div className="py-3">

            <a
              href="/profile"
              className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 transition group"
            >
              <User
                size={20}
                className="text-gray-500 group-hover:text-blue-600"
              />

              <span className="text-gray-700 group-hover:text-blue-600">
                My Profile
              </span>
            </a>

            <a
              href="/notes"
              className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 transition group"
            >
              <NotebookPen
                size={20}
                className="text-gray-500 group-hover:text-blue-600"
              />

              <span className="text-gray-700 group-hover:text-blue-600">
                My Notes
              </span>
            </a>

            <a
              href="/blogs"
              className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 transition group"
            >
              <FileText
                size={20}
                className="text-gray-500 group-hover:text-blue-600"
              />

              <span className="text-gray-700 group-hover:text-blue-600">
                My Blogs
              </span>
            </a>
          </div>

          {/* DIVIDER */}
          <div className="border-t"></div>

          {/* LOGOUT */}
          <div className="p-4">

            <button onClick={handleLogout}
             className="w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition py-2 rounded-lg">

              <LogOut size={18} />

              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}