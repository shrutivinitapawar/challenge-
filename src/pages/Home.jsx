
import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
    
      <section className="min-h-screen w-full">
        <Hero />
      </section>

    
      <section className="w-full bg-black text-white py-16 sm:py-20 md:py-24 px-6 sm:px-10 md:px-16">
        <About />
      </section>
    </main>
  );
}
