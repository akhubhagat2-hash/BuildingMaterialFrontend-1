import React, { useState, useEffect } from "react";
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";
import Banner from "../Banner/banner";
import AuthPage from "../Signup";
import MainFooter from "../MainFooter";
import { motion } from "framer-motion";
import ContactSkeleton from "../Skeleton/ContactSkeleton";

export default function Contact() {

  const [loading, setLoading] = useState(true);
  
    useEffect(() => {
    setTimeout(() => {
    setLoading(false);
    }, 1500);
  }, []);
  
  if (loading) {
    return <ContactSkeleton/>;
  }


  return (
    <div className="bg-white-100 min-h-screen">

      
      <Banner
      slides={[
      "/assets/images/construction/contact1.jpeg",
      "/assets/images/construction/contact2.jpeg",
      "/assets/images/construction/contact3.jpeg",
      ]}
      
      />

      
      <motion.div className="bg-linear-to-br from-gray-50 via-white to-blue-50 py-15"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
      >

      <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-2">
         Contact Us
      </h2>
      <div className="w-45 h-1 bg-blue-600 mx-auto mt-2 rounded"></div>

      <p className="text-gray-500 mt-2 text-lg">Let’s start a conversation.</p>

    </div>

  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">

    {/* LEFT SIDE */}
    <div className="bg-white/70 backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-white/40">

      <h2 className="text-3xl font-bold text-gray-900 mb-4">
        Get in Touch
      </h2>

      <p className="text-gray-600 mb-8 leading-relaxed">
        Have questions about procurement, materials, or hiring workers?  
        Our team is ready to assist you anytime.
      </p>

      <div className="space-y-6">

        <div className="flex items-start gap-4 group">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
            <MapPinIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Location</p>
            <p className="text-gray-800 font-medium">Lower Belicharana Near Tawi Fourth Bridge Raipur Satwari Road Jammu and Kashmir (180003)</p>
          </div>
        </div>

        <div className="flex items-start gap-4 group">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
            <PhoneIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="text-gray-800 font-medium">+91 xxxxx xxxxx</p>
          </div>
        </div>

        <div className="flex items-start gap-4 group">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
            <EnvelopeIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-gray-800 font-medium">support@worksmentor.com</p>
          </div>
        </div>

      </div>


    </div>

    {/* RIGHT SIDE FORM */}
    <form className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 space-y-6">

      <h3 className="text-2xl font-semibold text-gray-800">
        Send a Message
      </h3>

      {/* Name Fields */}
      <div className="grid md:grid-cols-2 gap-5">
        <input
          type="text"
          placeholder="First Name"
          className="border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />
        <input
          type="text"
          placeholder="Last Name"
          className="border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />
      </div>

      {/* Email */}
      <input
        type="email"
        placeholder="Email Address"
        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
      />

      {/* Phone */}
      <input
        type="text"
        placeholder="Phone Number"
        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
      />

      {/* Message */}
      <textarea
        rows="4"
        placeholder="Your Message"
        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
      ></textarea>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-linear-to-r from-yellow-400 to-yellow-500 text-black py-3 rounded-full font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
      >
        Send Message
      </button>

    </form>

  </div>

</motion.div>

<div className="max-w-6xl h-100 rounded-xl overflow-hidden shadow-lg mt-5 mx-auto">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.3732910188214!2d74.83154987545667!3d32.70270707369484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391e85cd97cdcd05%3A0xe1ac646da7f33bdc!2sWorks%20Mentor%20India%20Private%20Limited!5e0!3m2!1sen!2sin!4v1778520247869!5m2!1sen!2sin"
    className="w-full h-full border-0"
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
    title="Works Mentor Location"
  ></iframe>
</div>

      
      {/* <div className="text-center pb-14 mt-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Start Your Construction Journey
        </h2>

        <div className="flex justify-center gap-4">
          <button className="bg-yellow-400 px-6 py-2 rounded-full font-medium hover:bg-yellow-300 transition" >
            Get Started
          </button>

          <button className="border border-gray-400 px-6 py-2 rounded-full hover:bg-gray-200 transition">
            Explore Services
          </button>
        </div>
      </div> */}

      <div className=" py-8 max-w-7xl  mx-auto">
      <MainFooter />
      </div>

    </div>
    
  );
}