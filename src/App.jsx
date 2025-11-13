
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./components/Services";
import Menu from "./components/Menu";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full overflow-x-hidden bg-black text-white scroll-smooth">
      
      <Navbar />

      <main className="pt-[70px] sm:pt-[80px]"> 
        
        <section id="home" className="min-h-screen">
          <Home />
        </section>

        <section
          id="services"
          className="py-16 sm:py-20 md:py-24 px-6 sm:px-10 md:px-16 bg-neutral-900"
        >
          <Services />
        </section>

        <section
          id="menu"
          className="py-16 sm:py-20 md:py-24 px-6 sm:px-10 md:px-16 bg-black"
        >
          <Menu />
        </section>

        <section
          id="contact"
          className="py-16 sm:py-20 md:py-24 px-6 sm:px-10 md:px-16 bg-neutral-900"
        >
          <Contact />
           <Footer />
        </section>
      </main>
    </div>
  );
}
