import React from 'react'

import buketKril from '../assets/basket-kril.png'
import buketKrilCombo from '../assets/bask-with-cola.png'
import buketNaggets from '../assets/bask-naggets.png'
import stripCombo from '../assets/kombo-cola-strips.png'
import buketBig from '../assets/big-bask.png'
import strelaRost from '../assets/strela-rost.svg'
import strelaChap from '../assets/streal-chap.svg'

const Menu = () => {
    return (
        <div className='w-4/5 h-42 m-auto bg-[#ffffff] flex justify-between items-center p-7 pt-5 pl-15 pr-15 relative'>
            <button className='w-45 h-11 rounded-[22px] bg-linear-to-br from-[#FFC71F] to-[#FFAF18] 
            shadow-[2px_4px_12px_rgba(255,199,31,0.25)] font-[Inter] font-bold text-lg text-[#FFFFFF] absolute -top-6 left-[40%]'>
                Menu</button>
            
            <img src={strelaChap} alt="" />
            <div className='w-full h-40 flex justify-between items-center'>

                <div className='h-30 text-center'>
                    <img src={buketKril} className='h-30 w-130' alt="" />
                    <p className='font-[Inter] font-semibold text-[11px] text-[#000000]'>9 PCS WINGS BUCKET</p>
                </div>

                <div className='h-30 text-center'>
                    <img src={buketKrilCombo} alt="" />
                    <p className='font-[Inter] font-semibold text-[11px] text-[#000000]'>SUPER FAMILY HCC</p>
                </div>

                <div className='h-30 text-center'>
                    <img src={buketNaggets} alt="" />
                    <p className='font-[Inter] font-semibold text-[11px] text-[#000000]'>WINGS BUCKET</p>
                </div>

                <div className='h-30 text-center'>
                    <img src={stripCombo} alt="" />
                    <p className='font-[Inter] font-semibold text-[11px] text-[#000000]'>WINGER COMBO BBQ</p>
                </div>

                <div className='h-30 text-center'>
                    <img src={buketBig} alt="" />
                    <p className='font-[Inter] font-semibold text-[11px] text-[#000000]'>SNACK BUCKET 1</p>
                </div>

                <div className='h-30 text-center'>
                    <img src={buketBig} alt="" />
                    <p className='font-[Inter] font-semibold text-[11px] text-[#000000]'>WINGS BUCKET</p>
                </div>

            </div>
            <img src={strelaRost}  alt="" />
            <p className='font-[Inter] font-semibold text-[11px] text-[#000000]'></p>
        </div>
    )
}

export default Menu
