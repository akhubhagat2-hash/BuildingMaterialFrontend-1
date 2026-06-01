import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

export default function VisionMission() {
  return (
    <motion.section id="visionMission" className="py-16 bg-gray-50"
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT swiper*/}
       <div className="relative rounded-2xl overflow-hidden shadow-lg">
           <Swiper
             modules={[Pagination, Autoplay]}
             pagination={{ clickable: true }}
             autoplay={{ delay: 3000 }}
             loop={true}
             className="h-87.5"
           >
             {[
               {
                 img: "/assets/images/construction/ourvision.jpeg",
                 text: "Our Vision",
               },
               {
                 img: "/assets/images/construction/ourmission.jpeg",
                 text: "Our Mission",
               },
             ].map((slide, i) => (
               <SwiperSlide key={i}>
                 <div className="relative h-full w-full">
                   
                   <img
                     src={slide.img}
                     alt=""
                     className="w-full h-full object-cover"
                   />
       
                   {/* Overlay */}
                   <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
       
                   {/* Text */}
                   <div className="absolute bottom-5 left-5 text-white">
                     <p className="text-lg font-semibold">
                       {slide.text}
                     </p>
                   </div>
       
                 </div>
               </SwiperSlide>
             ))}
           </Swiper>
         </div>

        {/* RIGHT CONTENT */}
        <div className="space-y-8">
          
          {/* Vision */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Our Vision
            </h2>
            <div className="w-44 h-1 bg-blue-600 rounded-full mb-2"></div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our vision is to become a trusted online construction marketplace that simplifies how people buy construction materials. We want to make quality building materials easily accessible with fast delivery, transparent pricing, and a seamless customer experience for every construction project.
            </p>
          </div>

          {/* Mission */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Our Mission
            </h2>
            <div className="w-51 h-[4px] bg-blue-600 rounded-full mb-2"></div>

            <p className="text-gray-600 text-lg leading-relaxed">
              At Works Mentor, our mission is to make construction material delivery simple, fast, and reliable for everyone. We aim to connect property owners, contractors, and builders with trusted building material suppliers in one place. Through easy online ordering, quality materials, and timely delivery, we help make construction work smoother and stress-free.
            </p>
          </div>

        </div>
      </div>
    </motion.section>
  );
}