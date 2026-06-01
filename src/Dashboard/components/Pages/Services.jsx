import React, { useState, useEffect } from "react";
import Banner from "../Banner/banner";
import Reviews from "../Reviews";
import { motion } from "framer-motion";
import ServicesSkeleton from "../Skeleton/ServicesSkeleton";
import MainFooter from "../MainFooter";




const services = [
  {
    title: "Material Procurement",
    desc: "Source high-quality construction materials like steel, cement, pipes, and more.",
    features: ["Top Brands", "Quality Assured", "Wide Range"],
    
  },
  {
    title: "Vendor Management",
    desc: "Manage suppliers, compare pricing, and streamline procurement.",
    features: ["Compare Prices", "Verified Vendors", "Transparency"],
  },
  {
    title: "Bulk Orders",
    desc: "Get better pricing and faster delivery for large-scale orders.",
    features: ["Best Pricing", "Fast Processing", "High Volume"],
  },
];

export default function Services() {

 const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return <ServicesSkeleton/>;
  }



  return (
    <div className="bg-white-100 min-h-screen">

    
      <Banner
      slides={[
      "/assets/images/construction/service1.jpeg",
      "/assets/images/construction/service3.jpeg",
      "/assets/images/construction/service2.jpeg",
    ]}
  />

      
      <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
<motion.div className="text-center mb-16"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  >

  <span className="text-blue-600 font-semibold uppercase tracking-widest text-lg">
    What We Offer
  </span>

  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
    Our Services
  </h2>
  <div className="w-70 h-1 bg-blue-600 mx-auto rounded-full mt-2"></div>

  <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-7">
    Premium construction solutions designed to deliver quality,
    reliability, and long-term value for every project.
  </p>

  
</motion.div>

{/* Services Grid */}
<motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
>

  {services.map((item, i) => (
    <div
      key={i}
      className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-2xl transition-all duration-500"
    >

      

      {/* Card Content */}
      <div className="p-8 relative z-10">

        {/* Icon Circle */}
        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-all duration-500 shadow-md">

          <svg
            className="w-8 h-8 text-blue-600 group-hover:text-white transition-all duration-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 10l9-7 9 7v11a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V10z"
            />
          </svg>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 leading-7 text-sm mb-6">
          {item.desc}
        </p>

        {/* Features */}
        <div className="space-y-3">
          {item.features.map((f, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-sm text-gray-700"
            >
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-all duration-300">
                <svg
                  className="w-3 h-3 text-blue-600 group-hover:text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <span>{f}</span>
            </div>
          ))}
        </div>

        {/* Button */}
        {/* <button className="mt-8 w-full py-3 rounded-xl border border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
          Explore Service
        </button> */}
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-600/5 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
      
      {/* Gradient Top Border */}
      {/* <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400"></div> */}
    </div>
  ))}

        </motion.div>
      </div>
    </div>
      
      <motion.div className="bg-white py-12"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
        <div className="max-w-5xl mx-auto px-6 py-12">

           <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            How it Work
          </h2>
          <div className="w-53 h-1 bg-blue-600 mx-auto rounded"></div>
          <p className="text-gray-600 mt-3">
            Quick & Easy Process
          </p>
        </div>

  {/* Steps */}
  <div className="relative flex items-start justify-between">

  {/* Line */}
  <div className="absolute top-14 left-0 w-full h-0.5 bg-gray-200"></div>

  {/* Step 1 */}
  <div className="relative z-10 flex flex-col items-center">
    <div className="w-30 h-30 rounded-full bg-white border-4 border-blue-600 flex items-center justify-center overflow-hidden hover:scale-110 transition-transform duration-300">
      <img
        src="/assets/images/construction/icon1.jpeg"
        alt="step1"
        className="w-50 h-50 object-contain"
      />
    </div>
    <p className="mt-4 text-sm md:text-base font-semibold text-gray-700">
      Select Materials
    </p>
  </div>

  {/* Step 2 */}
  <div className="relative z-10 flex flex-col items-center">
    <div className="w-30 h-30 rounded-full bg-white border-4 border-blue-600 flex items-center justify-center overflow-hidden hover:scale-110 transition-transform duration-300">
      <img
        src="/assets/images/construction/icon3.jpeg"
        alt="step2"
        className="w-50 h-50 object-contain"
      />
    </div>
    <p className="mt-4 text-sm md:text-base font-semibold text-gray-700">
      Place Order
    </p>
  </div>

  {/* Step 3 */}
  <div className="relative z-10 flex flex-col items-center">
    <div className="w-30 h-30 rounded-full bg-white border-4 border-blue-600 flex items-center justify-center overflow-hidden hover:scale-110 transition-transform duration-300">
      <img
        src="/assets/images/construction/icon2.jpeg"
        alt="step3"
        className="w-50 h-50 object-contain"
      />
    </div>
    <p className="mt-4 text-sm md:text-base font-semibold text-gray-700">
      Fast Delivery
    </p>
  </div>

  {/* Step 4 */}
  <div className="relative z-10 flex flex-col items-center">
    <div className="w-30 h-30 rounded-full bg-white border-4 border-blue-600 flex items-center justify-center overflow-hidden hover:scale-110 transition-transform duration-300">
      <img
        src="/assets/images/construction/icon4.jpeg"
        alt="step4"
        className="w-50 h-50 object-contain"
      />
    </div>
    <p className="mt-4 text-sm md:text-base font-semibold text-gray-700">
      Delivered
    </p>
  </div>

</div>
</div>
      </motion.div>

     
      {/* <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Start Your Project Today
        </h2>

        <button className="bg-yellow-400 px-6 py-2 rounded-full font-medium hover:bg-yellow-300 transition">
          Get Started
        </button>
      </div> */}

      <Reviews/>
      <MainFooter/>

    </div>
  );
}