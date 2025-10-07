import React from "react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-12 text-center">
      {/* ABOUT / COMPANY INFO SECTION */}
      <h2 className="text-4xl font-bold mb-8 text-blue-600">About Us</h2>

      <div className="max-w-5xl text-left space-y-8 bg-gray-50 p-8 rounded-2xl shadow-md">
        <div>
          <h3 className="text-2xl font-semibold text-blue-600 mb-2">
            Our Mission
          </h3>
          <p className="text-gray-700 leading-relaxed">
            At <strong>YDA Digitals (Yda Enterprises)</strong>, our mission is
            to provide exceptional software consulting and outsourcing services
            that empower businesses to achieve their goals.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-blue-600 mb-2">
            Our Vision
          </h3>
          <p className="text-gray-700 leading-relaxed">
            We envision a world where businesses can leverage technology to
            enhance their operations and drive growth.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-blue-600 mb-2">
            Our Values
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Integrity</li>
            <li>Innovation</li>
            <li>Collaboration</li>
            <li>Excellence</li>
            <li>Excellence</li>

            <li>Excellence</li>

            <li>Excellence</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-blue-600 mb-2">
            Our Team
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Our team consists of highly skilled professionals with extensive
            experience in software development, project management, and
            consulting.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-blue-600 mb-2">
            Company History
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Founded in 2024, <strong>YDA Digitals</strong> has grown from a
            small startup to a leading provider of software solutions, serving
            clients across various industries.
          </p>
        </div>
      </div>
    </div>
  );
}
