import React, { useState } from 'react'
import { IoMailSharp } from "react-icons/io5";
import { MdOutlineLocationCity } from "react-icons/md";
import { FaPhoneSquareAlt } from "react-icons/fa";

import { FaMoon } from "react-icons/fa";
import { IoSunny } from "react-icons/io5";
import ThemeContext from '../../context/ThemeContext';
import { useContext } from 'react';
import logo from '../../assets/logo.png'
import setLocalStorage from '../../utilities/setLocalStorage';
function Header() {
    const { dirk, setDirk } = useContext(ThemeContext)
    function handleSunny() {
        setDirk(false);
        setLocalStorage(false);
    }
    function handleMoon() {
        setDirk(true);
        setLocalStorage(true);
    }

    return (
        <div className=''>
            <div className='  bg-[#202C45] text-white  r'>
                <div className=' w-11/12 mx-auto flex md:flex-row flex-col py-4 md:gap-0 gap-4 justify-between items-center h-full'>
                    <div className=' text-sm'>
                        <div className=" text-white text-md flex items-center gap-3 cursor-pointer">
                            <button className={` text-xl cursor-pointer ${!dirk ? 'text-blue-400' : 'text-white'} `} onClick={handleSunny}>
                                <IoSunny />
                            </button>
                            <button onClick={handleMoon} className={`cursor-pointer  ${dirk ? 'text-blue-400' : 'text-white'}`}>
                                {" "}
                                <FaMoon />
                            </button>
                        </div>
                    </div>
                    <div className=' text-sm'>
                        <p>FAQ | Help Desk | Support</p>
                    </div>
                </div>
            </div>
            <section className=' dark:bg-gray-900 dark:border-b dark:border-slate-700 bg-[#F7F7F7]'>
                <div className=' max-w-11/12 mx-auto flex md:flex-row gap-6 md:gap-0 py-6 lg:py-0 flex-col justify-between items-center  min-h-24'>
                    <div className=' flex items-center'>
                        <img src={logo} alt="logo" className=' w-28' />
                    </div>
                    <div className='  flex md:flex-row flex-col md:text-start text-center items-center gap-1'>
                        <span className='  text-red-500 md:text-4xl text-3xl'>  <IoMailSharp /> </span>
                        <div>
                            <p className=' text-[0.8rem] text-slate-400'>Mail Your Problem</p>
                            <p className=' text-sm dark:text-gray-300 font-semibold'>mdaskib5566@gmail.com</p>
                        </div>
                    </div>
                    <div className='  flex md:flex-row flex-col md:text-start text-center items-center gap-1'>
                        <span className=' text-red-500  md:text-4xl text-3xl'> <FaPhoneSquareAlt /> </span>
                        <div>
                            <p className=' text-[0.8rem] text-slate-400'>Call us for more details</p>
                            <p className=' text-sm dark:text-gray-300  font-semibold'>+8801836595393</p>
                        </div>
                    </div>
                    <div className='  flex md:flex-row flex-col md:text-start text-center items-center gap-1'>
                        <span className=' text-red-500 md:text-4xl text-3xl'>  <MdOutlineLocationCity /> </span>
                        <div>
                            <p className=' text-[0.8rem] text-slate-400'>Company Location</p>
                            <p className=' text-sm font-semibold dark:text-gray-300 '>Magura, Khulna</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Header