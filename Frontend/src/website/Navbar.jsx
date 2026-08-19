
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="bg-gradient-to-r from-black to-blue-400 text-white px-6 sm:px-10 min-h-24 py-5">

      <div className="flex items-center h-20 justify-between">

        {/* Logo */}
        <h1 className="text-2xl sm:text-3xl font-semibold font-mono">
          Aliza Technical
        </h1>

        {/* Hamburger Icon */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-4xl"
        >
          ☰
        </button>

        {/* Desktop Navbar */}
        <div className="hidden lg:flex gap-x-12 text-xl font-semibold">

          <Link to="/" className="hover:text-yellow-200 hover:underline">
            Home
          </Link>

          <Link to="/about" className="hover:text-yellow-200 hover:underline">
            About Us
          </Link>

          <Link to="/gallery" className="hover:text-yellow-200 hover:underline">
            Image Gallery
          </Link>

          <Link to="/service" className="hover:text-yellow-200 hover:underline">
            Services
          </Link>

          <Link to="/team" className="hover:text-yellow-200 hover:underline">
            Our Team
          </Link>

          <Link to="/contact" className="hover:text-yellow-200 hover:underline">
            Contact Us
          </Link>

        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden flex flex-col items-center gap-y-4 mt-5 text-lg font-semibold">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About Us
          </Link>

          <Link to="/gallery" onClick={() => setMenuOpen(false)}>
            Image Gallery
          </Link>

          <Link to="/service" onClick={() => setMenuOpen(false)}>
            Services
          </Link>

          <Link to="/team" onClick={() => setMenuOpen(false)}>
            Our Team
          </Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact Us
          </Link>

        </div>
      )}

    </div>
  )
}

export default Navbar