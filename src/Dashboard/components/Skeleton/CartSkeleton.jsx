import React from "react";
import Skeleton from "./Skeleton";

export default function CartSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <Skeleton className="h-10 w-40 mb-10" />

      <div className="space-y-6">

        {Array(3).fill(0).map((_, i) => (
          <div
            key={i}
            className="flex gap-5 bg-white p-5 rounded-2xl shadow"
          >
            <Skeleton className="w-28 h-28 rounded-xl" />

            <div className="flex-1 space-y-4">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-10 w-32 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}