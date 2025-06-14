import React from 'react'
import { motion } from "framer-motion"

function Bannertxt1() {
    return (
        <motion.div className="h-full flex justify-end w-full relative">
            <div className=" inset-0  flex flex-col items-start justify-center px-4 lg:w-[60%] sm:px-8 sm:py-10 md:px-16 md:py-20  lg:py-28 ">
                <section className="overflow-hidden">
                    <motion.h2
                        className="text-white text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 drop-shadow-lg"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        Learn with<span className="text-[#F2184F]">world's</span> best
                    </motion.h2>
                </section>
                <section className="overflow-hidden">
                    <motion.h2
                        className="text-white text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 drop-shadow-lg"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <span className="text-[#F2184F]">online</span>, Platform.
                    </motion.h2>
                </section>
                <section className="overflow-hidden">
                    <motion.div
                        className="font-semibold mb-4 md:mb-6 text-white text-xs sm:text-base md:text-lg lg:text-xl"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <section className="overflow-hidden">
                            <motion.p
                                initial={{ y: -80 }}
                                animate={{ y: 0 }}
                                exit={{ y: -80 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className=' md:text-sm  text-[0.8rem]'
                            >
                                Study is a platform where you can find the best Assignments online. our students
                            </motion.p>
                        </section>
                        <section className="overflow-hidden">
                            <motion.p
                                initial={{ y: -80 }}
                                animate={{ y: 0 }}
                                exit={{ y: -80 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className=' md:text-sm  text-[0.8rem]'
                            >
                                provide a wide range of Asiignments to help you learn and grow in your field of interest.
                            </motion.p>
                        </section>
                    </motion.div>
                </section>
                <section className="overflow-hidden flex flex-col sm:flex-row gap-2 sm:gap-4 flex-wrap">
                    <motion.div
                        className="overflow-hidden flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <button className="bg-[#F2184F] cursor-pointer text-white font-semibold px-4 py-2 sm:px-6 rounded-sm shadow hover:bg-[#F2184F]/80 transition w-full sm:w-auto">
                            Read More
                        </button>
                        <button className="bg-gray-800 cursor-pointer text-white font-semibold px-4 py-2 sm:px-6 rounded-sm shadow hover:bg-gray-950 transition w-full sm:w-auto">
                            Read More
                        </button>
                    </motion.div>
                </section>
            </div>
        </motion.div>
    )
}

export default Bannertxt1
