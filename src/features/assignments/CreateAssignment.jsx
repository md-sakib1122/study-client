import React from 'react'
import DatePicker from "react-datepicker";
import { useState } from 'react';
import "react-datepicker/dist/react-datepicker.css";
function CreateAssignment() {
  const [startDate, setStartDate] = useState(new Date());
  return (
    <div className=' min-h-calc(screen-300px )'>
      <div className=' h-[400px]   relative overflow-y-visible bg-gray-200'>
        <div className=' z-10  flex lg:flex-row flex-col gap-6 items-center max-w-11/12 mx-auto  '>
          <section className=' lg:text-start text-center lg:w-[40%] mt-[30px]'>
            <h1 className=' text-3xl font-bold'> Create a New Assignment</h1>
            <p className=' mt-6 text-sm text-slate-600'>Every great achievement begins with a clear plan — start strong and inspire progress!</p>
          </section>

          <section className='absolute max-w-2xl w-full  lg:right-12 bottom-0 translate-y-1/2 bg-white text-gray-600 p-4 shadow-xl  '>
            <div className=' flex-1 mt-4 flex justify-between items-start gap-3  '>
              <h1 className=' hidden md:block text-sm text-gray-400'>Title *</h1>
              <input placeholder='Title *' className=' border md:w-[410px] w-full  border-gray-300 outline-none rounded-xs px-2 h-10 py-1' type="text" />

            </div>

            <div className=' flex-1 mt-4 flex justify-between items-start gap-3  '>
              <h1 className=' hidden md:block text-sm text-gray-400'>Assignment Difficulty Level *</h1>
              <select className='border w-full md:w-auto md:min-w-[410px]  border-gray-300 outline-none rounded-xs px-2 h-10 py-1'>
                <option value="" disabled hidden selected>
                  Select difficulty level
                </option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

              <div className=' flex-1 mt-4 flex justify-between  gap-3  '>
              <h1 className=' hidden md:block text-sm text-gray-400'>Due Date *</h1>
              <div className=' w-full  h-10 md:w-auto md:min-w-[410px] border border-gray-300 outline-none rounded-xs'>
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  popperPlacement="bottom-start"

                  className="  w-full md:w-auto md:min-w-[410px]   border-gray-300 outline-none rounded-xs px-2 h-10"
                  portalId="root" // ✅ add this line to avoid local DOM clipping
                />
              </div>
            </div>

            <div className=' flex-1 mt-4 flex justify-between items-start gap-3  '>
              <h1 className=' hidden md:block text-sm text-gray-400'>Thumbnail Image URL*</h1>
              <input placeholder='Thumbnail Image URL' className=' border w-full md:w-auto md:min-w-[410px]   border-gray-300 outline-none rounded-xs px-2 h-10 py-1' type="text" />
            </div>

            <div className=' flex-1 mt-4 flex justify-between items-start gap-3  '>
              <h1 className=' hidden md:block text-sm text-gray-400'>Marks*</h1>
              <input placeholder='Marks' className=' border  w-full md:w-auto md:min-w-[410px]  border-gray-300 outline-none rounded-xs px-2 h-10 py-1' type="text" />
            </div>

            <div className=' flex-1 mt-4 flex justify-between items-start gap-3  '>
              <h1 className=' hidden md:block text-sm text-gray-400'>Give Your clear and concise description *</h1>
              <textarea placeholder='Give Your clear and concise description ' rows={3} name="" id="" className=' border  w-full md:w-auto md:min-w-[410px]  border-gray-300 outline-none rounded-xs px-2  py-1' ></textarea>
            </div>
            <div className='flex justify-end'>
              <span className='w-full md:w-auto md:min-w-[410px]'>
                <button className=' bg-[var(--primary-color)] text-white px-4 py-2 rounded-xs cursor-pointer mt-3'>Create Assignment</button>
              </span>
            </div>
          </section>
        </div>

      </div >
      <div className=' h-97'></div>
    </div >
  )
}

export default CreateAssignment