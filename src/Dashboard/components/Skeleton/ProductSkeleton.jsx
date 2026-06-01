import React from "react";
import Skeleton from "./Skeleton";

export default function ProductSkeleton() {
  return (
    <div className="bg-gray-50 min-h-screen py-10 animate-pulse">

      <div className="max-w-7xl mx-auto px-6">

        {/* Top Heading */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-5">

          <div>
            <Skeleton className="h-10 w-64 rounded-lg mb-3" />
            <Skeleton className="h-5 w-80 rounded" />
          </div>

          {/* Search + Filter */}
          <div className="flex gap-4">

            <Skeleton className="h-12 w-52 rounded-xl" />

            <Skeleton className="h-12 w-40 rounded-xl" />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-4 mb-10">

          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Skeleton
                key={i}
                className="h-10 w-28 rounded-full"
              />
            ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {Array(8)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden"
              >

                {/* Product Image */}
                <div className="relative">

                  <Skeleton className="w-full h-64" />

                  {/* Badge */}
                  <Skeleton className="absolute top-4 left-4 h-8 w-20 rounded-full" />

                  {/* Wishlist */}
                  <Skeleton className="absolute top-4 right-4 w-10 h-10 rounded-full" />
                </div>

                {/* Content */}
                <div className="p-5">

                  {/* Category */}
                  <Skeleton className="h-4 w-24 rounded mb-4" />

                  {/* Product Name */}
                  <Skeleton className="h-6 w-full rounded mb-3" />

                  <Skeleton className="h-6 w-5/6 rounded mb-4" />

                  {/* Description */}
                  <Skeleton className="h-4 w-full rounded mb-2" />

                  <Skeleton className="h-4 w-4/6 rounded mb-5" />

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-5">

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

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">

                    <Skeleton className="h-7 w-24 rounded" />

                    <Skeleton className="h-5 w-16 rounded" />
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

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-16">

          <Skeleton className="w-12 h-12 rounded-xl" />

          {Array(4)
            .fill(0)
            .map((_, i) => (
              <Skeleton
                key={i}
                className="w-12 h-12 rounded-xl"
              />
            ))}

          <Skeleton className="w-12 h-12 rounded-xl" />
        </div>

      </div>
    </div>
  );
}