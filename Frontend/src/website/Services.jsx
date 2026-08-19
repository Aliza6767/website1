
import React from 'react'

const Services = () => {
  return (
    <div className="bg-slate-600 min-h-screen w-full py-6 px-4 sm:px-6">

      {/* Heading */}
      <h1 className="text-center font-semibold text-3xl sm:text-4xl lg:text-5xl pb-4 text-white">
        Our Services
      </h1>

      <hr className="w-48 sm:w-64 lg:w-80 mx-auto border-2" />

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mt-10 max-w-7xl mx-auto">

        {/* FREE */}
        <div className="w-full border border-white bg-black rounded-lg p-5 sm:p-6">

          <h4 className="bg-blue-400 text-center text-white text-2xl sm:text-3xl lg:text-4xl font-bold py-3">
            FREE
          </h4>

          <h6 className="font-semibold text-3xl sm:text-4xl lg:text-5xl text-white text-center py-6 sm:py-8 italic tracking-wider">
            Price
          </h6>

          <div className="text-center text-white">

            <p className="text-xl sm:text-2xl lg:text-3xl font-bold italic tracking-widest">
              $0.00 / Month
            </p>

            <hr className="w-48 sm:w-64 lg:w-80 max-w-full mx-auto border-2 my-8 sm:my-10" />

            <p className="pb-8 leading-relaxed text-sm sm:text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Qui provident quam aspernatur eligendi aut neque voluptatibus
              corrupti iste ex illo!
            </p>

            <div className="flex justify-between items-center mb-5">
              <span>Get Information</span>
              <button className="w-6 h-6 bg-white text-black rounded-full">
                ✓
              </button>
            </div>

            <div className="flex justify-between items-center mb-5">
              <span>Services</span>
              <span>✕</span>
            </div>

            <div className="flex justify-between items-center">
              <span>Packages</span>
              <span>✕</span>
            </div>

          </div>
        </div>


        {/* PROFESSIONAL */}
        <div className="w-full border border-white bg-black rounded-lg shadow-2xl shadow-white p-5 sm:p-6">

          <h4 className="bg-blue-400 text-center text-white text-2xl sm:text-3xl lg:text-4xl font-bold py-3">
            PROFESSIONAL
          </h4>

          <h6 className="font-semibold text-3xl sm:text-4xl lg:text-5xl text-white text-center py-6 sm:py-8 italic tracking-wider">
            Price
          </h6>

          <div className="text-center text-white">

            <p className="text-xl sm:text-2xl lg:text-3xl font-bold italic tracking-widest">
              $50.00 / Month
            </p>

            <hr className="w-48 sm:w-64 lg:w-80 max-w-full mx-auto border-2 my-8 sm:my-10" />

            <p className="pb-8 leading-relaxed text-sm sm:text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Qui provident quam aspernatur eligendi aut neque voluptatibus
              corrupti iste ex illo!
            </p>

            <div className="flex justify-between items-center mb-5">
              <span>Get Information</span>
              <button className="w-6 h-6 bg-white text-black rounded-full">
                ✓
              </button>
            </div>

            <div className="flex justify-between items-center mb-5">
              <span>Services</span>
              <button className="w-6 h-6 bg-white text-black rounded-full">
                ✓
              </button>
            </div>

            <div className="flex justify-between items-center">
              <span>Packages</span>
              <button className="w-6 h-6 bg-white text-black rounded-full">
                ✓
              </button>
            </div>

          </div>
        </div>


        {/* ENTERPRISE */}
        <div className="w-full border border-white bg-black rounded-lg shadow-2xl shadow-white p-5 sm:p-6">

          <h4 className="bg-blue-400 text-center text-white text-2xl sm:text-3xl lg:text-4xl font-bold py-3">
            ENTERPRISE
          </h4>

          <h6 className="font-semibold text-3xl sm:text-4xl lg:text-5xl text-white text-center py-6 sm:py-8 italic tracking-wider">
            Price
          </h6>

          <div className="text-center text-white">

            <p className="text-xl sm:text-2xl lg:text-3xl font-bold italic tracking-widest">
              $20.00 / Month
            </p>

            <hr className="w-48 sm:w-64 lg:w-80 max-w-full mx-auto border-2 my-8 sm:my-10" />

            <p className="pb-8 leading-relaxed text-sm sm:text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Qui provident quam aspernatur eligendi aut neque voluptatibus
              corrupti iste ex illo!
            </p>

            <div className="flex justify-between items-center mb-5">
              <span>Get Information</span>
              <button className="w-6 h-6 bg-white text-black rounded-full">
                ✓
              </button>
            </div>

            <div className="flex justify-between items-center mb-5">
              <span>Services</span>
              <button className="w-6 h-6 bg-white text-black rounded-full">
                ✓
              </button>
            </div>

            <div className="flex justify-between items-center">
              <span>Packages</span>
              <span>✕</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Services