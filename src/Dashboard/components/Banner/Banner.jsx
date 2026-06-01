import React, { useEffect, useState } from "react";

export default function Banner({ slides = [] }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [slides]);

  if (slides.length === 0) return null;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
      <div className="max-w-7xl mx-auto px-6 mt-8">
      <div style={{ height: "450px" }}>
      <div className="relative w-full h-full overflow-hidden rounded-xl shadow-lg group">

        {slides.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="banner"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-2000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 z-20 
                     bg-white/80 hover:bg-white text-black 
                     p-3 rounded-full shadow-md 
                     opacity-0 group-hover:opacity-100 transition"
        >
          ❮
        </button>
       {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 z-20 
                     bg-white/80 hover:bg-white text-black 
                     p-3 rounded-full shadow-md 
                     opacity-0 group-hover:opacity-100 transition"
        >
          ❯
        </button>


        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                currentSlide === index
                  ? "w-6 h-2 bg-blue-600"
                  : "w-2 h-2 bg-gray-300"
              }`}
            />
          ))}
        </div>

      </div>
    </div>
    </div>
  );
}