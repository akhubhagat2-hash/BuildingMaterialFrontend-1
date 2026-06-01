import React from "react";
import Skeleton from "./Skeleton";

export default function ServicesSkeleton() {
  return (
    <div className="bg-white min-h-screen animate-pulse">

      {/* Banner Skeleton */}
      <div className="w-full h-[300px] md:h-[450px] bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]" />
      </div>

      {/* SERVICES SECTION */}
      <div className="bg-gray-50 py-16">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-16 flex flex-col items-center">

            <Skeleton className="h-6 w-40 rounded-full mb-5" />

            <Skeleton className="h-12 w-72 rounded-lg mb-4" />

            <Skeleton className="h-1 w-70 rounded-full mb-5" />

            <Skeleton className="h-5 w-full max-w-2xl rounded mb-3" />
            <Skeleton className="h-5 w-4/6 max-w-xl rounded" />
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {Array(3)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden"
                >

                  {/* Top Border */}
                  <div className="h-2 bg-gray-200"></div>

                  <div className="p-8">

                    {/* Icon */}
                    <Skeleton className="w-16 h-16 rounded-2xl mb-6" />

                    {/* Title */}
                    <Skeleton className="h-8 w-52 rounded mb-5" />

                    {/* Description */}
                    <Skeleton className="h-4 w-full rounded mb-3" />
                    <Skeleton className="h-4 w-5/6 rounded mb-6" />

                    {/* Features */}
                    <div className="space-y-4">

                      <div className="flex items-center gap-3">
                        <Skeleton className="w-6 h-6 rounded-full" />
                        <Skeleton className="h-4 w-32 rounded" />
                      </div>

                      <div className="flex items-center gap-3">
                        <Skeleton className="w-6 h-6 rounded-full" />
                        <Skeleton className="h-4 w-36 rounded" />
                      </div>

                      <div className="flex items-center gap-3">
                        <Skeleton className="w-6 h-6 rounded-full" />
                        <Skeleton className="h-4 w-28 rounded" />
                      </div>
                    </div>

                    {/* Button */}
                    <Skeleton className="h-12 w-full rounded-xl mt-8" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORK SECTION */}
      <div className="bg-white py-12">

        <div className="max-w-5xl mx-auto px-6 py-12">

          {/* Heading */}
          <div className="text-center mb-12 flex flex-col items-center">

            <Skeleton className="h-10 w-60 rounded-lg mb-4" />

            <Skeleton className="h-1 w-52 rounded-full mb-4" />

            <Skeleton className="h-5 w-48 rounded" />
          </div>

          {/* Steps */}
          <div className="relative flex items-start justify-between">

            {/* Line */}
            <div className="absolute top-14 left-0 w-full h-0.5 bg-gray-200"></div>

            {Array(4)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="relative z-10 flex flex-col items-center"
                >

                  {/* Circle */}
                  <Skeleton className="w-30 h-30 rounded-full border-4 border-gray-200" />

                  {/* Text */}
                  <Skeleton className="h-4 w-28 rounded mt-4" />
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* REVIEWS SECTION */}
      <div className="bg-gray-50 py-16">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-12 flex flex-col items-center">

            <Skeleton className="h-10 w-64 rounded-lg mb-4" />

            <Skeleton className="h-5 w-full max-w-xl rounded mb-3" />

            <Skeleton className="h-5 w-4/6 max-w-lg rounded" />
          </div>

          {/* Review Cards */}
          <div className="grid md:grid-cols-3 gap-8">

            {Array(3)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200"
                >

                  {/* User */}
                  <div className="flex items-center gap-4 mb-6">

                    <Skeleton className="w-16 h-16 rounded-full" />

                    <div className="space-y-3">
                      <Skeleton className="h-4 w-32 rounded" />
                      <Skeleton className="h-4 w-20 rounded" />
                    </div>
                  </div>

                  {/* Review */}
                  <Skeleton className="h-4 w-full rounded mb-3" />
                  <Skeleton className="h-4 w-full rounded mb-3" />
                  <Skeleton className="h-4 w-5/6 rounded" />
                </div>
              ))}
          </div>
        </div>
      </div>

    </div>
  );
}