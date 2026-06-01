import React, { useEffect, useState } from "react";

import { FaUserCircle, FaEnvelope, FaUserTag, FaShoppingBag, FaHeart, FaShoppingCart, FaEdit, FaSignOutAlt,} from "react-icons/fa";

export default function UsersProfile() {

  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // ================= STATES =================
  const [ordersCount, setOrdersCount] = useState(0);

  const [wishlistCount, setWishlistCount] = useState(0);

  const [cartCount, setCartCount] = useState(0);

  // ================= FETCH DATA =================
  useEffect(() => {

    if (user?._id) {

      fetchUserData();

    }

  }, []);

  const fetchUserData = async () => {

    try {

      // ================= ORDERS =================
      const ordersRes = await fetch(
        `http://localhost:5000/orders/user/${user._id}`
      );

      const ordersData = await ordersRes.json();

      console.log("Orders:", ordersData);

      setOrdersCount(
        ordersData?.orders?.length ||
        ordersData?.length ||
        0
      );


      // ================= WISHLIST =================
      const wishlistRes = await fetch(
        `http://localhost:5000/wishlist/user/${user._id}`
      );

      const wishlistData = await wishlistRes.json();

      console.log("Wishlist:", wishlistData);

      setWishlistCount(
        wishlistData?.wishlist?.length ||
        wishlistData?.items?.length ||
        wishlistData?.length ||
        0
      );


      // ================= CART =================
      const cartRes = await fetch(
        `http://localhost:5000/cart/user/${user._id}`
      );

      const cartData = await cartRes.json();

      console.log("Cart:", cartData);

      setCartCount(
        cartData?.cartItems?.length ||
        cartData?.items?.length ||
        cartData?.length ||
        0
      );

    } catch (error) {

      console.log("Profile Error:", error);

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 py-10 px-4">

      <div className="max-w-6xl mx-auto">

        {/* ================= PROFILE HEADER ================= */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* Cover */}
          <div className="h-56 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 relative">

            {/* Avatar */}
            <div className="absolute -bottom-16 left-10">

              <div className="w-36 h-36 rounded-full border-[6px] border-white bg-white shadow-2xl flex items-center justify-center">

                <FaUserCircle className="text-[110px] text-indigo-600" />

              </div>

            </div>

          </div>

          {/* ================= CONTENT ================= */}
          <div className="pt-24 pb-10 px-10">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              {/* Left */}
              <div>

                <h1 className="text-4xl font-bold text-gray-800 tracking-tight">
                  {user?.full_name || "User"}
                </h1>

                <p className="text-gray-500 mt-2 text-lg">
                  Welcome to your Profile
                </p>

                <div className="mt-5 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold capitalize">

                  <FaUserTag />

                  {user?.role}

                </div>

              </div>

              {/* Right Buttons */}
              <div className="flex flex-wrap gap-4">

                <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 text-white font-medium hover:bg-blue-800 transition-all duration-300 shadow-md">

                  <FaEdit />

                  Edit Profile

                </button>

                <button
                  onClick={() => {

                    localStorage.removeItem("currentUser");

                    window.location.href = "/";

                  }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition-all duration-300 shadow-md"
                >

                  <FaSignOutAlt />

                  Logout

                </button>

              </div>

            </div>

            {/* ================= INFO CARDS ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

              {/* Email */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">

                    <FaEnvelope className="text-2xl text-blue-700" />

                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Email Address
                    </p>

                    <h3 className="text-lg font-semibold text-gray-800">
                      {user?.email}
                    </h3>

                  </div>

                </div>

              </div>

              {/* Role */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center">

                    <FaUserTag className="text-2xl text-green-700" />

                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Account Role
                    </p>

                    <h3 className="text-lg font-semibold text-gray-800 capitalize">
                      {user?.role}
                    </h3>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= STATS ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">

              {/* Orders */}
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-100 flex items-center justify-center">

                  <FaShoppingBag className="text-3xl text-blue-700" />

                </div>

                <h2 className="text-lg font-semibold text-gray-700 mt-5">
                  My Orders
                </h2>

                <p className="text-5xl font-bold text-blue-700 mt-3">
                  {ordersCount}
                </p>

              </div>

              {/* Wishlist */}
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-pink-100 flex items-center justify-center">

                  <FaHeart className="text-3xl text-pink-600" />

                </div>

                <h2 className="text-lg font-semibold text-gray-700 mt-5">
                  Wishlist
                </h2>

                <p className="text-5xl font-bold text-pink-600 mt-3">
                  {wishlistCount}
                </p>

              </div>

              {/* Cart */}
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-green-100 flex items-center justify-center">

                  <FaShoppingCart className="text-3xl text-green-600" />

                </div>

                <h2 className="text-lg font-semibold text-gray-700 mt-5">
                  Cart Items
                </h2>

                <p className="text-5xl font-bold text-green-600 mt-3">
                  {cartCount}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}