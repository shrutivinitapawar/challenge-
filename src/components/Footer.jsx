
import React from "react";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-16">
    
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-700 pb-10">
        
      
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={logo}
              alt="The Hungry Monk Logo"
              className="w-14 h-14 rounded-full border-2 border-amber-500 object-cover"
            />
            <div>
              <h2 className="text-2xl font-extrabold text-amber-500">
                The Hungry Monk
              </h2>
              <p className="text-sm text-gray-400">Restaurant & Cafe</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Experience luxury dining with rich flavors and unforgettable ambiance.  
            Your comfort and taste are our top priorities.
          </p>
        </div>

       
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-amber-500 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-300">
            {["home", "about", "services", "menu", "contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className="hover:text-amber-500 transition-colors duration-300"
                >
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-amber-500 mb-4">
            Contact Us
          </h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li className="flex items-center justify-center md:justify-start">
             
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-amber-500 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.516 4.55a1 1 0 01-.272 1.04l-1.93 1.93a11.05 11.05 0 005.657 5.657l1.93-1.93a1 1 0 011.04-.272l4.55 1.516a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              +91  7440968654,7721875272
            </li>
            <li className="flex items-center justify-center md:justify-start">
            
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-amber-500 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 12H8m8 0l-8-8m8 8l-8 8"
                />
              </svg>
              info@hungrymonk.com
            </li>
            <li className="flex items-center justify-center md:justify-start">
             
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-amber-500 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 10c4.418 0 8-5.582 8-10a8 8 0 10-16 0c0 4.418 3.582 10 8 10z"
                />
              </svg>
             Ramleela Gate inside Balaji Mall, Raisen M.P

            </li>
          </ul>

         
          <div className="flex justify-center md:justify-start space-x-4 mt-6">
       
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center bg-amber-500 rounded-full hover:bg-amber-600 transition"
              aria-label="Facebook"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M22.675 0H1.325A1.327 1.327 0 000 1.325v21.351A1.327 1.327 0 001.325 24h11.483V14.708H9.692v-3.62h3.116V8.413c0-3.1 1.894-4.788 4.662-4.788 1.325 0 2.464.099 2.796.143v3.243h-1.918c-1.504 0-1.795.715-1.795 1.764v2.313h3.587l-.467 3.62h-3.12V24h6.116A1.327 1.327 0 0024 22.675V1.325A1.327 1.327 0 0022.675 0z" />
              </svg>
            </a>

      
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center bg-amber-500 rounded-full hover:bg-amber-600 transition"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.343 3.608 1.317.975.974 1.256 2.242 1.317 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.061 1.366-.342 2.633-1.317 3.608-.975.974-2.242 1.255-3.608 1.317-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.061-2.633-.343-3.608-1.317-.974-.975-1.255-2.242-1.317-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.343-2.633 1.317-3.608.975-.974 2.242-1.255 3.608-1.317C8.416 2.175 8.796 2.163 12 2.163zm0 1.837c-3.16 0-3.522.012-4.766.069-1.043.048-1.611.224-1.982.396a3.56 3.56 0 00-1.283.837 3.56 3.56 0 00-.837 1.283c-.172.371-.348.939-.396 1.982-.057 1.244-.069 1.606-.069 4.766s.012 3.522.069 4.766c.048 1.043.224 1.611.396 1.982.185.401.43.765.837 1.172.407.407.771.652 1.172.837.371.172.939.348 1.982.396 1.244.057 1.606.069 4.766.069s3.522-.012 4.766-.069c1.043-.048 1.611-.224 1.982-.396a3.56 3.56 0 001.283-.837 3.56 3.56 0 00.837-1.283c.172-.371.348-.939.396-1.982.057-1.244.069-1.606.069-4.766s-.012-3.522-.069-4.766c-.048-1.043-.224-1.611-.396-1.982a3.56 3.56 0 00-.837-1.283 3.56 3.56 0 00-1.283-.837c-.371-.172-.939-.348-1.982-.396-1.244-.057-1.606-.069-4.766-.069zm0 3.845a5.993 5.993 0 110 11.986 5.993 5.993 0 010-11.986zm0 9.871a3.879 3.879 0 100-7.757 3.879 3.879 0 000 7.757zm6.406-10.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
              </svg>
            </a>

            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center bg-amber-500 rounded-full hover:bg-amber-600 transition"
              aria-label="Twitter"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M24 4.557a9.828 9.828 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.918 4.918 0 00-8.384 4.482A13.944 13.944 0 011.671 3.15a4.915 4.915 0 001.523 6.557 4.898 4.898 0 01-2.229-.616v.062a4.918 4.918 0 003.946 4.827 4.902 4.902 0 01-2.224.085 4.923 4.923 0 004.6 3.419A9.867 9.867 0 010 19.54a13.905 13.905 0 007.548 2.212c9.056 0 14.009-7.513 14.009-14.028 0-.213-.004-.425-.014-.636A9.935 9.935 0 0024 4.557z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

    
      <div className="max-w-7xl mx-auto mt-8 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-amber-500 font-semibold">The Hungry Monk</span>.  
        All Rights Reserved.
      </div>
    </footer>
  );
}
