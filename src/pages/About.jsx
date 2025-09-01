// src/pages/About.jsx
import React from 'react';

function About() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">ABOUT US</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0b1b35] leading-tight">
            Embracing the Future of Digital Business
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            We are **Epixelab**, a passionate team dedicated to pushing the boundaries of digital design and development. We believe that every great idea deserves an outstanding platform.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-bold text-[#0b1b35] mb-4">Our Vision</h3>
            <p className="text-gray-600 text-base">
              To be the trusted partner for businesses of all sizes, providing innovative digital solutions that not only meet expectations but exceed them. We envision a world where every business, regardless of its scale, can connect with its audience through seamless and memorable digital experiences.
            </p>
          </div>
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-bold text-[#0b1b35] mb-4">Our Mission</h3>
            <ul className="list-disc list-inside text-gray-600 text-base space-y-2">
              <li>
                <span className="font-semibold">Creating Meaningful Digital Experiences:</span> We build user-centric products, ensuring every interaction feels intuitive and delightful.
              </li>
              <li>
                <span className="font-semibold">Blending Aesthetics with Functionality:</span> We make no compromises. Our designs are not only beautiful but also perfectly functional to achieve your business goals.
              </li>
              <li>
                <span className="font-semibold">Developing Long-Term Solutions:</span> We build strong foundations. Our solutions are designed for scalability and growth, helping your business stay relevant in an ever-evolving market.
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 md:mt-24 text-center">
          <h3 className="text-3xl font-bold text-[#0b1b35] mb-4">Our Team</h3>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            Behind every project is our dedicated team of designers, developers, and project managers. We work collaboratively, closely tackling even the most complex challenges. Our diversity of perspectives and expertise is the driving force behind every innovation we deliver.
          </p>
          <p className="mt-8 text-lg font-semibold text-orange-500">
            If you're ready to take your ideas to the next level, we're here to help you make them a reality. Let's build something extraordinary together.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;