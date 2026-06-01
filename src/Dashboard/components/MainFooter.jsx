import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css"; 
import { href, Link } from "react-router";

const MainFooter = () => {
  return (
    <footer className="bg-white-100 mt-10  md:px-8 py-4">
      
      {/* Container */}
      <div className="max-w-7xl mx-auto ">

        {/* Logo */}
        <div className="mb-8">
          <Link to="/">
            <img src={"src/assets/images/images(1).png"} alt="logo" className="w-40" />
          </Link>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-20">


            {/* Company Info */}
          <div>
            <h4 className="font-bold text-start text-gray-800 mb-3">
              Company information
            </h4>
            <ul className="space-y-2 text-md text-start text-gray-800">
              <li >
              <Link to="/about" className="hover:text-blue-700 cursor-pointer" >
                About us
              </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-blue-700 cursor-pointer">
                  Blogs
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-blue-700 cursor-pointer">
                  Become our partner
                </Link>
              </li>
            </ul>
          </div>

          {/* Clients */}
          {/* <div>
            <h4 className="font-bold text-gray-800 mb-3">Clients</h4>
            <ul className="space-y-2 text-lg text-gray-800">
              <li className="hover:text-blue-700 cursor-pointer">Post a job</li>
              <li className="hover:text-blue-700 cursor-pointer">How does it works</li>
              <li className="hover:text-blue-700 cursor-pointer">Helpdesk</li>
            </ul>
          </div> */}

          {/* Skilled Workers */}
          {/* <div>
            <h4 className="font-bold text-gray-800 mb-3">Skilled workers</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-blue-700 cursor-pointer">
                Register as a professional
              </li>
              <li className="hover:text-blue-700 cursor-pointer">
                Quality requirements
              </li>
              <li className="hover:text-blue-700 cursor-pointer">
                Terms and conditions
              </li>
            </ul>
          </div> */}

         

          {/* Useful Info */}
          <div>
            <h4 className="font-bold text-start text-gray-800 mb-3">
              Useful information
            </h4>
            <ul className="space-y-2  text-start text-md text-gray-600">
              <li>
                <Link to="/services" className="hover:text-blue-700 cursor-pointer">
                  Services
                </Link>
              </li>
              <li className="hover:text-blue-700 cursor-pointer">
                <Link to="/articles" className="hover:text-blue-700 cursor-pointer">
                  Articles
                </Link>
              </li>
              <li className="hover:text-blue-700 cursor-pointer">
                <Link to="/career" className="hover:text-blue-700 cursor-pointer">
                  Career
                </Link>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-bold text-start text-gray-800 mb-3">
              Registered Address
            </h4>
            <p className="text-md text-start text-gray-600 leading-6">
              Lower Belicharana <br />
              Near Tawi Fourth Bridge <br />
              Raipur Satwari Road <br />
              Jammu and Kashmir <br />
              (180003)
            </p>
          </div>

          <div>
            <h4 className="font-bold text-start text-gray-800 mb-3">
              Contact Us
            </h4>
            <ul className="space-y-2  text-start text-md text-gray-600">
              <p className="">Email: info@worksmentor.com</p>
              <p className="">Phone: +1 (123) 456-7890</p>
              <p className="">Address: Lower Belicharana <br />
              Near Tawi Fourth Bridge <br />
              Raipur Satwari Road <br />
              Jammu and Kashmir <br />
              (180003)</p>
            </ul>
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-10">
          <div className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-blue-700 hover:text-white cursor-pointer transition " >
          <a href="https://www.facebook.com/profile.php?id=61587764423492" target="blank"><i className="fab fa-facebook-f"></i></a>
          </div>
          <div className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-blue-700 hover:text-white cursor-pointer transition">
           <a href="https://www.instagram.com/worksmentor/" target="blank"> <i className="fab fa-instagram"></i></a>
          </div>
          <div className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-blue-700 hover:text-white cursor-pointer transition">
           <a href="https://www.linkedin.com/company/works-mentor-india-private-limited/" target="blank"><i className="fab fa-linkedin-in"></i></a>
          </div>
          <div className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-blue-700 hover:text-white cursor-pointer transition">
           <a href="https://www.youtube.com/@WorksMentor" target="blank"> <i className="fab fa-youtube"></i></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default MainFooter;