import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="absolute top-10 z-50 w-full">
      <div className="mx-auto flex h-[8vh] max-w-full items-center justify-between px-20">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/navbar/logo.png"
            alt="Profuel"
            className="h-24 w-auto object-contain"
          />
        </Link>

        {/* Right Menu */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-7 text-[13px] font-medium text-white">
            <Link to="/" className="text-[#9cff3b]">
              Home
            </Link>
            <Link to="/franchise" className="transition hover:text-[#9cff3b]">
              Franchise
            </Link>
            <Link to="/contact" className="transition hover:text-[#9cff3b]">
              Contact US
            </Link>
          </div>

          <Link
            to="/get-profule"
            className="rounded-[7px] bg-gradient-to-r from-[#7CFF42] to-[#42D62E] px-6 py-3 text-[13px] font-semibold text-white transition hover:scale-105"
          >
            Get Profule
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;