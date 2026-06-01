import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100">

      {/* HERO SECTION */}
      <div className="relative h-125 flex items-center justify-center text-center text-white">
        
        <img
          src="public/assets/images/construction/10.avif"
          alt="construction"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-r from-blue-900/80 to-blue-700/40"></div>

        <div className="relative z-10 max-w-3xl px-4">
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">
            Build Smarter with Works Mentor
          </h1>

          <p className="text-gray-200 mb-6">
            Procure quality materials and hire skilled workers — all in one platform.
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate("/materials")}
              className="bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
            >
              Browse Materials
            </button>

            <button
              onClick={() => navigate("/services")}
              className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition"
            >
              Our Services
            </button>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-8">

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            Premium Materials
          </h3>
          <p className="text-gray-600">
            Get high-quality construction materials from trusted suppliers.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            Skilled Workforce
          </h3>
          <p className="text-gray-600">
            Hire verified professionals for your projects easily.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold text-blue-700 mb-2">
            Fast Delivery
          </h3>
          <p className="text-gray-600">
            Reliable logistics to deliver materials on time.
          </p>
        </div>

      </div>

      {/* HOW IT WORKS */}
      <div className="bg-white py-14">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-semibold mb-10 text-gray-800">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div>
              <div className="text-4xl mb-2">📦</div>
              <h4 className="font-semibold">Choose Service</h4>
              <p className="text-gray-600 text-sm">
                Select materials or workforce services.
              </p>
            </div>

            <div>
              <div className="text-4xl mb-2">📝</div>
              <h4 className="font-semibold">Place Order</h4>
              <p className="text-gray-600 text-sm">
                Submit your requirement quickly.
              </p>
            </div>

            <div>
              <div className="text-4xl mb-2">🚚</div>
              <h4 className="font-semibold">Get Delivered</h4>
              <p className="text-gray-600 text-sm">
                Fast delivery or worker assignment.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* CTA SECTION */}
      <div className="text-center py-14">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Ready to Start Your Project?
        </h2>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => navigate("/materials")}
            className="bg-yellow-400 px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            Browse Materials
          </button>

          <button
            onClick={() => navigate("/contact")}
            className="border border-gray-400 px-6 py-2 rounded-full hover:bg-gray-200 transition"
          >
            Contact Us
          </button>
        </div>
      </div>

    </div>
  );
}