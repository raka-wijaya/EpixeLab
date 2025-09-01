import React from 'react';
import { Phone, Mail } from 'lucide-react';

function Contact() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">CONTACT US</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0b1b35] leading-tight mb-4">
            Get in Touch
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            We're ready to help you. Please contact us by phone or email.
          </p>
          <div className="mt-10 flex flex-col md:flex-row items-center gap-6">
            <a 
              href="tel:+628123456789"
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 transition-colors rounded-lg text-white font-semibold text-lg whitespace-nowrap flex items-center gap-2"
            >
              <Phone size={20} />
              <span className="font-bold">+62 812-3456-789</span>
            </a>
            <a 
              href="mailto:info@epixelab.com"
              className="px-8 py-4 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors font-semibold text-lg whitespace-nowrap flex items-center gap-2"
            >
              <Mail size={20} />
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
