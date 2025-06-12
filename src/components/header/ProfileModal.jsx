import React from 'react'
import { RxCross2 } from "react-icons/rx";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from 'react-router';

function ProfileModal({ user, setModalOpen }) {
    return (

        <motion.div
            initial={{ opacity: 0, scale: 0.80, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.80, y: -30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className='absolute cursor-default md:w-[365px] box-border md:h-[320px] top-14 w-[250px] min-h-[230px] p-4 shadow-2xl bg-[#E9EEF6] rounded-2xl md:rounded-3xl right-0 border border-[#d1d9e6]'
            onClick={e => e.stopPropagation()}
        >
            <div className='relative pb-5'>
                <h1 className='text-center text-sm font-medium text-gray-700'>{user?.email}</h1>
                <span
                    onClick={() => setModalOpen(false)}
                    className='absolute -right-1 -top-1 cursor-pointer p-1 hover:bg-slate-300 transition-colors duration-200 rounded-full'
                    title="Close"
                >
                    <RxCross2 size={20} />
                </span>
            </div>
            <div className='flex justify-center items-center'>
                <img

                    className='rounded-full w-20 h-20 shadow-lg  object-cover'
                    src={user.photoURL}
                    alt="Profile"
                />
            </div>
            <h1 className='text-center mt-3 text-lg font-semibold text-gray-800'>
                Hi, {user.displayName.split(' ')[0]}!
            </h1>
            <div className='flex justify-center'>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className='hover:bg-[var(--primary-color)] hover:text-white transition-all duration-300 hover:border-[var(--primary-color)] cursor-pointer px-5 py-2 mt-3 border border-gray-300 rounded-full text-sm font-medium bg-white shadow'
                >
                    Hey, Edit Your Account
                </motion.button>
            </div>
            <div className='flex text-[0.9rem] mt-6 gap-[0.1rem]'>
                <Link onClick={() => setModalOpen(false)} to={'/create-assignment'}

                    className='transition-all cursor-pointer duration-300 flex-1 hover:bg-[var(--primary-color)] hover:text-white bg-white md:py-4 py-2 px-2 text-[0.8rem] rounded-l-full border border-gray-200 font-medium'
                >
                    Create Assignments
                </Link>
                <Link
                    onClick={() => setModalOpen(false)}
                    to={'/my-submission'}
                    className='transition-all duration-300 flex-1 hover:bg-[var(--primary-color)] cursor-pointer hover:text-white bg-white text-[0.8rem] px-2 md:py-4 py-2 rounded-r-full border-t border-b border-r border-gray-200 font-medium'
                >
                    Attempted Assignments
                </Link>
            </div>
        </motion.div>

    )
}

export default ProfileModal;