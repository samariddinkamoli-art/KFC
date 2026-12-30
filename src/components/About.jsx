import React from 'react'
import screen1 from '../assets/Screen Shot 2021-11-23 at 19.57 1.svg'
import screen2 from '../assets/Screen Shot 2021-11-23 at 19.57 2.svg'
import iphone from '../assets/Group.svg'
import playMarket from '../assets/Google Play Badge.svg'

const About = () => {
    return (
        <div className='w-full h-81.5 bg-linear-to-l from-[#FFB737] to-[#FFBE4B]'>

            <div className='w-4/5 m-auto'>

                <div className='relative'>
                    <img src={screen1} className='absolute -top-20 left-40 z-20' alt="" />
                    <img src={screen2} className='absolute z-10 -top-10 left-87' alt="" />
                </div>

                <div className='w-121.25 h-36 relative left-165 top-10'>
                    <p className='font-[Inter] font-bold text-[40px] text-white leading-[120%] mb-5 '>Now With your favorite kfc mobile application in your pocket</p>
                    <div className='w-full flex justify-start items-center gap-5'>
                        <button className='w-33.75 h-10 cursor-pointer hover:shadow-[0_4px_10px_rgba(199,22,0)]'><img src={iphone} alt="" /></button>
                        <button className='w-33.75 h-10 cursor-pointer hover:shadow-[0_4px_10px_rgba(199,22,0)]'><img src={playMarket} alt="" /></button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About
