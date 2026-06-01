import React, { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"
import CartSkeleton from "./Dashboard/components/Skeleton/CartSkeleton";


export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, totalItems, totalPrice,} = useCart();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
  setTimeout(() => {
  setLoading(false);
  }, 1500);
}, []);

if (loading) {
  return <CartSkeleton/>;
}

  return (
    <motion.div className="bg-gray-50 min-h-screen py-10"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
    >

  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <h2 className="text-3xl font-bold text-gray-900 mb-8">
      🛒 Shopping Cart
    </h2>

    {cart.length === 0 ? (
      <div className="text-center mt-24">
        <p className="text-2xl text-gray-400 mb-4">Your cart is empty</p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition shadow"
        >
          Continue Shopping
        </button>
      </div>
    ) : (
      <div className="grid md:grid-cols-3 gap-8">

        {/* LEFT - CART ITEMS */}
        <div className="md:col-span-2 space-y-5">

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition"
            >

              {/* LEFT SIDE */}
              <div className="flex items-center gap-5">

                <img
                  src={
                    item.image
                      ? item.image.startsWith("/")
                        ? item.image
                        : `/${item.image}`
                      : "/placeholder.png"
                  }
                  className="w-28 h-28 object-contain border rounded-xl p-2 bg-gray-50"
                />

                <div>
                  <h4 className="font-semibold text-lg text-gray-800">
                    {item.Brand || item.brand}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.products || item.product}
                  </p>

                  <p className="text-blue-600 font-bold mt-2 text-lg">
                    ₹{item.price || 1}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm mt-2 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex items-center justify-between sm:flex-col gap-4 mt-4 sm:mt-0">

                {/* Quantity */}
                <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-full shadow-inner">
                  <button
                    onClick={() => updateQty(item.id, "dec")}
                    disabled={item.qty <= 1}
                    className="text-lg font-bold px-2 disabled:opacity-40"
                  >
                    −
                  </button>

                  <span className="font-semibold text-gray-800">
                    {item.qty}
                  </span>

                  <button
                    onClick={() => updateQty(item.id, "inc")}
                    className="text-lg font-bold px-2"
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <p className="font-bold text-lg text-gray-900">
                  ₹{(item.price || 1) * item.qty}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* RIGHT - SUMMARY */}
        <div className="bg-white p-6 rounded-2xl shadow-lg h-fit sticky top-6 border">

          <h3 className="text-xl font-semibold mb-5 text-gray-800">
            Order Summary
          </h3>

          <div className="space-y-3 text-gray-600">

            <div className="flex justify-between">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between text-green-600">
              <span>Delivery</span>
              <span>Free</span>
            </div>

          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg text-gray-900">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="w-full mt-6 bg-linear-to-r from-blue-600 to-blue-700 text-white py-3 rounded-full font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={clearCart}
            className="w-full mt-3 border py-2 rounded-full hover:bg-gray-100 transition"
          >
            Clear Cart
          </button>

        </div>

      </div>
    )}

  </div>

</motion.div>
  );
}