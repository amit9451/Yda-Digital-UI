import React from "react";

export default function Home() {
  return (
    <div>
      {/* ✅ HERO SECTION */}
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

      {/* ✅ ABOUT / INFO SECTION */}
      <section className="py-16 bg-gray-50 text-center">
        <h2 className="text-4xl font-bold mb-6 text-blue-600">
          Why Choose YDA DIGITAL
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-700">
          We specialize in building modern, scalable, and user-friendly CRM
          solutions tailored to help businesses automate their workflow and
          connect with customers efficiently.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              Custom CRM
            </h3>
            <p className="text-gray-600">
              We create custom CRM systems that fit your workflow perfectly and
              scale with your business.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              Expert Team
            </h3>
            <p className="text-gray-600">
              Our dedicated team of developers and designers ensures quality and
              innovation in every project.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              24/7 Support
            </h3>
            <p className="text-gray-600">
              Get round-the-clock support and updates to keep your business
              running smoothly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
