import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BrandSlider() {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    fetch("/data/brands.json")
      .then((res) => res.json())
      .then((data) => setBrands(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <motion.section className="bg-white-100 py-10 overflow-hidden"
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 uppercase">
          Trusted Brands
        </h2>
        <p className="text-gray-500 mt-2">
          We use only high-quality materials from industry leaders
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-scroll gap-12 pause-on-hover">

         {[...brands, ...brands].map((brand, index) => (
  <a
    key={index}
    href={brand.url}
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src={brand.logo}
      alt="brand"
      className="h-10 w-auto object-contain opacity-80 hover:opacity-100 transition"
    />
  </a>
))}

        </div>
      </div>
    </motion.section>
  );
}