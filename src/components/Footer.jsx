import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center py-6 mt-10">
      <p className="text-sm">
        © {new Date().getFullYear()} YDA DIGITAL. All rights reserved.
      </p>
      <div className="flex justify-center space-x-6 mt-3">
        <a href="#" className="hover:text-blue-400">Facebook</a>
        <a href="#" className="hover:text-blue-400">LinkedIn</a>
        <a href="#" className="hover:text-blue-400">Twitter</a>
      </div>
    </footer>
  );
}
