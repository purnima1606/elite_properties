import React from "react";

const Navbar = () => {
  return (
    <nav className="container bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            {/* <span className="text-blue-600 text-2xl">🏠</span> */}
            <img src="./service/Frame1.png" alt="" />
            <span className="font-semibold text-gray-900 text-lg">Elite Properties</span>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-sm font-medium text-gray-900 hover:text-blue-600"
            >
              Home
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600"
            >
              Properties
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600"
            >
              Services
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600"
            >
              About
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600"
            >
              Testimonials
            </a>
          </div>

          {/* Button */}
          <div className="hidden md:block">
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



