import React from "react";

const HeroSection = () => {
  return (
    <div
      className=" container relative bg-cover  h-[500px] flex items-center mt-7"
      style={{
        backgroundImage:
          "url('./Hero/Section.png')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-start px-6 text-white">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4 max-w-xl">
          Find Your Dream Home Today
        </h1>
        <p className="text-gray-200 mb-8 max-w-xl">
          Discover exclusive properties in the most desirable locations with Elite Properties.
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col md:flex-row items-center gap-3 max-w-3xl">
          <select className="w-full md:w-auto border border-gray-300 rounded-lg px-4 py-2 text-gray-700">
            <option>Property Type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Penthouse</option>
          </select>

          <select className="w-full md:w-auto border border-gray-300 rounded-lg px-4 py-2 text-gray-700">
            <option>Location</option>
            <option>New York</option>
            <option>Los Angeles</option>
            <option>Miami</option>
          </select>

          <select className="w-full md:w-auto border border-gray-300 rounded-lg px-4 py-2 text-gray-700">
            <option>Price Range</option>
            <option>$500k - $1M</option>
            <option>$1M - $2M</option>
            <option>$2M+</option>
          </select>

          <button className="w-full md:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            🔍 Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

