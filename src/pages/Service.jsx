import React from 'react';
import { LineChart, Video, BarChart2 } from 'lucide-react'; 

function Services() {
  const serviceCards = [
    {
      icon: <LineChart size={40} color="#0B1B35" />,
      title: "Graphic Design",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper metus. Nunc dapibus laoreet dolor nec imperdiet.",
    },
    {
      icon: <Video size={40} color="#0B1B35" />,
      title: "Video Editing",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper metus. Nunc dapibus laoreet dolor nec imperdiet.",
    },
    {
      icon: <BarChart2 size={40} color="#0B1B35" />,
      title: "Digital Marketing",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper metus. Nunc dapibus laoreet dolor nec imperdiet.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-[#ff6600] text-sm font-semibold uppercase tracking-wider mb-2">SERVICE</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0b1b35] leading-tight">
            Our Vision & Our Goal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCards.map((card, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-start text-left"
            >
              <div className="bg-gray-100 p-4 rounded-xl mb-6">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#0b1b35] mb-4">
                {card.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;