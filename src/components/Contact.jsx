// import React, { useState } from "react";

// export default function Contact() {
//   const [rating, setRating] = useState(0);
//   const [hover, setHover] = useState(0);

//   return (
//     <section
//       id="contact"
//       className="w-full bg-black text-white py-24 px-6 md:px-16 flex flex-col items-center"
//     >
      
//       <div className="text-center mb-16">
//         <h2 className="text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">
//           Contact Us
//         </h2>
//         <p className="text-gray-400 max-w-2xl mx-auto text-lg">
//           We'd love to hear from you! Whether you want to book a table, plan a
//           party, or just say hello — get in touch.
//         </p>
//       </div>

      
//       <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">
        
//         <div className="space-y-8">
//           <div>
//             <h3 className="text-2xl font-bold text-amber-400 mb-4">
//               The Hungry Monk Restaurant & Cafe
//             </h3>
//             <h4>Tarun Dewase, Anurag Sen</h4>

//             <p className="text-gray-300 text-lg leading-relaxed">
//               📍 Ramleela Gate inside Balaji Mall, Raisen M.P <br />
//               📞 +91 7721875272, 7440968654 <br />
//               ✉️ contact@hungrymonk.in
//             </p>

//             <p className="text-gray-400 text-sm italic mt-2">
//               Open Daily: 12:00 PM – 11:00 PM
//             </p>
//           </div>

          
//           <div className="bg-neutral-900 p-6 rounded-2xl shadow-lg shadow-amber-700/30">
//             <h4 className="text-xl font-semibold text-amber-400 mb-4">
//               Leave Us Your Feedback
//             </h4>

//             <p className="text-gray-400 mb-3 text-sm">
//               We value your feedback — tell us how your experience was!
//             </p>

            
//             <div className="flex gap-2 mb-5">
//               {[1, 2, 3, 4, 5].map((star) => (
//                 <button
//                   key={star}
//                   type="button"
//                   onClick={() => setRating(star)}
//                   onMouseEnter={() => setHover(star)}
//                   onMouseLeave={() => setHover(0)}
//                   className={`text-3xl transition-all duration-300 ${
//                     (hover || rating) >= star
//                       ? "text-amber-500 scale-110"
//                       : "text-gray-600"
//                   }`}
//                 >
//                   ★
//                 </button>
//               ))}
//             </div>

            
//             <textarea
//               rows="4"
//               placeholder="Share your thoughts..."
//               className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
//             ></textarea>

            
//             <button
//               type="submit"
//               className="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-amber-600/40 hover:scale-105"
//             >
//               ✨ Submit Feedback
//             </button>
//           </div>
//         </div>

        
//         <form className="bg-neutral-900 p-8 rounded-2xl shadow-lg shadow-amber-700/20 space-y-6">
//           <div>
//             <label className="block text-gray-300 mb-2 font-semibold">
//               Name
//             </label>
//             <input
//               type="text"
//               placeholder="Your Name"
//               className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-gray-300 mb-2 font-semibold">
//               Email
//             </label>
//             <input
//               type="email"
//               placeholder="your@email.com"
//               className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-gray-300 mb-2 font-semibold">
//               Message
//             </label>
//             <textarea
//               rows="5"
//               placeholder="Type your message..."
//               className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
//               required
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-amber-600/40 hover:scale-105"
//           >
//             📩 Send Message
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }


import React, { useState } from "react";

export default function Contact() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <section
      id="contact"
      className="w-full bg-black text-white py-20 px-6 sm:px-10 lg:px-16 flex flex-col items-center"
    >
    
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">
          Contact Us
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          We'd love to hear from you! Whether you want to book a table, plan a
          party, or just say hello — get in touch.
        </p>
      </div>

      
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
    
        <div className="space-y-8">
        
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-amber-400 mb-3">
              The Hungry Monk Restaurant & Cafe
            </h3>
            <h4 className="text-lg font-semibold">Tarun Dewase, Anurag Sen</h4>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mt-2">
              📍 Ramleela Gate inside Balaji Mall, Raisen M.P <br />
              📞 +91 7721875272, 7440968654 <br />
              ✉️ contact@hungrymonk.in
            </p>

            <p className="text-gray-400 text-sm italic mt-2">
              Open Daily: 12:00 PM – 11:00 PM
            </p>
          </div>

      
          <div className="bg-neutral-900 p-5 sm:p-6 rounded-2xl shadow-lg shadow-amber-700/30">
            <h4 className="text-xl sm:text-2xl font-semibold text-amber-400 mb-3">
              Leave Us Your Feedback
            </h4>

            <p className="text-gray-400 mb-3 text-sm sm:text-base">
              We value your feedback — tell us how your experience was!
            </p>

  
            <div className="flex gap-2 mb-5 justify-center sm:justify-start">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  className={`text-2xl sm:text-3xl transition-all duration-300 ${
                    (hover || rating) >= star
                      ? "text-amber-500 scale-110"
                      : "text-gray-600"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>


            <textarea
              rows="4"
              placeholder="Share your thoughts..."
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            ></textarea>
            
            <button
              type="submit"
              className="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 sm:py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-amber-600/40 hover:scale-105"
            >
              ✨ Submit Feedback
            </button>
          </div>
        </div>

        <form className="bg-neutral-900 p-6 sm:p-8 rounded-2xl shadow-lg shadow-amber-700/20 space-y-5 sm:space-y-6">
          <div>
            <label className="block text-gray-300 mb-2 font-semibold text-sm sm:text-base">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2 font-semibold text-sm sm:text-base">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2 font-semibold text-sm sm:text-base">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Type your message..."
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-amber-600/40 hover:scale-105"
          >
            📩 Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
