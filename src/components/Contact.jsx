import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-12 text-center">
      <h2 className="text-4xl font-bold mb-4 text-blue-600">Contact Us</h2>
      <p className="text-lg text-gray-700 mb-6 max-w-2xl">
        We’d love to hear from you! Fill out the form below to get in touch.
      </p>

      <form className="w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
        <textarea
          placeholder="Message"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32"
        ></textarea>
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </div>
  );
}
