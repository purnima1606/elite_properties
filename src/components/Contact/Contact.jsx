import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
          <p className="text-gray-600 mt-2">
            Have questions or ready to start your property journey? Get in touch with our expert team.
          </p>
        </div>

        {/* Main Box */}
        <div className="grid md:grid-cols-2 bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Left Section */}
          <div className="bg-blue-600 text-white p-8 space-y-6">
            <h3 className="text-lg font-semibold">Get In Touch</h3>

            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6" />
              <p>
                <strong>Office Address</strong> <br />
                123 Property Lane, Suite 456 <br />
                New York, NY 10001
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-6 h-6" />
              <p>
                <strong>Phone</strong> <br />
                (123) 456-7890
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-6 h-6" />
              <p>
                <strong>Email</strong> <br />
                info@eliteproperties.com
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-6 h-6" />
              <p>
                <strong>Business Hours</strong> <br />
                Monday - Friday: 9am - 6pm <br />
                Saturday: 10am - 4pm <br />
                Sunday: Closed
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Send Us a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="text-gray-900">
                    <label htmlFor="name">Name</label>
                    <input
                    type="text"
                    placeholder="Your name"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="text-gray-900">
                    <label htmlFor="name">Email</label>
                    <input
                    type="email"
                    placeholder="Your email"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
              </div>
              <div className="text-gray-900">
                <label htmlFor="name" >Subject</label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="text-gray-900">
                <label htmlFor="name" className="text-gray-900">Message</label>
                <textarea
                  placeholder="Your message"
                  rows="5"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-md  hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


