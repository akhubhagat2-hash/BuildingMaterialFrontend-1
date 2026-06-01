import React, { useState, useEffect } from "react";
import { FaHeart, FaTrash, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useWishlist } from "./WishlistContext";
import { useCart } from "../../CartContext";
import RatingIcons from "./Icons/RatingIcons";
import { motion } from "framer-motion"
import WishlistSkeleton from "./Skeleton/WishlistSkeleton";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const getId = (item) =>
    item?.id || item?._id || item?.productId || item?.slug;


  const [loading, setLoading] = useState(true);
    
      useEffect(() => {
      setTimeout(() => {
      setLoading(false);
      }, 1500);
    }, []);
    
    if (loading) {
      return <WishlistSkeleton/>;
    }
  

  return (
    <motion.div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-6"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
    >
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <h2 className="text-xl md:text-3xl font-bold text-gray-800 flex items-center gap-3">
          My Wishlist
          <span className="bg-blue-500 text-white text-sm px-3 py-1 rounded-full">
            {wishlist.length}
          </span>
        </h2>

        <button
        onClick={() => window.history.back()}
        className="flex items-center gap-2 mb-6 px-4 py-2 bg-white shadow-md rounded-full hover:bg-blue-600 hover:text-white transition group"
        >
        <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 group-hover:-translate-x-1 transition"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>

        <span className="font-medium">Back</span>
        </button>
      </div>

      {/* Empty State */}
      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-24 text-center">
          <FaHeart className="text-gray-300 text-7xl mb-5 animate-pulse" />

          <h2 className="text-3xl font-bold text-gray-600">
            Your Wishlist is Empty
          </h2>

          <p className="text-gray-500 mt-3">
            Save your favorite products here ❤️
          </p>

          <Link
            to="/dashboard"
            className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        
        /* Products Grid */
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((item) => (
    <div
      key={getId(item)}
      className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group"
    >
              
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/fallback.png"}
                  alt={item.Brand}
                  className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                />

                <button
                  onClick={() => removeFromWishlist(item)}
                  className="absolute top-3 right-3 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 shadow-md"
                >
                  <FaTrash />
                </button>
              </div>

              {/* Details */}
              <div className="p-4">
                <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
                  {item.Brand}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {item.products}
                </p>

                {/* Price */}
                <div>
                    <span className="price">₹1</span>
                    <span className="old-price">₹799</span>
                  </div>

                {/* Rating */}
                <div className="flex gap-1 justify-end mt-2">
                  <RatingIcons />
                  <RatingIcons />
                  <RatingIcons />
                  <RatingIcons />
                  <RatingIcons />
                </div>

                {/* Button */}
                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => addToCart(item)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                  >
                    <FaShoppingCart />
                    Add Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}