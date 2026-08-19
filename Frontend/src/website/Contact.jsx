
import React from 'react'

const Contact = () => {
  return (
    <div className="bg-gray-700 flex flex-col items-center pt-8 sm:pt-10 text-white min-h-screen w-full">

      {/* Heading */}
      <h1 className="text-center font-semibold text-3xl sm:text-4xl lg:text-5xl pb-2">
        Contact Us
      </h1>

      <hr className="w-48 sm:w-60 lg:w-72 mx-auto border-2 mb-8 sm:mb-10" />

      {/* Main Content */}
      <div className="w-full flex flex-col lg:flex-row">

        {/* Left Side */}
        <div className="bg-black text-white w-full lg:w-[45vw] xl:w-[50vw] py-8 sm:py-10 px-6 sm:px-8 lg:px-10 flex flex-col justify-start">

          <h2 className="text-[#FFFF00] text-xl sm:text-2xl font-bold italic tracking-wide mb-5 sm:mb-6">
            CONTACT US FORM
          </h2>

          <p className="text-gray-200 text-sm sm:text-base lg:text-lg text-justify leading-relaxed">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Eveniet quaerat voluptate at et! Architecto, fugiat excepturi
            veniam, aspernatur et quia omnis, nemo sed voluptates vero ut
            deleniti maxime odit sapiente laborum sunt. Fugit, unde expedita?
            Dicta dignissimos animi voluptatum, dolor asperiores consequatur
            pariatur excepturi, nesciunt, neque quibusdam repudiandae.
          </p>

        </div>

        {/* Right Side / Form */}
        <div className="bg-white w-full lg:flex-1 p-6 sm:p-8 lg:p-10">

          <form className="flex flex-col space-y-5 sm:space-y-6">

            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="text-black text-xs sm:text-sm font-bold italic"
              >
                YOUR NAME :
              </label>

              <input
                type="text"
                id="name"
                name="name"
                className="w-full mt-2 border border-gray-600 text-sm outline-none text-black p-2 sm:p-3"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="text-black text-xs sm:text-sm font-bold italic"
              >
                EMAIL ADDRESS :
              </label>

              <input
                type="email"
                id="email"
                name="email"
                className="w-full mt-2 border border-gray-600 text-sm outline-none text-black p-2 sm:p-3"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="text-black font-bold italic"
              >
                MESSAGE:
              </label>

              <textarea
                id="message"
                name="message"
                rows="7"
                className="w-full mt-2 border border-gray-600 p-2 sm:p-3 text-sm outline-none text-black resize-y"
              ></textarea>
            </div>

            {/* Submit */}
            <div>
              <button
                type="submit"
                className="bg-[#7f7f7f] text-white text-xl sm:text-2xl lg:text-3xl font-serif font-bold italic px-6 sm:px-8 w-48 sm:w-60 h-14 sm:h-16 rounded-lg border-4 border-black shadow-md hover:bg-orange-600 transition"
              >
                SUBMIT
              </button>
            </div>

          </form>

        </div>

      </div>
    </div>
  )
}

export default Contact