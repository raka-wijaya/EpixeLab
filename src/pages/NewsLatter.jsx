import React, { useState } from 'react';
import Image from '../assets/News/Frame.png'

function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage('Please enter your email.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    if (!email.endsWith('@gmail.com')) {
      setMessage('Email must be a @gmail.com address.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setLoading(true);
    setMessage('');

    setTimeout(() => {
      setLoading(false);
      setMessage('Sorry, the server is not responding. Please try again later.');
    }, 2000);
  };

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">SUBSCRIBE</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0b1b35] leading-tight">
            Subscribe Our Newsletter
          </h2>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-4xl mx-auto">
          <div className="hidden md:flex flex-shrink-0 w-full md:w-1/3 lg:w-1/4 justify-center">
            <img 
              src={Image} 
              alt="Newsletter Envelope" 
              className="w-full max-w-[200px] h-auto"
            />
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left md:w-2/3 lg:w-3/4 space-y-6">
            <p className="text-gray-600 text-base md:text-lg max-w-prose">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
            </p>
            <form onSubmit={handleSubscribe} className="w-full max-w-md flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Your E-mail here..." 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
                disabled={loading}
              />
              <button 
                type="submit"
                className={`px-6 py-4 rounded-lg text-white font-semibold text-lg whitespace-nowrap transition-colors duration-200 ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}
                disabled={loading}
              >
                {loading ? 'Subscribing...' : 'Subscribe Our Newsletter'}
              </button>
            </form>
            {message && (
              <p className="text-red-600 text-sm mt-2">
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
