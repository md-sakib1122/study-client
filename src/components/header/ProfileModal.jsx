import React from 'react'
import { RxCross2 } from "react-icons/rx";
import { motion } from "framer-motion";
import { Link } from 'react-router';

function ProfileModal({ user, setModalOpen }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.80, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.80, y: -30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute right-0 top-14 w-[250px] min-h-[230px] md:w-[365px] md:h-[320px] p-4 box-border shadow-2xl bg-[#E9EEF6] border border-[#d1d9e6] rounded-2xl md:rounded-3xl cursor-default
                dark:bg-gray-900 dark:border-gray-800"
            onClick={e => e.stopPropagation()}
        >
            <div className="relative pb-5">
                <h1 className="text-center text-sm font-medium text-gray-700 dark:text-gray-200">{user?.email}</h1>
                <span
                    onClick={() => setModalOpen(false)}
                    className="absolute -right-1 -top-1 cursor-pointer p-1 bg-white hover:bg-slate-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors duration-200 rounded-full"
                    title="Close"
                >
                    <RxCross2 size={20} className="text-gray-700 dark:text-gray-200" />
                </span>
            </div>
            <div className="flex justify-center items-center">
                <img
                    className="rounded-full w-20 h-20 shadow-lg object-cover border-2 border-gray-200 dark:border-gray-700"
                    src={user.photoURL}
                    alt="Profile"
                />
            </div>
            <h1 className="text-center mt-3 text-lg font-semibold text-gray-800 dark:text-gray-100">
                Hi, {user.displayName.split(' ')[0]}!
            </h1>
            <div className="flex justify-center">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-5 py-2 mt-3 border border-gray-300 rounded-full text-sm font-medium bg-white text-gray-800 shadow
                        hover:bg-[var(--primary-color)] hover:text-white hover:border-[var(--primary-color)]
                        dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-[var(--primary-color)] dark:hover:text-white dark:hover:border-[var(--primary-color)]
                        transition-all duration-300 cursor-pointer"
                >
                    Hey, Edit Your Account
                </motion.button>
            </div>
            <div className="flex md:text-[0.9rem]  mt-6 gap-[0.1rem]">
                <Link
                    onClick={() => setModalOpen(false)}
                    to={'/create-assignment'}
                    className="flex-1  text-[0.7rem] justify-center items-center text-center px-2 md:py-4 py-2 md:text-[0.8rem] rounded-l-full border border-gray-200 font-medium bg-white text-gray-800
                        hover:bg-[var(--primary-color)] hover:text-white
                        dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-[var(--primary-color)] dark:hover:text-white
                        transition-all duration-300 cursor-pointer"
                >
                    Create Assignments
                </Link>
                <Link
                    onClick={() => setModalOpen(false)}
                    to={'/my-submission'}
                    className="flex-1 text-[0.7rem] justify-center items-center text-center  px-2 md:py-4 py-2 md:text-[0.8rem] rounded-r-full border-t border-b border-r border-gray-200 font-medium bg-white text-gray-800
                        hover:bg-[var(--primary-color)] hover:text-white
                        dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-[var(--primary-color)] dark:hover:text-white
                        transition-all duration-300 cursor-pointer"
                >
                    Attempted Assignments
                </Link>
            </div>
        </motion.div>
    )
}

export default ProfileModal;