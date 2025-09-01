import React, { useState } from 'react';
import Image from '../assets/Navbar/Logo.svg';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const Navigate = useNavigate();

  const Login = () => {
    Navigate('/login')
  }

  return (
    <nav className='bg-white fixed top-0 left-0 right-0 z-90 shadow-sm'>
      <div className='container mx-auto px-4 py-4 md:px-6 md:py-6 lg:px-8 lg:py-6'>
        <div className='flex justify-between items-center'>

            <img src={Image} alt="Logo" className='h-8 w-auto'/>

          <div className='hidden md:flex flex-grow justify-center items-center gap-8'>
            <ul className='flex gap-8'>
              <li><Link to="/" className='text-lg text-black hover:font-bold transition-colors'>Home</Link></li>
              <li><Link to="/about" className='text-lg text-black hover:font-bold transition-colors'>About Us</Link></li>
              <li><Link to="/our-app" className='text-lg text-black hover:font-bold transition-colors'>Our App</Link></li>
              <li><Link to="/contact" className='text-lg text-black hover:font-bold transition-colors'>Contacts</Link></li>
            </ul>
          </div>

          <div className='hidden md:flex gap-4'>
            <button onClick={Login} className='px-4 py-2 text-black rounded-lg hover:font-bold transition-colors'>Log In</button>
            {/* <button className='px-4 py-2 bg-[#ff6600] hover:bg-[#e65c00] transition-colors rounded-lg text-white text-lg'>Sign Up</button> */}
          </div>

          <div className='md:hidden'>
            <button onClick={toggleMenu} className='text-black focus:outline-none'>
              {isOpen ? <X size={26}/> : <Menu size={26}/>}
            </button>
          </div>

        </div>
      </div>

      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-white`}>
        <ul className='flex flex-col items-center space-y-4 py-4'>
          <li><Link to="/" className='text-lg text-black'>Home</Link></li>
          <li><Link to="/about" className='text-lg text-black'>About Us</Link></li>
          <li><Link to="/our-app" className='text-lg text-black'>Our App</Link></li>
          <li><Link to="/contact" className='text-lg text-black'>Contacts</Link></li>
          <li className="w-full text-center mt-4">
            <button onClick={Login} className='w-11/12 py-2 border border-black rounded-md text-black'>Log In</button>
          </li>
          {/* <li className="w-full text-center">
            <button className='w-11/12 py-2 bg-[#ff6600] hover:bg-[#e65c00] transition-colors rounded-md text-white'>Sign Up</button>
          </li> */}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;