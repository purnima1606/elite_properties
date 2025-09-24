import React from 'react'
import { FaCheck } from "react-icons/fa";

const About = () => {
  const Data = [
    {
      id: 1,
      label: "Expert local knowledge",
      text: " - Our agents have unparalleled insights into local property markets."
    },
    {
      id: 2,
      label: "Personalized service",
      text: " - We take the time to understand your unique needs and preferences."
    },
    {
      id: 3,
      label: "Transparent process",
      text: " - We guide you through every step with clear communication and no hidden fees."
    }
  ];

  const data = [
    {
      id: 1,
      num: "15+",
      text: "Years of Experience"
    },
    {
      id: 2,
      num: "500+",
      text: "Properties Sold"
    },
    {
      id: 3,
      num: "98%",
      text: "Client Satisfaction"
    },
    {
      id: 4,
      num: "24/7",
      text: "Support Available"
    }
  ];

  return (
    <div className="bg-gray-50">
      <section className="container flex flex-col md:flex-row relative">
        {/* Left Image */}
        <div className="mt-16 relative">
          <img src="./about/Image.png" alt="About Elite Properties" />
          <div className="max-w-sm mx-auto  absolute bottom-[-10px]  right-[-50px]   ">
          <div className= "bg-blue-600 text-white rounded-lg shadow-lg p-6 grid grid-cols-2 gap-6 text-center">
            {data.map((item) => (
              <div key={item.id}>
                <p className="text-2xl font-bold">{item.num}</p>
                <p className="text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
        </div>

        {/* About Content */}
        <div className="p-10 flex flex-col justify-center md:w-1/2">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            About Elite Properties
          </h3>
          <p className="mb-6 text-sm md:text-base text-gray-900">
            For over 15 years, Elite Properties has been the trusted name in real estate, helping thousands 
            of clients find their dream homes and make smart property investments.
          </p>

          {/* Features List */}
          <div className="space-y-4">
            {Data.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <FaCheck className="text-blue-600 mt-1" />
                <p className="text-gray-700">
                  <span className="font-semibold">{item.label}</span>
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <button className="text-white bg-blue-600 font-semibold px-5 py-3 rounded-lg shadow transition w-fit mt-12">
            Learn More About Us
          </button>
        </div>

        {/* Stats Section */}
        
      </section>
    </div>
  );
};

export default About;


