// import React from 'react'

// const Services = () => {

//     const data = [
//         {
//             icons:'./service/Frame1.png',
//             title:'Property Listings',
//             description:'Access our exclusive database of premium properties that match your specific needs and preferences.'
//         },
//         {
//             icons:'./service/Frame2.png',
//             title:'Property Valuation',
//             description:'Get an accurate market valuation of your property comprehensive market analysis.'
//         },
//         {
//             icons:'./service/Frame3.png',
//             title:'Property Management',
//             description:'Let our experienced team handle all aspects of managing your investment properties.'
//         },
//         {
//             icons:'./service/Frame4.png',
//             title:'Investment Advisory',
//             description:'Receive expert guidance on real estate investments to maximize your returns and minimize risks.'
//         }
//     ]
//   return (
//     <div>
//         <section className='container flex flex-col   '>
//             <div>
//                 <h1 className=' text-center text-3xl md:text-5xl font-bold mt-5 mb-8 '>Our Services</h1>
//                 <p className='text-center'>We offer a comprehensive range of real estate services to meet all your property needs.</p>
//             </div>
//             <div className='flex flex-col md:flex-row  '>
//                 {data.map((item, index) => (
//                 <div key={index} className='justify-center items-center px-10 py-6 border rounded-lg shadow-md gap-4' >
//                     <img src={item.icons}  alt={item.title} className='w-10 h-10 ' />
//                     <h3 className='font-semibold text-center'>{item.title}</h3>
//                     <p className='text-center'>{item.description}</p>
//                 </div>
//                 ))}
//             </div>
//             <div className='flex flex-col md:flex-row '>
//                 <div className='bg-blue-700 px-20 py-10 text-white' >
//                     <h1 className='text-3xl md:text-5xl font-bold mt-5 mb-8 md:max-w-2xl'>Ready to Find Your Dream Home?</h1>
//                     <p>Our expert agents are ready to help you navigate the real estate market and find the perfect property.</p>
//                     <button></button>
//                 </div>
//                 <div>
//                     <img src="./service/image.png" alt="" />
//                 </div>
//             </div>
//         </section>
//     </div>
//   )
// }

// export default Services


import React from "react";

 const data = [
        {
            icons:'./service/Frame1.png',
            title:'Property Listings',
            description:'Access our exclusive database of premium properties that match your specific needs and preferences.'
        },
        {
            icons:'./service/Frame2.png',
            title:'Property Valuation',
            description:'Get an accurate market valuation of your property comprehensive market analysis.'
        },
        {
            icons:'./service/Frame3.png',
            title:'Property Management',
            description:'Let our experienced team handle all aspects of managing your investment properties.'
        },
        {
            icons:'./service/Frame4.png',
            title:'Investment Advisory',
            description:'Receive expert guidance on real estate investments to maximize your returns and minimize risks.'
        }
    ]

const Services = () => {
  return (
    <div className="container bg-white py-16 px-6 md:px-12 lg:px-20 ">
      {/* Heading */}
      <div className="text-center mb-12 ">
        <h2 className=" text-2xl md:text-3xl font-bold text-gray-900 py-8 ">
          Our Services
        </h2>
        <p className="mt-3 text-gray-900 max-w-2xl mx-auto">
          We offer a comprehensive range of real estate services to meet all
          your property needs.
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {/* Card 1 */}
        {data.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition" >
                <img src={item.icons}  alt={item.title} className='w-10 h-10 ' />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-900 text-sm">{item.description}</p>
            </div>
            ))}
        </div>
        
      {/* CTA Section */}
      <div className="bg-white rounded-2xl shadow overflow-hidden flex flex-col md:flex-row">
        {/* Left content */}
        <div className="bg-blue-600 text-white p-10 flex flex-col justify-center md:w-1/2">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Find Your Dream Home?
          </h3>
          <p className="mb-6 text-sm md:text-base text-blue-100">
            Our expert agents are ready to help you navigate the real estate
            market and find the perfect property.
          </p>
          <button className="bg-white text-blue-600 font-semibold px-5 py-3 rounded-lg shadow  transition w-fit">
            Schedule a Consultation
          </button>
        </div>

        {/* Right image */}
        <div className="md:w-1/2">
          <img
            src="./service/image.png" 
            alt="Dream Home"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
