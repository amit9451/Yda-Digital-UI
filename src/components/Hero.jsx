import React from "react";

export default function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="bg-black bg-opacity-50 rounded-2xl text-center px-8 py-12 max-w-3xl mx-4">
        <h1 className="text-white text-3xl md:text-4xl font-bold mb-4 leading-snug">
          Empowering Your Business with Innovative Software Solutions
        </h1>
        <p className="text-gray-200 text-lg mb-8">
          We provide consulting, development, and world-class CRM products.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full text-lg transition-all duration-300 shadow-lg">
          Get in Touch
        </button>
      </div>
    </section>
  );
}
