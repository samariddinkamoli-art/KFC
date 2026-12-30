import React from 'react'
import logo from '../assets/Logo.svg'
import whatS from '../assets/WhatsAppIcon.svg'
import phone from '../assets/phoneIcon.svg'
import face from '../assets/faceIcon.svg'
import twit from '../assets/twitIcon.svg'
import inst from '../assets/instaIcon.svg'

const Info = () => {
    return (
        <div className='w-full max-h-8 bg-[#F02228] flex justify-between items-center p-20 font-[Inter] font-semibold text-[24px] text-white'>

            <img src={logo} alt="" />

            <div className='flex justify-center items-center gap-5'>
                <button className='cursor-pointer'><img src={whatS} alt="" /></button>
                <p>0823 -1267 - 7711</p>
            </div>

            <div className='flex justify-center items-center gap-5'>
                <button className='cursor-pointer'><img src={phone} alt="" /></button>
                <p>(021) 889 - 0011</p>
            </div>

            <div className='flex justify-center items-center gap-10'>
                <button className='cursor-pointer'><img src={face} alt="" /></button>
                <button className='cursor-pointer'><img src={twit} alt="" /></button>
                <button className='cursor-pointer'><img src={inst} alt="" /></button>
            </div>
        </div>
    )
}

export default Info
