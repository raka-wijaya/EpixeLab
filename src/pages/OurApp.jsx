import React from 'react';
import { Sparkles, BarChart, Users } from 'lucide-react';

function OurApp() {
  const appFeatures = [
    {
      icon: <Sparkles size={32} className="text-orange-500" />,
      title: 'Innovative Design',
      description: 'Enjoy a modern, clean, and intuitive interface. Every element is crafted to provide the best user experience.',
    },
    {
      icon: <BarChart size={32} className="text-blue-500" />,
      title: 'Powerful Analytics',
      description: 'Gain valuable insights with detailed data analytics. Monitor your performance and make informed decisions.',
    },
    {
      icon: <Users size={32} className="text-green-500" />,
      title: 'Seamless Collaboration',
      description: 'Teamwork becomes more efficient with seamless collaboration features. Communicate and share information without friction.',
    },
  ];

  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">OUR APP FEATURES</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0b1b35] leading-tight">
            Everything You Need, In One App
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            Our app is designed to simplify your workflow, boost productivity, and help you achieve your goals faster.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {appFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center transition-transform duration-300 hover:scale-105"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-[#0b1b35] mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurApp;
