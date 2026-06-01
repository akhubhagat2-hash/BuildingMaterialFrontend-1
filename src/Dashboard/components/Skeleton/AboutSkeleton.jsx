import React from "react";
import Skeleton from "./Skeleton";

export default function AboutSkeleton() {
  return (
    <div className="bg-white min-h-screen animate-pulse">

      {/* Banner Skeleton */}
      <div className="w-full h-75 md:h-112.5 bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]" />
      </div>

      {/* ABOUT + SLIDER SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center mt-5">

        {/* LEFT CONTENT */}
        <div className="space-y-5">

          {/* Heading */}
          <Skeleton className="h-10 w-52 rounded-lg" />

          {/* Paragraphs */}
          <Skeleton className="h-5 w-full rounded" />
          <Skeleton className="h-5 w-full rounded" />
          <Skeleton className="h-5 w-5/6 rounded" />
          <Skeleton className="h-5 w-full rounded" />
          <Skeleton className="h-5 w-4/6 rounded" />

          {/* Button */}
          <Skeleton className="h-12 w-40 rounded-full mt-8" />
        </div>

        {/* RIGHT SLIDER */}
        <div className="relative rounded-2xl overflow-hidden h-87.5 bg-gray-200">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]" />

          {/* Text */}
          <div className="absolute bottom-5 left-5 space-y-3">
            <Skeleton className="h-5 w-52 rounded" />
            <Skeleton className="h-5 w-40 rounded" />
          </div>
        </div>
      </div>

      {/* VISION MISSION SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 gap-8">

          {[1, 2].map((item) => (
            <div
              key={item}
              className="bg-white rounded-3xl shadow-md p-8 border border-gray-100"
            >

              <Skeleton className="w-16 h-16 rounded-2xl mb-6" />

              <Skeleton className="h-8 w-48 mb-5 rounded" />

              <Skeleton className="h-5 w-full mb-3 rounded" />
              <Skeleton className="h-5 w-5/6 mb-3 rounded" />
              <Skeleton className="h-5 w-4/6 rounded" />

            </div>
          ))}
        </div>
      </div>

      {/* WHY CHOOSE US SECTION */}
      <div className="bg-linear-to-br from-gray-50 to-blue-50 py-16">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-16 flex flex-col items-center">

            <Skeleton className="h-10 w-72 rounded-lg mb-5" />

            <Skeleton className="h-6 w-80 rounded mb-4" />

            <Skeleton className="h-5 w-full max-w-xl rounded mb-3" />
            <Skeleton className="h-5 w-5/6 max-w-lg rounded" />
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {Array(3)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200"
                >

                  {/* Icon */}
                  <Skeleton className="w-16 h-16 rounded-2xl mb-6" />

                  {/* Title */}
                  <Skeleton className="h-7 w-40 rounded mb-4" />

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
              ))}
          </div>
        </div>
      </div>

    </div>
  );
}