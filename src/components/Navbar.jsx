import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", to: "/" },
    { name: "About Us", to: "/about" },
    { name: "Careers", to: "/careers" },
    { name: "CRM Solution", to: "/crm" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        <h1 className="text-2xl font-bold text-gray-900">YDA DIGITAL</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-lg font-semibold text-gray-900">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.to}
                className="hover:text-blue-600 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <ul className="md:hidden bg-white py-4 flex flex-col items-center space-y-4 font-semibold text-gray-800">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.to}
                className="hover:text-blue-600"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
