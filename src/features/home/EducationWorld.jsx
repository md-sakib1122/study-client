import React from 'react'
import img1 from '../../assets/online1.webp'
import img2 from '../../assets/online2.jpg'
function EducationWorld() {
    return (
        <div>
            <div className='max-w-11/12 mx-auto py-14'>
                <h1 className='md:text-4xl text-2xl text-center font-bold dark:text-white'>
                    Welcome Our <span className='text-[var(--primary-color)] dark:text-blue-400'>Education World</span>
                </h1>
                <p className='max-w-[600px] text-center text-slate-400 mx-auto md:text-lg text-sm mt-3 mb-8 dark:text-slate-300'>
                    Success is not the key to happiness. Happiness is the key to success. If you love what you are doing, you will be successful
                </p>
                <section className='grid lg:grid-cols-2 grid-cols-1 gap-6'>
                    <div className='overflow-hidden '>
                        <iframe className='hover:scale-105 transition-all duration-300' width="100%" height="350" src="https://www.youtube.com/embed/VLBYbnYWyzc?si=XsioncjoGV0GELrc" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                    </div>
                    <div className='flex gap-6 h-[350px]'>
                        <div className='flex-1 h-full flex flex-col justify-between'>
                            <img className='w-full object-cover h-1/2' src={img1} alt="dd" />
                            <div>
                                <h1 className='text-lg font-bold mb-1 dark:text-white'>Student Life</h1>
                                <p className='line-clamp-3 mb-3 text-slate-400 dark:text-slate-300'>
                                    Student life is meant to help us learn discipline and study. Despite that, life is quite enjoyable. The struggle is low in student life
                                </p>
                                <button className="relative overflow-hidden bg-[#202C45] group transition-all duration-700 rounded-sm cursor-pointer text-white px-5 py-[7px] dark:bg-[var(--primary-color)]">
                                    <span className="absolute top-0 left-0 w-full h-0 bg-blue-400/20 group-hover:h-full transition-all duration-700 ease-in-out z-0"></span>
                                    <span className="relative z-10">Read More</span>
                                </button>
                            </div>
                        </div>
                        <div className='flex-1 h-full flex flex-col justify-between'>
                            <img className='w-full object-cover h-1/2' src={img2} alt="dd" />
                            <div>
                                <h1 className='text-lg font-bold mb-1 dark:text-white'>About Education</h1>
                                <p className='line-clamp-3 mb-3 text-slate-400 dark:text-slate-300'>
                                    Education is the process of learning and acquiring knowledge and skills, which can occur in formal settings like schools or informally through life experiences
                                </p>
                                <button className="relative overflow-hidden bg-[#202C45] group transition-all duration-700 rounded-sm cursor-pointer text-white px-5 py-[7px] dark:bg-[#51A2FF]">
                                    <span className="absolute top-0 left-0 w-full h-0 bg-blue-400/20 group-hover:h-full transition-all duration-700 ease-in-out z-0"></span>
                                    <span className="relative z-10">Read More</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default EducationWorld