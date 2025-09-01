import React from 'react'
import VanessaLaird from '../assets/OurTeam/Meet The Team.svg'
import MasonCampbell from '../assets/OurTeam/Meet The Team1.svg'
import IreaEvans from '../assets/OurTeam/Meet The Team2.svg'
import { Twitter, Facebook, Instagram } from 'lucide-react';

function Team() {
    const MemberTeam = [
        {
            image: VanessaLaird,
            name: 'Vanessa Laird',
            position: 'Product Designer',
            sosial: {
                facebook: 'https://www.facebook.com/login/',
                instagram: 'https://www.instagram.com/accounts/login/',
                twitter: 'https://x.com/i/flow/login'
            }
        },
        {
            image: MasonCampbell,
            name: 'Mason Campbell',
            position: 'Product Designer',
            sosial: {
                facebook: 'https://www.facebook.com/login/',
                instagram: 'https://www.instagram.com/accounts/login/',
                twitter: 'https://x.com/i/flow/login'
            }
        },
        {
            image: IreaEvans,
            name: 'Irea Evans',
            position: 'Product Manager',
            sosial: {
                facebook: 'https://www.facebook.com/login/',
                instagram: 'https://www.instagram.com/accounts/login/',
                twitter: 'https://x.com/i/flow/login'
            }
        }
    ]
  return (
    <div className='container mx-auto py-10 md:py-24 px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-center items-center flex-col gap-5'>
            <h1 className='text-[#8a898e] text-sm font-semibold uppercase tracking-wider'>OUR TEAM</h1>
            <h2 className='text-[#0b1b35] text-4xl lg:text-5xl font-extrabold'>Meet The Team</h2>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10'>
            {MemberTeam.map((member, index) => (
                <div key={index} className='bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center'>
                    <img src={member.image} alt={member.name} className='w-32 h-32 rounded-full mb-6 object-cover border-4 border-white shadow-md' />
                    <h3 className='text-[#0b1b35] text-xl font-bold '>{member.name}</h3>
                    <p className='text-[#8a898e] text-sm font-semibold mb-10'>{member.position}</p>
                    <div className='flex justify-center items-center gap-6'>
                        <a href={member.sosial.facebook} aria-label='facebook' className="text-gray-400 hover:text-gray-700 transition-colors duration-200">
                            <Facebook size={24} />
                        </a>
                        <a href={member.sosial.instagram} aria-label='instagram' className="text-gray-400 hover:text-gray-700 transition-colors duration-200">
                            <Instagram size={24} />
                        </a>
                        <a href={member.sosial.twitter} aria-label='twitter' className="text-gray-400 hover:text-gray-700 transition-colors duration-200">
                            <Twitter size={24} />
                        </a>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Team