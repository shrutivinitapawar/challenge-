
import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-black text-white py-16 sm:py-20 px-4 sm:px-8 md:px-16 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16"
    >
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1740&q=80"
          alt="Restaurant Interior"
          className="w-full max-w-md md:max-w-lg rounded-2xl shadow-lg shadow-amber-700/30 hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 text-amber-500 drop-shadow-lg">
          About The Hungry Monk
        </h2>

        <p className="text-gray-300 text-base sm:text-lg mb-6 leading-relaxed">
          At{" "}
          <span className="text-amber-400 font-semibold">The Hungry Monk</span>, 
          we believe that dining is more than just eating — it’s an experience.  
          From our hand-crafted dishes to the cozy ambience, every detail is 
          designed to make you feel at home.
        </p>

        <p className="text-gray-400 text-base sm:text-lg mb-8 leading-relaxed">
          Our chefs use the finest ingredients, blending traditional flavors 
          with modern presentation. Whether you're here for a quick bite or a 
          romantic dinner, we promise an unforgettable taste journey.
        </p>

        <a
          href="#menu"
          className="bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-3 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 shadow-md hover:shadow-amber-600/40 hover:scale-105"
        >
          🍷 Explore Our Menu
        </a>
      </div>
    </section>
  );
}
