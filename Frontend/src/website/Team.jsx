
import React from 'react'
import elonmusk from '../assets/elonmusk.jpeg'
import girl1 from '../assets/girl1.jpeg'
import girl2 from '../assets/girl2.jpeg'

const Team = () => {
  return (
    <div className="bg-gray-700 px-4 sm:px-6 py-8 sm:py-10 text-white min-h-screen w-full">

      {/* Heading */}
      <h1 className="text-center font-semibold text-3xl sm:text-4xl lg:text-5xl pb-4">
        Our Team
      </h1>

      <hr className="w-48 sm:w-64 mx-auto border-2 mb-8 sm:mb-10" />

      {/* Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  max-w-[90vw] mx-auto">

        {/* Elon Musk */}
        <div className="border-2 border-white rounded p-1 w-full">

          <div className="w-full bg-[#111111] border-2 border-white rounded p-1">

            <img
              src={elonmusk}
              alt="Elon Musk"
              className="w-full h-72 sm:h-80 lg:h-[44vh] object-cover"
            />

            <div className="text-center py-5">

              <h2 className="text-[#e66b9a] text-2xl sm:text-3xl italic font-bold">
                Elon Musk
              </h2>

              <h3 className="text-white text-2xl sm:text-3xl italic font-bold py-3 sm:py-4">
                CEO & Founder
              </h3>

              <p className="text-[#ff6347] text-base sm:text-lg lg:text-xl italic font-bold">
                Web Developer & Programmer
              </p>

            </div>

          </div>
        </div>


        {/* Girl 2 */}
        <div className="border-2 border-white rounded p-1 w-full">

          <div className="w-full bg-[#111111] border-2 border-white rounded p-1">

            <img
              src={girl2}
              alt="Team Member"
              className="w-full h-72 sm:h-80 lg:h-[44vh] object-cover"
            />

            <div className="text-center py-5">

              <h2 className="text-[#e66b9a] text-2xl sm:text-3xl italic font-bold">
                Team Member
              </h2>

              <h3 className="text-white text-2xl sm:text-3xl italic font-bold py-3 sm:py-4">
                CEO & Founder
              </h3>

              <p className="text-[#ff6347] text-base sm:text-lg lg:text-xl italic font-bold">
                Web Developer & Programmer
              </p>

            </div>

          </div>
        </div>


        {/* Girl 1 */}
        <div className="border-2 border-white rounded p-1 w-full">

          <div className="w-full bg-[#111111] border-2 border-white rounded p-1">

            <img
              src={girl1}
              alt="Team Member"
              className="w-full h-72 sm:h-80 lg:h-[44vh] object-cover"
            />

            <div className="text-center py-5">

              <h2 className="text-[#e66b9a] text-2xl sm:text-3xl italic font-bold">
                Team Member
              </h2>

              <h3 className="text-white text-2xl sm:text-3xl italic font-bold py-3 sm:py-4">
                CEO & Founder
              </h3>

              <p className="text-[#ff6347] text-base sm:text-lg lg:text-xl italic font-bold">
                Web Developer & Programmer
              </p>

            </div>

          </div>
        </div>

      </div>

    </div>
  )
}

export default Team