import React from 'react'
import quote from '../assets/“.svg'
import quoteB from '../assets/Quote Mark.svg'

const Any = () => {
    return (
        <div className='w-full h-185 bg-[#FBEEE4] relative'>

            <img src={quote} className='opacity-40 absolute left-90 top-9 z-0' alt="" />

            <div className='absolute top-25 left-73'>
                <p className='w-111.25 font-[Manrope] font-extrabold text-5xl leading-16 text-gray-900'>Real Stories from Real Customers</p>
                <p className='font-[Manrope] font-normal text-[18px] text-gray-900'>Get inspired by these stories.</p>
            </div>

            <div className='w-80 h-90 rounded-lg p-11 bg-white shadow-[0_10px_20px_#29292A12] flex gap-2 absolute top-68 left-92'>

                <img src={quoteB} className='w-4 h-3.5 opacity-60' alt="" />

                <div>
                    <p className='font-[Manrope] font-normal text-[18px] text-gray-900 mb-5'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tempor pellentesque a tempus sit tempor facilisi molestie. Lacus mi gravida bibendum convallis. Felis fusce mi sollicitudin vel adipiscing dictum.</p>
                    <p className='font-[Manrope] font-bold text-[18px] text-gray-900 mb-2'>Floyd Miles</p>
                    <p className='font-[Manrope] font-medium text-[14px] text-gray-400'>@floydmiles</p>
                </div>

            </div>

            <div className='w-108 h-55 rounded-lg p-8 bg-white 
            shadow-[0_10px_20px_#29292a12] flex gap-2 font-[Manrope] text-gray-900
            absolute top-37 left-180'>

                <img src={quoteB} className='w-4 h-3.5 opacity-60' alt="" />
                    
                <div>
                    <p className='font-normal text-[18px] mb-5'> Convallis sapien vitae amet, gravida in neque. Lorem facilisis iaculis varius tristique porttitor ante non.</p>
                    <p className='font-bold text-[18px] mb-2'>Jane Cooper</p>
                    <p className='font-medium text-[14px] text-gray-400'>@janeeec</p>
                </div>
            </div>

            <div className='w-82 h-58 rounded-lg p-6 bg-white 
            shadow-[0_10px_20px_#29292a12] flex gap-2 font-[Manrope] text-gray-900
            absolute top-100 left-180'>

                    <img src={quoteB} className='w-4 h-3.5 opacity-60' alt="" />

                    <div>
                        <p className='font-normal text-[18px] mb-5'>Lacus mi gravida bibendum convallis. Felis fusce mi sollicitudin vel adipiscing dictum.</p>
                        <p className='font-bold text-[18px] mb-2'>Kristin Watson</p>
                        <p className='font-medium text-[14px] text-gray-400'>@watsonkrs</p>
                    </div>
                </div>

        </div>
    )
}

export default Any
