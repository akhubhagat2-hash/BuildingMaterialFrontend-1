import React from "react";
import Skeleton from "./Skeleton";

export default function WishlistSkeleton() {
  return (
    <div className="bg-gray-50 min-h-screen py-10 animate-pulse">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="flex items-center justify-between mb-10">

          <div>
            <Skeleton className="h-10 w-64 rounded-lg mb-3" />
            <Skeleton className="h-5 w-52 rounded" />
          </div>

          <Skeleton className="h-12 w-40 rounded-xl" />
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {Array(8)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden"
              >

                {/* Product Image */}
                <div className="relative">

                  <Skeleton className="w-full h-64" />

                  {/* Heart Button */}
                  <Skeleton className="absolute top-4 right-4 w-10 h-10 rounded-full" />
                </div>

                {/* Content */}
                <div className="p-5">

                  {/* Category */}
                  <Skeleton className="h-4 w-24 rounded mb-4" />

                  {/* Product Name */}
                  <Skeleton className="h-6 w-full rounded mb-3" />

                  <Skeleton className="h-6 w-5/6 rounded mb-5" />

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-5">

                    <Skeleton className="h-6 w-24 rounded" />

                    <Skeleton className="h-5 w-16 rounded" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-6">

                    {Array(5)
                      .fill(0)
                      .map((_, star) => (
                        <Skeleton
                          key={star}
                          className="w-5 h-5 rounded"
                        />
                      ))}

                    <Skeleton className="h-4 w-12 rounded ml-2" />
                  </div>

                  {/* Buttons */}
                  <div className="space-y-3">

                    <Skeleton className="h-12 w-full rounded-xl" />

                    <Skeleton className="h-12 w-full rounded-xl" />
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Bottom Recommendation Section */}
        <div className="mt-20">

          {/* Heading */}
          <div className="mb-10">

            <Skeleton className="h-10 w-72 rounded-lg mb-4" />

            <Skeleton className="h-5 w-96 rounded" />
          </div>

          {/* Recommended Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {Array(4)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden"
                >

                  <Skeleton className="w-full h-56" />

                  <div className="p-5">

                    <Skeleton className="h-5 w-24 rounded mb-4" />

                    <Skeleton className="h-6 w-full rounded mb-3" />

                    <Skeleton className="h-6 w-4/6 rounded mb-5" />

                    <Skeleton className="h-12 w-full rounded-xl" />
                  </div>
                </div>
              ))}
          </div>
        </div>

      </div>
    </div>
  );
}