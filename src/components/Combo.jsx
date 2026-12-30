import React from 'react'
import bobo1 from '../assets/image 31.svg'
import sheese from '../assets/cheesburger.svg'
import neW from '../assets/new.svg'
import bCheese from '../assets/bucet-cheese.svg'
import zBox from '../assets/zuper-box.svg'
import wBucet from '../assets/wing-bucet.png'
import coca from '../assets/coca-cola.svg'
import mCheese from '../assets/cheese-mini.svg'
import sause from '../assets/sauce.svg'
import mKril from '../assets/mKril.svg'
import bWCola from '../assets/bask-with-cola.png'

const Combo = () => {
    return (
        <div className='w-full h-164.75 bg-linear-to-l from-[#F8E7DD] to-[#FFFAF0]'>
            <img src={bobo1} className='w-full z-0 absolute' alt="" />
            <div className='w-4/5 m-auto pt-20 p-7 flex flex-wrap justify-between items-center'>
                <div className='w-94.25 h-50 rounded-xl bg-[#FFFFFF] shadow-[7px_10px_24px_rgba(255,199,31,0.22)] p-3 mb-20 flex justify-start items-center relative z-10'>
                    <div>
                        <p className='font-[Inter] font-extrabold text-2xl text-[#000000] w-31.75'>ANY DAY OFFERS</p>
                        <p className='font-[Inter] font-medium text-[14px] text-[#868686]'>KRISPY BURGER</p>
                        <button className='w-31.25 h-9 rounded-[18px] bg-[#F73D27] font-[Inter] font-bold text-base text-white'>Rp. 20,999</button>
                    </div>
                    <img src={sheese} className='z-10 w-47 h-35.25 absolute top-5 right-5' alt="" />
                    <div className='w-38.5 h-38.5 rounded-full bg-[#FFC71F] absolute top-4 right-5 z-0'></div>
                    <img src={neW} className='w-12.25 h-10 absolute top-2 right-7' alt="" />
                </div>

                <div className='w-94.25 h-50 rounded-xl bg-[#F22D2A] shadow-[7px_10px_24px_rgba(255,199,31,0.22)] p-3 mb-20 flex justify-start items-center relative z-10'>
                    <div>
                        <p className='font-[Inter] font-extrabold text-2xl text-white w-37'>ALA KARTE SPECIAL</p>
                        <p className='font-[Inter] font-medium text-[14px] text-white'>KOLONEL YAKINIKU</p>
                        <button className='w-31.25 h-9 rounded-[18px] bg-[#FFC71F] font-[Inter] font-bold text-base text-[#000000]'>Rp. 35,999</button>
                    </div>
                    <img src={bCheese} className='z-10 absolute top-5 -right-1' alt="" />
                    <div className='w-38.5 h-38.5 rounded-full bg-white absolute top-4 right-5 z-0'></div>
                </div>

                <div className='w-94.25 h-50 rounded-xl bg-white shadow-[7px_10px_24px_rgba(255,199,31,0.22)] p-3 mb-20 flex justify-start items-center relative z-10'>
                    <div>
                        <p className='font-[Inter] font-extrabold text-2xl text-[#000000] w-37'>SPECIAL COMBO BOX</p>
                        <p className='font-[Inter] font-medium text-[14px] text-[#868686]'>KRISPY BURGER</p>
                        <button className='w-31.25 h-9 rounded-[18px] bg-[#f22d2a] font-[Inter] font-bold text-base text-white'>Rp.55,999</button>
                    </div>
                    <img src={zBox} className='z-10 absolute top-5 -right-1' alt="" />
                    <div className='w-38.5 h-38.5 rounded-full bg-[#ffc71f] absolute top-4 right-5 z-0'></div>
                    <img src={neW} className='w-12.25 h-10 absolute top-2 right-7 z-10' alt="" />
                </div>

                <div className='w-143.75 h-52.75 rounded-xl bg-white shadow-[7px_10px_24px_rgba(255,199,31,0.22)] p-3 mb-20 flex justify-start items-center relative z-10'>
                    <div>
                        <p className='font-[Inter] font-extrabold text-2xl text-[#000000] w-50'>SPECIAL COMBO DUOS</p>
                        <p className='font-[Inter] font-medium text-[14px] text-[#868686]'>MAKAN BARENG SAMA SI DIA CUMAN</p>
                        <button className='w-31.25 h-9 rounded-[18px] bg-white font-[Inter] font-bold text-red-600 flex'>
                            <p className='text-[14px]'>Rp.</p>
                            <p className='text-[40px] -rotate-13'>50,999</p>
                        </button>
                    </div>
                    <img src={wBucet} className='w-80 h-60 -rotate-8 z-10 absolute -top-3 -right-5' alt="" />
                    <div className='w-38.5 h-38.5 rounded-full bg-[#ffc71f] absolute top-10 right-5 z-0'></div>
                    <img src={coca} className='absolute top-25 right-45 z-20' alt="" />
                    <img src={mCheese} className='absolute top-30 right-32 z-10' alt="" />
                    <img src={sause} className='absolute top-35 right-12 z-10' alt="" />
                    <img src={mKril} className='absolute top-15 right-0' alt="" />
                </div>

                <div className='w-143.75 h-52.75 rounded-xl bg-white shadow-[7px_10px_24px_rgba(255,199,31,0.22)] p-3 mb-20 flex justify-start items-center relative z-10'>
                    <div>
                        <p className='font-[Inter] font-extrabold text-2xl text-[#000000] w-50'>SPECIAL COMBO FAMILY</p>
                        <p className='font-[Inter] font-medium text-[14px] text-[#868686]'>MAKAN BARENG KELUARGA</p>
                        <button className='w-31.25 h-9 rounded-[18px] bg-white font-[Inter] font-bold text-red-600 flex'>
                            <p className='text-[14px]'>Rp.</p>
                            <p className='text-[40px] -rotate-13'>190.999</p>
                        </button>
                    </div>
                    <img src={bWCola} className='w-80 h-60 -rotate-8 z-10 absolute -top-3 -right-5' alt="" />
                    <div className='w-38.5 h-38.5 rounded-full bg-[#ffc71f] absolute top-10 right-5 z-0'></div>
                    <img src={coca} className='absolute top-25 right-45 z-20' alt="" />
                    <img src={mCheese} className='absolute top-30 right-32 z-10' alt="" />
                    <img src={sause} className='absolute top-35 right-12 z-20' alt="" />
                    <img src={mKril} className='absolute top-15 right-0 z-10' alt="" />
                </div>
            </div>
        </div>
    )
}

export default Combo
