import React from "react";
import { FaFacebookF,  FaTwitter,  FaInstagram,  FaLinkedinIn,} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-[#0B1221] text-gray-400 py-10 px-6 md:px-16">
      <div className=" container max-w-7xl  grid grid-cols-1 md:grid-cols-4 gap-10   border-b  border-gray-700 pb-[20px] ">
    
        <div>
          <h2 className="text-white font-semibold flex items-center gap-2 text-lg">
            <span className=""></span><img src="./service/Frame1.png" alt="Footer image " /> Elite Properties
          </h2>
          <p className="mt-3 text-sm">
            Your trusted partner in finding the perfect property. With 15+ years
            of experience, we make real estate simple.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-white">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

       
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Properties</a></li>
            <li><a href="#" className="hover:text-white">Services</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Property Types</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Residential</a></li>
            <li><a href="#" className="hover:text-white">Commercial</a></li>
            <li><a href="#" className="hover:text-white">Luxury Homes</a></li>
            <li><a href="#" className="hover:text-white">Land</a></li>
            <li><a href="#" className="hover:text-white">New Developments</a></li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Newsletter</h3>
          <p className="text-sm mb-4">
            Subscribe to our newsletter for the latest property listings and real estate news.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className=" bg-white w-full px-3 py-2 rounded-l-md focus:outline-none text-black"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto flex flex-col  justify-between items-center text-sm text-gray-500 pt-6">
        <p>© 2025 Elite Properties. All rights reserved.</p>
        <div className="flex gap-6 mt-3 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
