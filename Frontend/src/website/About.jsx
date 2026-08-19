import React from 'react'
import company from "../assets/company.jpeg"

const About = () => {
  return (
    <div className="bg-gray-700 px-6 sm:px-8 lg:px-11 py-10 text-white min-h-screen">

      {/* Heading */}
      <h1 className="text-center font-semibold text-3xl sm:text-4xl lg:text-5xl pb-4">
        About us
      </h1>

      <hr className="w-40 sm:w-52 lg:w-60 mx-auto border-2" />

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 mt-10 lg:mt-0 lg:min-h-[75vh]">

        {/* Image */}
        <img
          src={company}
          alt="Company Building"
          className="rounded-lg shadow-lg w-full sm:w-[30rem] lg:w-[40rem] max-w-full border-4 border-white border-dotted"
        />

        {/* Text */}
        <p className="font-medium text-base sm:text-lg lg:text-xl text-justify leading-relaxed max-w-3xl">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Omnis enim
          minus debitis harum corporis dolorum! Voluptates, consectetur.
          Aspernatur iure quis aut soluta, corporis minima cum, perferendis
          quia facilis officiis sunt reprehenderit nobis incidunt debitis
          doloremque distinctio velit cumque dolor deserunt, eaque accusamus
          cupiditate molestiae tempora! Autem ducimus magni laudantium animi!
        </p>

      </div>

    </div>
  )
}

export default About