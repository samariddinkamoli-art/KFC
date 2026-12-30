import React from 'react'

import logo from '../assets/Logo.svg'
import person from '../assets/person.svg'
import bag from '../assets/bag.svg'
import nqtoo from '../assets/nqtoo.svg'

import ring1 from '../assets/doira.svg'
import ring2 from '../assets/doira2.svg'
import ring3 from '../assets/doira3.svg'
import ring4 from '../assets/doira4.svg'
import ring5 from '../assets/doira5.svg'

import price from '../assets/price.svg'
import bucetKril from '../assets/basket-kril.png'
import krili from '../assets/kril.png'
import fri from '../assets/fri.png'
import Menu from './Menu'

const Header = () => {
    return (
        <div className='w-full h-auto grid justify-center items-center bg-linear-to-br from-[#FF4029] to-[#F02228] m-auto text-white relative overflow-hidden'>

            <div className='w-4/5 h-23.75 flex justify-between items-start p-10'>

                <img src={logo} className='z-10' alt="" />

                <div className='flex justify-between items-center gap-15'>

                    <div className='flex justify-center items-center gap-10'>
                        <p>ABOUT US</p>
                        <p>FIND US</p>
                        <p>ALL COMPAIGNS</p>
                    </div>

                    <div className='flex justify-center items-center gap-5'>
                        <button className='w-11 h-11 bg-[#FFFFFF] flex justify-center items-center rounded-full drop-shadow-[0_4px_11px_rgba(0,0,0,0.25)]'><img src={person} alt="" /></button>
                        <button className='w-11 h-11 bg-[#FFFFFF] flex justify-center items-center rounded-full drop-shadow-[0_4px_11px_rgba(0,0,0,0.25)]'><img src={bag} alt="" /></button>
                    </div>
                
                </div>

            </div>

            <div className='w-full flex items-center '>
                <div className='w-133.25 grid gap-10 mt-10 mb-15'>
                    <p className='font-[Inter] font-extrabold text-6xl leading-[100%]'>JAGONYA AYAM BUCKET MENU CAMPAIGN</p>
                    <p className='font-[Inter] font-normal text-[18px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna id ut velit convallis nec sit felis. Non non sagittis aenean enim tellus erat semper. Enim a eros urna aliquam, tempor, tortor.</p>
                    <button className='w-68.5 h-16 rounded-4xl border-4 border-white border-solid font-semibold
                     font-[Inter] text-[18px] cursor-pointer bg-[#F53627] hover:bg-[#e03023]
                     drop-shadow-[0_7px_12px_rgba(0,0,0,0.25)]
                     '>ORDER NOW</button>
                    <img src={nqtoo} alt="" />
                </div>

                <div className='w-151.75 h-132.5 flex justify-center items-center relative mb-15'>
                    <img src={bucetKril} className='-rotate-12 absolute z-10' alt="" />
                    <img src={price} className='w-48.5 h-48.5 absolute z-0 top-15 left-100' alt="" />
                    <img src={krili} className='w-85.25 h-64 absolute bottom-20 left-18' alt="" />
                    <img src={fri} className='z-10 rotate-9 absolute -bottom-8 -right-12' alt="" />
                </div>
            </div>

        </div>
    )
}

export default Header
