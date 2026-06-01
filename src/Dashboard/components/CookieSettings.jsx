import React, { useState } from "react";

export default function CookieSettings() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      
      {/* Modal */}
      <div className="bg-white max-w-[70vh] max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[70vh] overflow-hidden">

        {/* Header */}
        <div className="p-2 border-b bg-white sticky top-0 z-10">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="src/assets/images/images(1).png"
              alt="Works Mentor"
              className="w-30 h-30 object-contain"
            />

            <span className="text-1xl text-gray-700 font-bold">
              Works Mentor
            </span>
          </div>

          {/* Title */}
          <h2 className="text-1xl md:text-3xl font-bold leading-tight">
            Select your cookie preferences
          </h2>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          
          <p className="text-gray-700 text-md leading-6">
            Works Mentor.com uses cookies to make our site work. If you choose to “Accept all”, we will also use cookies to help measure how you use our site and to improve your experience. 
            If you choose to “Reject all”, we will not use cookies for these additional purposes. Please select “Set preferences” for additional information, including details about managing your cookie settings. 
            For more information about the cookies we use, see our {" "}
            <a target="_blank" rel="noopener noreferrer"
              href="/cookiepolicy"
              className="text-blue-700 underline"
            >
               Cookie Policy
            </a>.
          </p>

        </div>

        {/* Footer */}
        <div className="border-t bg-white p-5 sticky bottom-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-4 rounded-xl transition">
              Accept all
            </button>

            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-4 rounded-xl transition">
              Reject all
            </button>

            <button className="border border-blue-700 text-blue-700 hover:bg-blue-50 font-semibold py-4 rounded-xl transition">
              Set preferences
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}