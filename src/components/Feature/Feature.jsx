import React from "react";
import { FaBed, FaBath, FaRulerCombined } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";

const FeaturedProperties = () => {
  const properties = [
    {
      id: 1,
      price: "$2,450,000",
      title: "Modern Luxury Villa",
      location: "Beverly Hills, CA",
      beds: 5,
      baths: 4,
      area: "3200 sqft",
      image:
        "./feature/Image1.png",
    },
    {
      id: 2,
      price: "$1,850,000",
      title: "Waterfront Penthouse",
      location: "Miami Beach, FL",
      beds: 3,
      baths: "3.5",
      area: "2400 sqft",
      image:
        "./feature/Image2.png",
    },
    {
      id: 3,
      price: "$895,000",
      title: "Urban Loft Apartment",
      location: "New York, NY",
      beds: 2,
      baths: 2,
      area: "1600 sqft",
      image:
        "./feature/Image3.png",
    },
  ];

  return (
    <div className="bg-gray-50 py-16 px-6 md:px-12 lg:px-20">
      {/* Heading */}
      <div className=" text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Featured Properties
        </h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Explore our handpicked selection of premium properties in the most
          sought-after locations.
        </p>
      </div>

      {/* Property Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-56 object-cover"
              />
              <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 ">
                <FiHeart className="text-gray-600 text-xl" />
              </button>
              <span className="absolute bottom-0 left-0 bg-blue-600 text-white font-semibold text-sm px-3 py-1 rounded">
                {property.price}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900">{property.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{property.location}</p>

              <div className="flex items-center justify-between text-sm text-gray-600 mb-5">
                <span className="flex items-center gap-1">
                  <FaBed /> {property.beds} Beds
                </span>
                <span className="flex items-center gap-1">
                  <FaBath /> {property.baths} Baths
                </span>
                <span className="flex items-center gap-1">
                  <FaRulerCombined /> {property.area}
                </span>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center mt-12">
        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition">
          View All Properties
        </button>
      </div>
    </div>
  );
};

export default FeaturedProperties;
