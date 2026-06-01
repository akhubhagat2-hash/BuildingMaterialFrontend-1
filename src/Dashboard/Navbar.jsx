import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/images/Mobile_Logo_White_New-D_kgI1ek.svg';
import "../assets/style/Navbar.css";
import { useCart } from "../CartContext";
import AuthPage from './components/Signup';

function Navbar() {
  const { cart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleClick(e);
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search?q=${search}`);
  };

  const handleLogout = () => {
  localStorage.removeItem("user");       
  localStorage.removeItem("currentUser");

  window.dispatchEvent(new Event("storage"));
  navigate("/");
};

  return (
    <nav className="w-full bg-[#1A56B1] text-white sticky top-0 z-50 overflow-x-hidden">
      
      {/* MAIN CONTAINER */}
      <div className="w-full mx-auto px-4 md:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* LOGO */}
       <Link to="/" className="flex items-center">
       <img
       src={logo}
       alt="logo"
       className={`h-10 sm:h-12 w-auto object-contain 
      ${user ? "xl:ml-0" : "xl:ml-32"}`}
      />
      </Link>

        {/* CENTER MENU */}
        <ul
          className="hidden md:flex items-center lg:gap-1 xl:gap-2 xl:ml-90 text-xs md:text-xs lg:text-base font-medium text-gray-200 flex-1 justify-center"
        >
          {[
            { name: "About", path: "/about" },
            { name: "Services", path: "/services" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full transition-all duration-300 
                  ${
                    isActive
                      ? "bg-white text-black shadow-md"
                      : "hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}

          {/* CART */}
          <li>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
                ${
                  isActive
                    ? "bg-white text-black shadow-md"
                    : "hover:bg-white/10 hover:text-white"
                }`
              }
            >
              
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
                />
              </svg>

              <span>Cart</span>

              <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            </NavLink>
          </li>

          
          <li className="relative">
            <form
              onSubmit={handleClick}
              className="flex items-center bg-white/10 px-2 py-2.5 rounded-full"
            >

              <svg
                onClick={handleClick}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4 cursor-pointer text-gray-300"
              >
                <path
                  fillRule="evenodd"
                  d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                  clipRule="evenodd"
                />
              </svg>

              <input
                className="ml-2 w-20 sm:w-28 lg:w-32 bg-transparent text-white placeholder-gray-200 outline-none text-sm"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search..."
              />
            </form>
          </li>
        </ul>

      <div className="hidden md:flex items-center gap-3 px-2 xl:mr-30">

  {user ? (
    
    <Link to="/usersprofile" className="flex items-center gap-3 cursor-pointer">
      
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 font-medium text-sm shadow">
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
          {user?.full_name?.charAt(0).toUpperCase()}
        </div>
        <span>{user?.full_name}</span>
      </div>

      
    <NavLink
      to="/logout"
      onClick={handleLogout}
      className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
      isActive
        ? "bg-white text-black shadow-md"
        : "hover:bg-white/10 hover:text-white"
        }`
      }
    >
      Logout
    </NavLink>

    </Link>
  ) : (
    
    <button
      onClick={() => setShowLogin(true)}
      className="flex items-center gap-2 px-5 py-2 rounded-full bg-linear-to-r from-indigo-600 to-blue-600 text-white font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 ease-in-out active:scale-95"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 12c2.76 0 5-2.24 5-5S14.76 2 12 2 7 4.24 7 7s2.24 5 5 5Zm0 2c-3.33 0-10 1.67-10 5v1h20v-1c0-3.33-6.67-5-10-5Z" />
      </svg>
      <span>Login</span>
    </button>
  )}

</div>
      </div>

      {/* MOBILE MENU BUTTON */}
      <div className="md:hidden px-4 pb-2">
        <button onClick={() => setIsOpen(!isOpen)}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            strokeWidth={1.5} className="size-6" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>

      {/* MOBILE DRAWER (unchanged) */}
      <div
        className={`fixed top-0 right-0 w-72 h-full bg-blue-700 text-white z-50 p-6 shadow-lg transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="text-2xl mb-6 p-2 rounded-full transition duration-300 hover:bg-gray-200 hover:text-red-500"
          onClick={() => setIsOpen(false)}
        >
          ✕
        </button>


        <ul className="flex flex-col gap-6 text-lg font-semibold">
          <li>
  <NavLink
    to="/about"
    className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
       ${isActive
         ? "bg-white text-black shadow-md"
         : "hover:bg-white/10 hover:text-white"}`
    }
  >
    <span>About</span>
  </NavLink>
</li>
          <li>
  <NavLink
    to="/services"
    className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
       ${isActive
         ? "bg-white text-black shadow-md"
         : "hover:bg-white/10 hover:text-white"}`
    }
  >
    <span>Services</span>
  </NavLink>
</li>
          <li>
  <NavLink
    to="/contact"
    className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
       ${isActive
         ? "bg-white text-black shadow-md"
         : "hover:bg-white/10 hover:text-white"}`
    }
  >
    <span>Contact</span>
  </NavLink>
</li>
          <li>
  <NavLink
    to="/cart"
    className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
       ${isActive
         ? "bg-white text-black shadow-md"
         : "hover:bg-white/10 hover:text-white"}`
    }
  >
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
      />
    </svg>

    <span>Cart</span>

    {/* <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
      {cart.length}
    </span> */}
  </NavLink>
</li>
        <li>
  <NavLink
    to="/wishlist"
    className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300
       ${isActive
         ? "bg-white text-black shadow-md"
         : "hover:bg-white/10 hover:text-white"}`
    }
  >
    <div className="relative flex items-center gap-2">

      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
        strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
        />
      </svg>

      <span>Wishlist</span>

      {/* 🔥 COUNT BADGE */}
      {/* {wishlist.length > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
          {wishlist.length}
        </span>
      )} */}

    </div>
  </NavLink>
</li>


        </ul>

        <div className="flex flex-col gap-3 px-2 mt-4">

       {user ? (

    <div className="flex flex-col gap-3">

      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 font-medium text-sm shadow">
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <span>{user?.name}</span>
      </div>

      <NavLink
        to="/logout"
        onClick={handleLogout}
        className={({ isActive }) =>
          `flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
            isActive
              ? "bg-white text-black shadow-md"
              : "hover:bg-white/10 hover:text-white"
          }`
        }
      >
        Logout
      </NavLink>

    </div>

  ) : (

    <button
      onClick={() => setShowLogin(true)}
      className="flex items-center gap-2 px-5 py-2 rounded-full bg-linear-to-r from-indigo-600 to-blue-600 text-white font-semibold text-sm shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 ease-in-out active:scale-95"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
      >
        <path d="M12 12c2.76 0 5-2.24 5-5S14.76 2 12 2 7 4.24 7 7s2.24 5 5 5Zm0 2c-3.33 0-10 1.67-10 5v1h20v-1c0-3.33-6.67-5-10-5Z" />
      </svg>

      <span>Login</span>
    </button>

  )}

</div>


      </div>


      <AuthPage
  show={showLogin}
  onClose={() => setShowLogin(false)}
/>



    </nav>
  );
}

export default Navbar;



