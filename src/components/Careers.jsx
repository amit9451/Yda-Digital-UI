import React from "react";

export default function Careers() {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12 text-center space-y-12">

      {/* PAGE TITLE */}
      <div>
        <h2 className="text-4xl font-bold mb-4 text-blue-600">Careers</h2>
        <p className="text-lg text-gray-700">
          Join our team and be a part of a company that values innovation, collaboration, and excellence.
        </p>
      </div>

      {/* CURRENT OPENINGS */}
      <div className="max-w-3xl w-full bg-gray-50 p-8 rounded-2xl shadow-md text-left">
        <h3 className="text-2xl font-semibold text-blue-600 mb-4">Current Openings</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Full Stack Software Engineer</li>
          <li>LLM Python Engineer</li>
          <li>Quality Assurance Specialist</li>
        </ul>
      </div>

      {/* WHY WORK WITH US */}
      <div className="max-w-3xl w-full bg-gray-50 p-8 rounded-2xl shadow-md text-left">
        <h3 className="text-2xl font-semibold text-blue-600 mb-4">Why Work With Us?</h3>
        <p className="text-gray-700 mb-4">
          At <strong>YDA Digitals</strong>, we foster a culture of growth and learning. Our team enjoys:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Competitive salaries</li>
          <li>Flexible working hours</li>
          <li>Health and wellness benefits</li>
          <li>Opportunities for professional development</li>
        </ul>
      </div>

      {/* HOW TO APPLY */}
      <div className="max-w-3xl w-full bg-gray-50 p-8 rounded-2xl shadow-md text-left">
        <h3 className="text-2xl font-semibold text-blue-600 mb-4">How to Apply</h3>
        <p className="text-gray-700">
          If you are interested in any of the positions listed above, please send your resume and cover letter to{" "}
          <strong>hello@ydadigitals.com</strong>.
        </p>
      </div>

    </div>
  );
}
