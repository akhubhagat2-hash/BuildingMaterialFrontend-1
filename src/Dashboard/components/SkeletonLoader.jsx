import React from "react";

export default function SkeletonLoader() {
  return (
    <div className="animate-pulse">

      {/* HERO SECTION */}
      <section className="relative rounded-2xl mt-2.5 overflow-hidden mx-2">

        {/* Background */}
        <div className="h-[90vh] w-full bg-gray-300 shimmer"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">

          {/* Title */}
          <div className="h-14 w-[500px] max-w-full bg-gray-200 rounded-xl mb-6 shimmer"></div>

          {/* Subtitle */}
          <div className="h-5 w-[650px] max-w-full bg-gray-200 rounded mb-3 shimmer"></div>

          <div className="h-5 w-[500px] max-w-full bg-gray-200 rounded mb-8 shimmer"></div>

          {/* Buttons */}
          <div className="flex gap-4">
            <div className="h-12 w-40 bg-gray-200 rounded-full shimmer"></div>

            <div className="h-12 w-40 bg-gray-200 rounded-full shimmer"></div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="space-y-4 mb-12">
          <div className="h-10 w-72 bg-gray-200 rounded shimmer"></div>

          <div className="h-5 w-96 bg-gray-200 rounded shimmer"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >

              {/* Image */}
              <div className="h-56 bg-gray-200 shimmer"></div>

              {/* Content */}
              <div className="p-5 space-y-4">

                <div className="h-6 bg-gray-200 rounded shimmer"></div>

                <div className="h-4 bg-gray-200 rounded shimmer"></div>

                <div className="h-4 w-2/3 bg-gray-200 rounded shimmer"></div>

                <div className="h-10 bg-gray-200 rounded-xl shimmer"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BRAND SLIDER */}
      <section className="py-12 px-6">
        <div className="flex gap-6 overflow-hidden">

          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="w-40 h-24 bg-gray-200 rounded-xl shimmer flex-shrink-0"
            ></div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-100 mt-10 p-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="space-y-4">

              <div className="h-6 w-32 bg-gray-200 rounded shimmer"></div>

              <div className="h-4 bg-gray-200 rounded shimmer"></div>

              <div className="h-4 w-2/3 bg-gray-200 rounded shimmer"></div>

              <div className="h-4 w-1/2 bg-gray-200 rounded shimmer"></div>
            </div>
          ))}
        </div>
      </footer>

    </div>
  );
}