
import React from "react";

export default function Menu() {
  const dishes = [
    {
      name: "Pasta",
      price: "₹150",
      img: "https://plus.unsplash.com/premium_photo-1664478288635-b9703a502393?w=600&auto=format&fit=crop&q=60",
      desc: "Creamy pasta tossed with wild mushrooms, truffle oil, and parmesan.",
    },
    {
      name: "Butter Paneer Masala-Kulcha",
      price: "₹150",
      img: "https://media.istockphoto.com/id/1325272041/photo/green-peas-or-matar-paneer-curry.jpg?s=612x612&w=0&k=20&c=Yxqj_2i3laxM3eHmmkWiv_eylyQf30X4KJ0VxslnLh4=",
      desc: "A rich, creamy Indian curry made with paneer in a tomato-based gravy.",
    },
    {
      name: "Veg Noodles",
      price: "₹109",
      img: "https://media.istockphoto.com/id/1292637257/photo/veg-hakka-noodles-a-popular-oriental-dish-made-with-noodles-and-vegetables-served-over-a.jpg?s=1024x1024&w=is&k=20&c=0RM7yJSu5IRjWLEOD2CO_9GOkNiNy_sEH0lGCAwduQ8=",
      desc: "Stir-fried noodles with a colorful mix of crunchy vegetables and savory sauces.",
    },
    {
      name: "Cold Coffee",
      price: "₹90",
      img: "https://media.istockphoto.com/id/955891376/photo/ice-coffee-in-a-tall-glass-with-cream-poured-over-brown-sugar-and-coffee-beans-cold-summer.jpg?s=612x612&w=0&k=20&c=NscNjm7yyckPCGAro9PIgYNS7QPGNx2KnSPnmhdwQ7Q=",
      desc: "A chilled coffee drink served with cream — refreshing and energizing.",
    },
    {
      name: "Masala Dosa",
      price: "₹130",
      img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=60",
      desc: "A crispy South Indian dosa stuffed with spiced mashed potatoes.",
    },
    {
      name: "French Fries",
      price: "₹250",
      img: "https://media.istockphoto.com/id/1218213212/photo/homemade-french-fries-with-ketchup-and-mayonnaise-on-rustic-wooden-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=QYwXP0-whoz7Cni7CXNfIyT_pOcRpZUYHqkTYH4MEhA=",
      desc: "Golden, crispy fries served with tangy sauces — a universal favorite.",
    },
  ];

  return (
    <section
      id="menu"
      className="w-full bg-black text-white py-20 px-4 sm:px-8 md:px-16"
    >
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">
          Our Special Menu
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          Crafted with passion, served with love — savor every bite.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto">
        {dishes.map((dish, index) => (
          <div
            key={index}
            className="bg-neutral-900 rounded-2xl overflow-hidden shadow-md shadow-amber-700/20 hover:shadow-amber-500/40 transform hover:scale-105 transition-all duration-500"
          >
            <img
              src={dish.img}
              alt={dish.name}
              className="w-full h-48 sm:h-56 md:h-60 object-cover"
            />
            <div className="p-4 sm:p-6">
              <div className="flex justify-between items-center mb-2 sm:mb-3">
                <h3 className="text-lg sm:text-xl font-bold text-amber-400">
                  {dish.name}
                </h3>
                <span className="text-sm sm:text-lg font-semibold text-gray-300">
                  {dish.price}
                </span>
              </div>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {dish.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 sm:mt-16">
        <a
          href="#contact"
          className="bg-amber-600 hover:bg-amber-700 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 shadow-md hover:shadow-amber-600/40 hover:scale-105"
        >
          🍽️ Reserve Your Table
        </a>
      </div>
    </section>
  );
}
