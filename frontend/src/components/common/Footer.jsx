import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import { FiPhone } from "react-icons/fi";

const Footer = () => {
  return (
  <footer className="bg-black text-white relative">
  {/* Top */}
  <div className="flex items-start justify-between px-20 py-16">
    
    {/* Left */}
    <div className="flex flex-col">
      <img
        src="/footer/logo.png"
        alt="ProFuel"
        className="w-50 absolute top-[-1.8rem] "
      />

      <h3 className="mt-8 text-2xl font-medium leading-relaxed">
        The Future Of Protein
        <br />
        Is Automated.
      </h3>

      <div className="mt-8 flex items-center gap-7">
        <FaInstagram className="text-5xl" />
        <FaFacebookF className="text-4xl" />
        <FaYoutube className="text-5xl" />
        <FaLinkedinIn className="text-5xl" />
      </div>
    </div>

    {/* Middle */}
    <div className="flex flex-col">
      <h4 className="mb-8 text-3xl font-medium">
        Quick Links
      </h4>

      <div className="flex flex-col gap-6 text-xl">
        <a href="/">Home</a>
        <a href="/franchise">Franchise</a>
        <a href="/contact">Contact Us</a>
      </div>
    </div>

    {/* Right */}
    <div className="flex flex-col">
      <h4 className="mb-8 text-3xl font-medium">
        Contact Us
      </h4>

      <div className="flex flex-col gap-7 text-xl">
        <div className="flex items-center gap-5">
          <HiOutlineMail className="text-3xl" />
          <span>hello@profuel.in</span>
        </div>

        <div className="flex items-center gap-5">
          <HiOutlineLocationMarker className="text-3xl" />
          <span>India</span>
        </div>

        <div className="flex items-center gap-5">
          <FiPhone className="text-3xl" />
          <span>+91 **********</span>
        </div>
      </div>
    </div>
  </div>

  {/* Divider */}
  <div className="h-px w-full bg-white/20" />

  {/* Bottom */}
  <div className="py-8 text-center">
    <p className="text-lg  text-white/90">
      © 2026 profuel. all rights reserved.
    </p>
  </div>
</footer>
  );
};

export default Footer;