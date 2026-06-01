import React, { useState } from "react";
import { useCart } from "../../CartContext";
import RatingIcons from "./Icons/RatingIcons";

export default function ProductDetail({
  productDetail,
  setProductDetail,
}) {

  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  if (!productDetail) {
    return (
      <div className="p-10 text-center text-gray-500">
        No Product Selected
      </div>
    );
  }

  return (

    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Back Button */}
      <div className=" text-left">
            <button
             onClick={() => setProductDetail(null)}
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

      <div className="grid lg:grid-cols-2 gap-12">

        {/* LEFT SIDE IMAGE */}
        <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition">

          <img
            src={productDetail.image}
            alt={productDetail.Brand}
            loading="lazy"
            className="w-full h-[420px] object-contain hover:scale-105 transition duration-300"
          />

        </div>

        {/* RIGHT SIDE DETAILS */}
        <div className="flex flex-col justify-between">

          <div>

            {/* Product Category */}
            <p className="text-sm text-gray-500 mb-2">
              {productDetail.products}
            </p>

            {/* Product Title */}
            <h1 className="text-4xl font-semibold text-gray-900 mb-4">
              {productDetail.Brand}
            </h1>

            {/* Ratings */}
            <div className="flex gap-1 mb-5">
              <RatingIcons />
              <RatingIcons />
              <RatingIcons />
              <RatingIcons />
              <RatingIcons />
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">

              <span className="text-3xl font-bold text-green-600">
                ₹1
              </span>

              <span className="text-gray-400 line-through">
                ₹799
              </span>

              <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                50% OFF
              </span>

            </div>

            {/* Shipping */}
            <div className="flex items-center gap-2 text-green-700 bg-green-50 px-4 py-3 rounded-xl mb-6">

              🚚 Free shipping above ₹5,000

            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-8">

              <span className="text-gray-700 font-medium">
                Quantity
              </span>

              <div className="flex items-center border rounded-lg overflow-hidden">

                {/* Minus */}
                <button
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  className="px-4 py-2 hover:bg-gray-100 transition"
                >
                  −
                </button>

                {/* Quantity */}
                <span className="px-6 font-medium">
                  {quantity}
                </span>

                {/* Plus */}
                <button
                  onClick={() =>
                    setQuantity((prev) => prev + 1)
                  }
                  className="px-4 py-2 hover:bg-gray-100 transition"
                >
                  +
                </button>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">

              {/* Add To Cart */}
              <button
                onClick={() =>
                  addToCart({
                    ...productDetail,
                    quantity,
                  })
                }
                className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-medium"
              >
                Add to Cart
              </button>

            </div>

            {/* Trust */}
            <div className="text-sm text-gray-500 space-y-2">

              <p>🔒 Secure Checkout</p>

              <p>↩ Easy Returns</p>

              <p>✔ Trusted Quality Materials</p>

            </div>

          </div>

        </div>

      </div>

      {/* Tabs Section */}
      <div className="mt-16">

        {/* Tabs */}
        <div className="flex gap-8 border-b text-gray-500 overflow-x-auto">

          <button className="pb-3 border-b-2 border-black text-black font-medium whitespace-nowrap">
            Description
          </button>

          <button className="pb-3 hover:text-black whitespace-nowrap">
            Highlights
          </button>

          <button className="pb-3 hover:text-black whitespace-nowrap">
            Return Policy
          </button>

        </div>

        {/* Content */}
        <div className="mt-6 text-gray-600 leading-relaxed max-w-4xl">

          <p>
            High-quality construction material suitable for all types
            of residential and commercial building projects.
          </p>

          <p className="mt-4">
            Designed for durability, long-term reliability,
            and superior performance under challenging conditions.
          </p>

        </div>

      </div>

    </div>
  );
}