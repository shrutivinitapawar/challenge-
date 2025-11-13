import React from "react";

function IconUtensils() {
  return (
    <svg className="w-12 h-12 sm:w-14 sm:h-14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 2v7M11 2v7M7 11c0 3 2 5 4 5s4-2 4-5V2M3 21c0-3 2.5-6 6-6s6 3 6 6"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconTruck() {
  return (
    <svg className="w-12 h-12 sm:w-14 sm:h-14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M1 12h12v6H1z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 14h6l2 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 20a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM6 20a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="currentColor" />
      <path d="M13 12V7a1 1 0 00-1-1H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconEvent() {
  return (
    <svg className="w-12 h-12 sm:w-14 sm:h-14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M16 3v4M8 3v4M3 10h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

export default function Services() {
  const items = [
    {
      Icon: IconUtensils,
      title: "Fine Dining",
      desc:
        "Cozy atmosphere with gourmet dishes and handcrafted beverages, curated by our expert chefs.",
    },
    {
      Icon: IconTruck,
      title: "Fast Delivery",
      desc:
        "Fresh meals delivered hot and fast — savor The Hungry Monk taste from the comfort of your home.",
    },
    {
      Icon: IconEvent,
      title: "Private Events",
      desc:
        "Host birthdays, anniversaries, or business dinners in our private dining space with personalized menus.",
    },
  ];

  return (
    <section
      id="services"
      className="w-full bg-gradient-to-b from-black via-neutral-900 to-black text-white py-16 sm:py-24 px-4 sm:px-8 md:px-16"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">
          Our Services
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          From cozy dine-ins to private catering, we serve every occasion with excellence and taste.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {items.map((it, idx) => (
          <div
            key={idx}
            className="group bg-neutral-800 rounded-2xl p-6 sm:p-8 shadow-lg shadow-amber-700/20 hover:shadow-amber-500/30 hover:scale-105 transform transition-all duration-500 text-center"
          >

            <div className="flex justify-center mb-6 text-amber-400">
              <it.Icon />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3">
              {it.title}
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {it.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
