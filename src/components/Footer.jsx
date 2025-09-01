import React from 'react';
import Logo from '../assets/Navbar/Logo.svg'; 
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-white py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-16 order-2 md:order-1 mt-8 md:mt-0">
            <img src={Logo} className="w-[111px] h-8" alt="Logo" />
            <p className="font-sans text-sm md:text-base text-gray-500">
              © 2020 Epixelab. All rights reserved.
            </p>
          </div>

          {/* Bagian Kanan: Menu Navigasi */}
          <ul className="flex flex-wrap justify-start gap-6 md:gap-10 order-1 md:order-2 mb-6 md:mb-0">
            <li><Link to="/portfolio" className="font-sans text-base text-gray-500 hover:text-gray-900 transition-colors duration-200 cursor-pointer">Portfolio</Link></li>
            <li><Link to="/how_it_works" className="font-sans text-base text-gray-500 hover:text-gray-900 transition-colors duration-200 cursor-pointer">How it Works</Link></li>
            <li><Link to="/pricing" className="font-sans text-base text-gray-500 hover:text-gray-900 transition-colors duration-200 cursor-pointer">Pricing</Link></li>
            <li><Link to="/about" className="font-sans text-base text-gray-500 hover:text-gray-900 transition-colors duration-200 cursor-pointer">About</Link></li>
            <li><Link to="/login" className="font-sans text-base text-gray-500 hover:text-gray-900 transition-colors duration-200 cursor-pointer">Login</Link></li>
          </ul>

        </div>

        <hr className="my-8 md:my-10 border-gray-200" />
        <p className="font-sans text-sm md:text-base text-gray-600">
          Startup Framework contains components and complex blocks which can
          easily be integrated into almost any design.
        </p>
      </div>
    </footer>
  );
}

export default Footer;