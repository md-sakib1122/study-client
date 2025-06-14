import React from 'react'
import { motion } from "framer-motion"

function Bannertxt1() {
    return (
        <motion.div className="h-full w-full">
            <div className="absolute inset-0 flex flex-col text-center justify-center items-center m-4 sm:m-8 md:m-16 lg:m-24">
                <section className=' overflow-hidden'>
                    <motion.p
                        className=' text-white font-semibold text-lg lg:text-3xl'
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >Online learning</motion.p>
                </section>
                <section className="overflow-hidden">
                    <motion.h2
                        className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-2 drop-shadow-lg"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        TLearn with<span className="text-[#F2184F]">world's</span> best
                    </motion.h2>
                </section>
                <section className="overflow-hidden">
                    <motion.h2
                        className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 drop-shadow-lg"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <span className="text-[#F2184F]">online</span>,Platform.
                    </motion.h2>
                </section>
                <section className="overflow-hidden">
                    <motion.div
                        className="font-semibold mb-4 md:mb-6 text-white text-sm sm:text-base md:text-lg"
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
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className=' md:text-sm  text-[0.8rem]'
                            >
                                Study is a platform where you can find the best Assignments online. our students provide a wide range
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
                                of Asiignments to help you learn and grow in your field of interest.
                            </motion.p>
                        </section>
                    </motion.div>
                </section>
                <section className="overflow-hidden">
                    <motion.div
                        className="overflow-hidden flex flex-col sm:flex-row gap-2 sm:gap-4"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <button className="bg-[#F2184F] cursor-pointer text-white font-semibold px-4 sm:px-6 py-2 rounded-sm shadow hover:bg-[#F2184F]/80 transition text-sm sm:text-base">
                            Read More
                        </button>

                    </motion.div>
                </section>
            </div>
        </motion.div>
    )
}

export default Bannertxt1
