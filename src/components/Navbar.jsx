import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    // blended navbar: transparent and part of hero
    <header className="fixed top-0 left-0 w-full z-40 nav-hero nav-height">
      <nav className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6 md:px-8">
        <Link to="/" className="text-2xl font-semibold tracking-tight">SM</Link>

        <div className="hidden md:flex gap-8 text-gray-700">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <Link to="/services" className="hover:text-black transition">Services</Link>
          <Link to="/work" className="hover:text-black transition">Work</Link>
          <Link to="/testimonials" className="hover:text-black transition">Testimonials</Link>
        </div>

        <div className="hidden md:block">
          <Link to="/contact" className="px-4 py-2 rounded-full bg-black text-white hover:opacity-90 transition">
            Hire Me
          </Link>
        </div>

        {/* small mobile CTA */}
        <div className="md:hidden">
          <Link to="/contact" className="px-3 py-2 rounded-full bg-black text-white text-sm">
            Hire
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
