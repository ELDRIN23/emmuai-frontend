import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-extrabold tracking-wide">
            EmmuAI
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className="font-semibold hover:text-yellow-300 transition-colors duration-300"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="font-semibold hover:text-yellow-300 transition-colors duration-300"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="font-semibold hover:text-yellow-300 transition-colors duration-300"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800/90 backdrop-blur-sm">
          <div className="flex flex-col space-y-2 px-4 py-4">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block font-semibold py-2 px-3 rounded hover:bg-gray-700 transition-all"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="block font-semibold py-2 px-3 rounded hover:bg-gray-700 transition-all"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block font-semibold py-2 px-3 rounded hover:bg-gray-700 transition-all"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
