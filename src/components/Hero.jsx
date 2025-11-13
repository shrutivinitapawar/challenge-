
import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1740&q=80')",
      }}
    >
      
      <div className="absolute inset-0 bg-black/70"></div>

      
      <div className="relative z-10 text-center px-4 sm:px-6 md:px-12 lg:px-20 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg">
          Welcome to{" "}
          <span className="text-amber-500">The Hungry Monk</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
          Experience luxury dining with rich flavors and an unforgettable ambiance.
        </p>

        
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          <a
            href="#menu"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 shadow-md hover:shadow-amber-600/40 hover:scale-105"
          >
            🍽️ Explore Menu
          </a>
          <a
            href="#contact"
            className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black px-8 py-3 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 hover:shadow-amber-400/40 hover:scale-105"
          >
            📞 Book a Table
          </a>
        </div>
      </div>
    </section>
  );
}
