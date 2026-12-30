import React from 'react'
import bobo from '../assets/image 32.svg'
import send from '../assets/send.svg'

const Footer = () => {
    return (
        <div className='w-full h-105.5 bg-[#202329] text-white flex justify-between items-center'>

            <div className='w-158.75 h-58 flex justify-between items-start pl-15'>

                <div className='w-40 h-58 grid'>
                    <p className='font-[Manrope] font-medium text-[20px] leading-7.5'>Company</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>About us</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Blog</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Contact us</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Pricing</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Testimonials</p>
                </div>

                <div className='w-40 h-58 grid'>
                    <p className='font-[Manrope] font-medium text-[20px] leading-7.5'>Support</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Help center</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Terms of service</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Legal</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Privacy policy</p>
                    <p className='font-[Manrope] fonr-normal text-[#D9DBE1] text-[16px] leading-6.5'>Status</p>
                </div>

                <div className='w-63.75 h-23.5 grid relative'>
                    <p className='font-[Manrope] font-medium text-[20px] leading-7.5'>Stay up to date</p>
                    <input type="email" placeholder='Your email adress' className='w-63.75 h-10 rounded-lg pl-3 bg-gray-700 font-[Manrope] font-normal text-[14px] text-[#D9DBE1]' />
                    <img src={send} className='absolute top-13.5 right-3' alt="" />
                </div>

            </div>

            <div className='w-115 h-116 relative'>
                <img src={bobo} className='absolute top-8.5 right-2' alt="" />

                <p className='absolute top-100 -left-174 font-[Manrope] font-normal text-[14px] text-[#D9DBE1]'>© 2021 KFCKU. All rights reserved</p>

                <div className='w-98.75 h-6 font-[Manrope] font-400 text-[#D9DBE1] text-[14px] flex justify-between items-center absolute top-99 -left-18 divide-x pl-1'>
                    <p className='pr-3'>Terms & Conditions</p>
                    <p className='pr-3'>Privacy Policy</p>
                    <p className='pr-3'>Sitemap</p>
                    <p>Disclaimer</p>
                </div>
            </div>

        </div>
    )
}

export default Footer
