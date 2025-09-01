import React from 'react';
import { Play } from 'lucide-react'; 
import Services from './Service';
import Many from './Many';
import HeroImage from '../assets/Home/Image.svg'; 
import TestimonialsSection from './Testimoni';
import OurTeam from './Team'
import Newsletter from './NewsLatter';

function Hero() {
  return (
    <>
    <div className="bg-white text-[#0b1b35] py-20 md:py-20 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2 text-center md:text-left z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            We boost <span className="text-[#ff6600]">growth</span> for your startup business
          </h1>
          <p className="text-base sm:text-lg text-[#0b1b35] mb-8 max-w-md mx-auto md:mx-0">
            Our goal is top at the heart of creativity services industry as a digital creator. In has after comment
          </p>
          <div className="flex justify-center md:justify-start items-center gap-4">
            <button className="bg-[#ff6600] hover:bg-[#e65c00] text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg">
              Get Started
            </button>
            <button className="flex items-center gap-2 text-gray-800 hover:text-gray-600 font-semibold py-3 px-4 rounded-lg transition-colors duration-300">
              <div className="bg-white text-[#ff6600] p-2 rounded-full flex items-center justify-center border-2 border-[#ff6600]">
                <Play size={18} fill="currentColor" />
              </div>
              Learn More
            </button>
          </div>
        </div>
        <div className="hidden md:flex md:w-1/2 relative justify-center md:justify-end items-center z-0">
          <img 
            src={HeroImage} 
            alt="Man looking at phone" 
            className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto relative z-10" 
          />
          <div className="absolute top-[45px] right-[355px] bg-white p-4 rounded-xl shadow-xl flex items-center space-x-3 w-64 z-20">
            <span className="text-xl">📈</span>
            <div>
              <p className="font-bold text-gray-800">100% Business Growth</p>
              <div className="flex items-center text-sm text-gray-600">
                <span className="text-yellow-500 mr-1">★</span> 4.9 (1520 Reviews)
              </div>
            </div>
          </div>
          <div className="absolute bottom-[60px] right-[10px] bg-white p-4 rounded-xl shadow-xl flex items-center space-x-3 w-64 z-20">
            <span className="text-xl">😊</span>
            <div>
              <p className="font-bold text-gray-800">1,000,000 Happy Clients</p>
              <div className="flex items-center text-sm text-gray-600">
                <span className="text-yellow-500 mr-1">★</span> 4.9 (5k Reviews)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Services/>
    <Many/>
    <TestimonialsSection/>
    <OurTeam/>
    <Newsletter/>
    </>
  );
}

export default Hero;