import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Careers from "./components/Careers";
import CRM from "./components/CRM";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      {/* Navbar always visible */}
      <Navbar />

      {/* Main content with padding for fixed navbar */}
      <div className="pt-20 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/crm" element={<CRM />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      {/* Footer always visible */}
      <Footer />
    </Router>
  );
}
