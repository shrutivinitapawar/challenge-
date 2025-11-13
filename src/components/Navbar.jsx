
import React, { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setMenuOpen(!menuOpen);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="w-full fixed top-0 left-0 bg-black bg-opacity-80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="The Hungry Monk Logo"
            className="w-12 h-12 rounded-full object-cover border-2 border-amber-500"
          />
          <h1 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
            <span className="text-amber-500">The Hungry Monk</span>
            <br />
            <span className="text-sm font-normal text-gray-300">
              Restaurant & Cafe
            </span>
          </h1>
        </div>


        <ul className="hidden md:flex space-x-8 text-lg font-semibold">
          {["home", "about", "services", "menu", "contact"].map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className="text-gray-300 hover:text-amber-500 transition-all duration-300"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            </li>
          ))}
        </ul>

      
        <button
          className="md:hidden text-gray-300 text-3xl hover:text-amber-500 transition-all duration-300"
          onClick={handleMenuToggle}
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <ul className="md:hidden bg-black bg-opacity-90 backdrop-blur-md flex flex-col items-center space-y-4 py-6 text-lg font-semibold text-gray-300 transition-all duration-300">
          {["home", "about", "services", "menu", "contact"].map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                onClick={handleLinkClick}
                className="block hover:text-amber-500 transition-all duration-300"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
