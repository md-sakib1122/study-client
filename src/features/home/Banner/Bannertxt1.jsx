import React from 'react'
import { motion } from "framer-motion"

function Bannertxt1() {
    return (
        <motion.div className="h-full w-full relative">
            <div className="absolute inset-0 flex flex-col  justify-center items-start px-4 py-10 sm:px-8 md:px-16 lg:px-24 xl:px-32">
                <section className="overflow-hidden">
                    <motion.h2
                        className="text-white text-2xl  md:text-6xl font-bold mb-2 drop-shadow-lg"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        Learn with <span className="text-[#F2184F]">world's</span> best
                    </motion.h2>
                </section>
                <section className="overflow-hidden">
                    <motion.h2
                        className="text-white text-xl sm:text-3xl md:text-6xl font-bold mb-6 drop-shadow-lg"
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
                        className="font-semibold mb-6 text-white space-y-2 max-w-xl text-base sm:text-lg md:text-xl"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <motion.p
                            initial={{ y: -80 }}
                            animate={{ y: 0 }}
                            exit={{ y: -80 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className=' text-sm'
                        >
                            Study is a platform where you can find the best Assignments online. our students 
                        </motion.p>
                        <motion.p
                            initial={{ y: -80 }}
                            animate={{ y: 0 }}
                            exit={{ y: -80 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className='text-sm'
                        >
                           provide a wide range of Asiignments to help you learn and grow in your field of interest.
                        </motion.p>
                    </motion.div>
                </section>
                <section className="overflow-hidden">
                    <motion.div
                        className="flex flex-col sm:flex-row gap-3"
                        initial={{ y: -80 }}
                        animate={{ y: 0 }}
                        exit={{ y: -80 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <button className="bg-[#F2184F] hidden lg:block cursor-pointer text-white font-semibold px-6 py-2 rounded-sm shadow hover:bg-[#F2184F]/80 transition w-full sm:w-auto">
                            Read More
                        </button>
                        <button className="bg-gray-800 cursor-pointer text-white font-semibold px-6 py-2 rounded-sm shadow hover:bg-gray-950 transition w-full sm:w-auto">
                            Read More
                        </button>
                    </motion.div>
                </section>
            </div>
        </motion.div>
    )
}

export default Bannertxt1
