
import React from 'react'
import buildings from '../assets/buildings.jpeg'
import building2 from '../assets/building2.jpeg'
import building3 from '../assets/building3.jpeg'
import building4 from '../assets/building4.jpeg'
import building5 from '../assets/building5.jpeg'
import building6 from '../assets/building6.jpeg'
import buiding7 from '../assets/buiding7.jpeg'
import building8 from '../assets/building8.jpeg'
import building9 from '../assets/building9.jpeg'

const Gallery = () => {
  return (
    <div className="bg-slate-600 min-h-screen w-full py-6 px-4 sm:px-6">

      {/* Heading */}
      <h1 className="text-center font-semibold text-3xl sm:text-4xl lg:text-5xl pb-5 text-white">
        Image Gallery
      </h1>

      <hr className="w-48 sm:w-[21rem] mx-auto border-2" />

      {/* Gallery */}
      <div className="py-8 sm:py-9 px-2 sm:px-4 lg:px-9">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* Image 1 */}
          <img
            src={buildings}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 2 */}
          <img
            src={building2}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 3 */}
          <img
            src={building3}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 4 */}
          <img
            src={building4}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 5 */}
          <img
            src={building5}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 6 */}
          <img
            src={building6}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 7 */}
          <img
            src={buiding7}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 8 */}
          <img
            src={building8}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

          {/* Image 9 */}
          <img
            src={building9}
            alt="Building"
            className="w-full h-64 sm:h-56 lg:h-64 object-cover opacity-45 hover:border-4 border-white hover:opacity-100 hover:scale-105 lg:hover:scale-110 transition duration-700"
          />

        </div>
      </div>

    </div>
  )
}

export default Gallery