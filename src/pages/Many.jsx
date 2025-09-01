import React from 'react'
import Image from '../assets/Many/Video Player.svg'

function Many() {
  return (
    <div className='container mx-auto py-10 md:py-24 px-4 sm:px-6 lg:px-8'>
      <div className='flex flex-col md:flex-row items-center justify-between gap-12'>
        <div className='flex flex-col space-y-5 text-center md:text-left mb-8 md:mb-0'>
          <h1 className='text-[#1e0e62] font-medium text-3xl md:text-4xl lg:text-5xl leading-tight'>Many Blocks and Components</h1>
          <p className='text-[#151439] text-base md:text-lg max-w-lg mx-auto md:mx-0'>Startup Framework contains components and complex blocks which can easily be integrated into almost any design.</p>
          <button className='px-6 py-3 w-fit bg-[#ff6600] hover:bg-[#e65c00] transition-colors rounded-lg text-white text-lg mx-auto md:mx-0'>Explore</button>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
            <img src={Image} alt="Video Player" className="hidden md:flex w-full max-w-xl h-auto" />
        </div>
      </div>
    </div>
  )
}

export default Many;