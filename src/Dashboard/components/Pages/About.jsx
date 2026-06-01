import React, { useEffect, useState } from "react";
import Banner from "../Banner/banner";
import { useNavigate } from "react-router-dom";
import AuthPage from "../Signup";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import VisionMission from "../VisionMission";
import AboutSkeleton from "../Skeleton/AboutSkeleton";
import MainFooter from "../MainFooter";



export default function About() {

  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return <AboutSkeleton />;
  }
  
  return (
  <div className="bg-white-100 min-h-screen">

     <Banner
     slides={[
      "/assets/images/construction/about2.jpeg",
      "/assets/images/construction/about3.jpeg",
      "/assets/images/construction/about4.jpeg",
      
     ]}
     
     />
          
      {/* <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-1 gap-12 items-center">

      <div className="bg-linear-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4">

    <h2 className="text-4xl font-bold text-gray-900 mb-6 border-l-4 border-yellow-400 pl-4">
    Who We Are
    </h2>

  <p className="text-gray-600 text-lg leading-relaxed mb-5">
    Building a home or starting construction work should feel 
    <span className="text-yellow-500 font-semibold"> exciting, not stressful</span>. 
    But many people struggle to find trusted suppliers, quality materials, fair prices, and on-time delivery. 
    That is where <span className="font-semibold text-gray-800">Works Mentor</span> comes in.
  </p>

  <p className="text-gray-600 text-lg leading-relaxed mb-5">
    We are a <span className="font-semibold text-gray-800">smart online platform</span> that makes construction material delivery 
    <span className="text-yellow-500 font-medium"> fast, simple, and reliable</span>. 
    From cement and TMT steel to bricks, sand, aggregates, tiles, and more, 
    we help you buy materials online without running from one shop to another.
  </p>

  <p className="text-gray-600 text-lg leading-relaxed mb-5">
    Our goal is to connect <span className="font-medium text-gray-800">property owners, contractors, and builders </span> 
    with trusted suppliers in one place. Whether you are building a new home or managing a project, 
    we ensure you get <span className="text-yellow-500 font-medium">quality materials at the right price</span>.
  </p>

  <p className="text-gray-600 text-lg leading-relaxed mb-5">
    We understand that <span className="font-semibold text-red-500">delays in materials</span> can delay the entire project. 
    That is why we focus on 
    <span className="text-yellow-500 font-medium"> fast delivery, easy ordering, and a smooth experience</span>.
  </p>

  <p className="text-gray-600 text-lg leading-relaxed mb-5">
    At <span className="font-semibold text-gray-800">Works Mentor</span>, we believe construction should be 
    <span className="text-yellow-500 font-medium"> easier, transparent, and stress-free</span>.
  </p>

  <p className="text-gray-600 text-lg leading-relaxed mb-8">
    Whether you need cement for RCC work, steel for strong construction, bricks for masonry, 
    or sand for plaster work — we are here to simplify the process and save your time.
  </p>

  <button className="bg-yellow-400 px-8 py-3 rounded-full font-semibold shadow-md hover:bg-yellow-300 hover:scale-105 transition-all duration-300 " onClick={() => setShowLogin(true)}>
    Get Started
  </button>
</div>

</div>
      </div> */}

      {/* ABOUT + SLIDER SECTION */}
  <motion.div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center mt-5"
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: true }}
  >
  

  {/* LEFT - ABOUT CARD */}
  <div className=" p-8 rounded-2xl">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 border-l-4 border-blue-600 pl-4">
      About <span className="text-blue-600">Us</span>
    </h2>

    <p className="text-gray-600 mb-4 text-lg leading-relaxed">
      Building a home should feel exciting, not stressful. Works Mentor makes construction material delivery fast, simple, and reliable. From cement and TMT steel to bricks, sand, tiles, and more, we help you buy construction materials online easily. Our platform connects property owners, contractors, and builders with trusted building material suppliers in one place.
    </p>

    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
      We focus on quality materials, fair pricing, and on-time delivery for every project. Whether you are building a new home or managing construction work, we help you get materials quickly without hassle. With easy ordering and reliable delivery support, we make construction smoother and stress-free for everyone.
    </p>

    <button
      onClick={() => setShowLogin(true)}
      className="px-6 py-2 rounded-full bg-linear-to-r from-blue-500 to-indigo-600 hover:from-yellow-400 hover:to-yellow-500 text-white shadow hover:scale-105 transition"
    >
      Know More
    </button>
  </div>

  {/* RIGHT - SLIDER */}
  <motion.div className="relative rounded-2xl overflow-hidden shadow-lg"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  >
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      loop={true}
      className="h-87.5"
    >
      {[
        {
          img: "/assets/images/construction/foundation.jpeg",
          text: "Strong foundations for modern construction",
        },
        {
          img: "/assets/images/construction/reliable.jpeg",
          text: "Reliable materials for every project",
        },
        {
          img: "/assets/images/construction/fastdelivery.jpeg",
          text: "Fast delivery & trusted suppliers",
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
            <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>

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
  </motion.div>

</motion.div>

<VisionMission/>

      
      <div className="bg-linear-to-br from-blue-50 to-blue-50 py-5">

  <div className="max-w-7xl mx-auto px-6 py-16">

  {/* Heading */}
<div className="text-center mb-16">
  <span className="text-blue-600 font-semibold uppercase tracking-wider text-xl md:text-xl">
    Why Choose Us
  </span>

  <h2 className="text-2xl  font-bold text-gray-900 mt-3 leading-tight">
    Building Trust With
    <span className="text-blue-600"> Quality & Reliability</span>
  </h2>

  <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-7">
    We provide dependable construction solutions with premium materials,
    seamless procurement, and fast delivery services.
  </p>
</div>

{/* Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

  {[
    {
      title: "Premium Materials",
      desc: "High-quality construction materials sourced from trusted suppliers.",
      features: ["Top Brands", "Quality Assured", "Long Lasting"],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
        </svg>
      ),
    },
    {
      title: "Easy Procurement",
      desc: "Order materials quickly with a smooth and hassle-free process.",
      features: ["Quick Ordering", "Simple Process", "Secure Payments"],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 7h18M6 12h12M9 17h6" />
        </svg>
      ),
    },
    {
      title: "Fast Delivery",
      desc: "Get materials delivered on time to keep projects moving smoothly.",
      features: ["On-Time Delivery", "Wide Coverage", "Reliable Logistics"],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M9 17H6a2 2 0 01-2-2V7a2 2 0 012-2h9a2 2 0 012 2v3" />
          <path d="M13 17h5l3-3v-2h-8v5z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="17.5" cy="17.5" r="1.5" />
        </svg>
      ),
    },
  ].map((item, i) => (

    <div
      key={i}
      className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-8 shadow-sm hover:shadow-2xl transition-all duration-500"
    >

      {/* Content */}
      <div className="relative z-10">

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-md">
          {item.icon}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 leading-7 mb-6 text-sm">
          {item.desc}
        </p>

        {/* Features */}
        <div className="space-y-3">
          {item.features.map((f, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-gray-700 text-sm"
            >
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300">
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

        {/* Bottom Button */}
        {/* <button onClick={() =>
        navigate(
        item.title === "Premium Materials"
        ? "/premiummaterials"
        : item.title === "Easy Procurement"
        ? "/easyprocurement"
        : "/fastdelivery"
      )
    }
      className="mt-8 w-full py-3 rounded-xl border border-blue-600 text-blue-600 font-medium hover:bg-blue-600 hover:text-white transition-all duration-300"
    >
      Learn More
    </button> */}

      </div>

       {/* Gradient Glow */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition duration-500"></div> */}

      {/* Bottom Border */}
     {/* <div className="absolute bottom-0 left-0 w-full h-2 rounded-b-3xl bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400"></div> */}

    </div>
  ))}
</div>

</div>

</div>

      
      {/* <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Ready to Build Smarter?
        </h2>

        <div className="flex justify-center gap-4">
          <button className="bg-yellow-400 px-6 py-2 rounded-full font-medium hover:bg-yellow-300 transition">
            Get Started
          </button>

          <button className="border border-gray-400 px-6 py-2 rounded-full hover:bg-gray-200 transition">
            Explore Products
          </button>
        </div>
      </div> */}

            <AuthPage
              show={showLogin}
              onClose={() => setShowLogin(false)}
            />

            <MainFooter/>

    </div>
  );
}