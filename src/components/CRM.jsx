import React from "react";

export default function CRM() {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12 text-center space-y-12">

      {/* PAGE TITLE */}
      <div>
        <h2 className="text-4xl font-bold mb-4 text-blue-600">ydadigitals CRM Product</h2>
        <p className="text-lg max-w-3xl text-gray-700">
          Our World-Class CRM Solution
        </p>
      </div>

      {/* FEATURES */}
      <div className="max-w-3xl w-full bg-gray-50 p-8 rounded-2xl shadow-md text-left">
        <h3 className="text-2xl font-semibold text-blue-600 mb-4">Features</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Intuitive User Interface</li>
          <li>Customizable Dashboards</li>
          <li>Advanced Analytics and Reporting</li>
          <li>Seamless Integration with Other Tools</li>
          <li>Mobile Access for On-the-Go Management</li>
        </ul>
      </div>

      {/* BENEFITS */}
      <div className="max-w-3xl w-full bg-gray-50 p-8 rounded-2xl shadow-md text-left">
        <h3 className="text-2xl font-semibold text-blue-600 mb-4">Benefits</h3>
        <p className="text-gray-700 leading-relaxed">
          Our CRM product helps businesses streamline their processes, improve customer relationships, and drive sales growth. With powerful features and user-friendly design, it is the perfect solution for companies of all sizes.
        </p>
      </div>

      {/* HOW IT CAN HELP */}
      <div className="max-w-3xl w-full bg-gray-50 p-8 rounded-2xl shadow-md text-left">
        <h3 className="text-2xl font-semibold text-blue-600 mb-4">How It Can Help Your Business</h3>
        <p className="text-gray-700 leading-relaxed">
          By implementing our CRM solution, you can enhance your customer engagement, automate routine tasks, and gain valuable insights into your business performance. Let <strong>ydadigitals</strong> help you take your business to the next level.
        </p>
      </div>

    </div>
  );
}
