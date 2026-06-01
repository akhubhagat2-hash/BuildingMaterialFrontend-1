import React from "react";
import Skeleton from "./Skeleton";

export default function ContactSkeleton() {
  return (
    <div className="bg-white min-h-screen animate-pulse">

      {/* Banner Skeleton */}
      <div className="w-full h-[300px] md:h-[450px] bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]" />
      </div>

      {/* CONTACT SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="text-center mb-16 flex flex-col items-center">

          <Skeleton className="h-6 w-40 rounded-full mb-5" />

          <Skeleton className="h-12 w-72 rounded-lg mb-4" />

          <Skeleton className="h-5 w-full max-w-2xl rounded mb-3" />
          <Skeleton className="h-5 w-4/6 max-w-xl rounded" />
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT - CONTACT INFO */}
          <div className="space-y-8">

            {/* Card 1 */}
            <div className="bg-white shadow-sm border border-gray-200 rounded-3xl p-6">

              <div className="flex items-center gap-4 mb-5">

                <Skeleton className="w-14 h-14 rounded-2xl" />

                <div className="space-y-3">
                  <Skeleton className="h-5 w-40 rounded" />
                  <Skeleton className="h-4 w-56 rounded" />
                </div>
              </div>

              <Skeleton className="h-4 w-full rounded mb-3" />
              <Skeleton className="h-4 w-5/6 rounded" />
            </div>

            {/* Card 2 */}
            <div className="bg-white shadow-sm border border-gray-200 rounded-3xl p-6">

              <div className="flex items-center gap-4 mb-5">

                <Skeleton className="w-14 h-14 rounded-2xl" />

                <div className="space-y-3">
                  <Skeleton className="h-5 w-40 rounded" />
                  <Skeleton className="h-4 w-48 rounded" />
                </div>
              </div>

              <Skeleton className="h-4 w-full rounded mb-3" />
              <Skeleton className="h-4 w-4/6 rounded" />
            </div>

            {/* Card 3 */}
            <div className="bg-white shadow-sm border border-gray-200 rounded-3xl p-6">

              <div className="flex items-center gap-4 mb-5">

                <Skeleton className="w-14 h-14 rounded-2xl" />

                <div className="space-y-3">
                  <Skeleton className="h-5 w-32 rounded" />
                  <Skeleton className="h-4 w-44 rounded" />
                </div>
              </div>

              <Skeleton className="h-4 w-full rounded mb-3" />
              <Skeleton className="h-4 w-3/6 rounded" />
            </div>
          </div>

          {/* RIGHT - CONTACT FORM */}
          <div className="bg-white shadow-sm border border-gray-200 rounded-3xl p-8">

            <Skeleton className="h-10 w-52 rounded mb-8" />

            <div className="space-y-5">

              {/* Name */}
              <div>
                <Skeleton className="h-5 w-24 rounded mb-3" />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>

              {/* Email */}
              <div>
                <Skeleton className="h-5 w-20 rounded mb-3" />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>

              {/* Phone */}
              <div>
                <Skeleton className="h-5 w-24 rounded mb-3" />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>

              {/* Message */}
              <div>
                <Skeleton className="h-5 w-28 rounded mb-3" />
                <Skeleton className="h-36 w-full rounded-2xl" />
              </div>

              {/* Button */}
              <Skeleton className="h-12 w-full rounded-xl mt-6" />
            </div>
          </div>
        </div>
      </div>

      {/* MAP SECTION */}
      <div className="px-6 pb-16">

        <div className="max-w-7xl mx-auto">

          <Skeleton className="h-[400px] w-full rounded-3xl" />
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