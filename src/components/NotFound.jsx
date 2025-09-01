import React from 'react';
import { Telescope } from 'lucide-react';

function NotFound() {
  return (
    <div className='container mx-auto mt-20 md:mt-20 lg:mt-20 px-4 py-4 flex items-center justify-center'>
      <div className="flex flex-col items-center text-center">
        <Telescope size={80} />
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold text-gray-800 mb-4">404</h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-gray-600 font-semibold">Oops! Page Not Found</p>
        <p className="mt-4 text-gray-500">
          Sorry, the page you are looking for may not be available.
        </p>
        <a 
          href="/" 
          className="mt-8 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}

export default NotFound;