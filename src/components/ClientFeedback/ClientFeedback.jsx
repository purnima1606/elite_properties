// import React from 'react'
// import { Star } from 'lucide-react';

// const ClientFeedback = () => {
//     const data =[
//         {
//             description:' "Working with Elite Properties was an absolute pleasure. They found us our dream home in just two weeks! Their knowledge of the market and attention to our needs was impressive. "',
//             img:"./client/Image1.png",
//             name:"Sarah Johnson",
//             text:"Homeowner"
//         },
//         {
//             description:'"As an investor, I needed a team that understood ROI and market trends. Elite Properties exceeded my expectations, helping me acquire properties that have appreciated significantly."',
//             img:"./client/Image2.png",
//             name:"Michael Chen",
//             text:"Property Investor"
//         },
//         {
//             description:'"Being a first-time buyer was intimidating, but the team at Elite Properties guided me through every step of the process. They made what could have been stressful into an exciting journey."',
//             img:"./client/Image3.png",
//             name:"Emily Rodriguez",
//             text:"First-time Buyer"
//         }
//     ];
//   return (
//     <div>
//         <section className='container'>
//             <div className='text-center mb-12  mt-16'>
//                 <h3 className='text-2xl md:text-3xl font-bold text-gray-900 '>What Our Clients Say</h3>
//                 <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Don't just take our word for it. Hear from our satisfied clients about their experience with Elite Properties.</p>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//                 {data.map((item)=>{
//                     return(
//                         <div key={item.id} className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
//                             <div className="flex gap-1 mb-3">
//                                 {[...Array(5)].map((_, index) => (
//                                     <Star 
//                                     key={index} 
//                                     className="w-5 h-5 text-yellow-400 " 
//                                     />
//                                 ))}
//                             </div>
//                             <p>{item.description}</p>
//                             <img src={item.img} alt="image" />
//                             <h3 className='font-semibold'>{item.name}</h3>
//                             <p>{item.text}</p>
                            
//                         </div>
//                     )
//                 })}
//             </div>
//         </section>
//     </div>
//   )
// }
// export default ClientFeedback



import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    image: "./client/Image1.png", // Replace with your actual image path
    feedback:
      "Working with Elite Properties was an absolute pleasure. They found us our dream home in just two weeks! Their knowledge of the market and attention to our needs was impressive.",
  },
  {
    name: "Michael Chen",
    role: "Property Investor",
    image: "./client/Image2.png",
    feedback:
      "As an investor, I needed a team that understood ROI and market trends. Elite Properties exceeded my expectations, helping me acquire properties that have appreciated significantly.",
  },
  {
    name: "Emily Rodriguez",
    role: "First-time Buyer",
    image: "./client/Image3.png",
    feedback:
      "Being a first-time buyer was intimidating, but the team at Elite Properties guided me through every step of the process. They made what could have been stressful into an exciting journey.",
  },
];

const ClientTestimonials = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 mt-2 mb-12">
          Don’t just take our word for it. Hear from our satisfied clients about their experience
          with Elite Properties.
        </p>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 text-left hover:shadow-lg transition-shadow"
            >
              {/* Stars */}
              <div className="flex mb-4 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              {/* Feedback */}
              <p className="text-gray-700 text-sm mb-6">"{testimonial.feedback}"</p>

              {/* Profile */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Read More */}
        <div className="mt-10">
          <a
            href="#"
            className="text-blue-600 font-medium hover:underline inline-flex items-center"
          >
            Read More Testimonials →
          </a>
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;




