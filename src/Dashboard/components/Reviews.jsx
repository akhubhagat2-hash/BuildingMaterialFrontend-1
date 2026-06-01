import React from "react";
import { motion } from "framer-motion";

export default function Reviews() {
  return (
    <motion.section className="py-16 bg-gray-50"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
    >
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Customer Reviews
        </h2>
        <div className="w-76 h-1 bg-blue-600 mx-auto rounded mt-2"></div>
        <p className="text-gray-600 mt-2">
          See what our customers say about us
        </p>
      </div>

      {/* Widget Container */}
      <div className="max-w-6xl mx-auto px-4">
        <div
          className="elfsight-app-5a10d3fe-f6f2-49b1-97ed-4120bdc52235" data-elfsight-app-lazy
        ></div>
      </div>
    </motion.section>
  );
}