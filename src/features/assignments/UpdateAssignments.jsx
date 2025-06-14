import React, { useEffect, useState } from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import useAuth from '../../hooks/useAuth';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'react-toastify'
import useAxious from '../../hooks/useAxious';
function UpdateAssignment() {
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [dueDate, setDueDate] = useState(new Date());
  const [thumbnail, setThumbnailUrl] = useState('');
  const [marks, setMarks] = useState('');
  const [description, setDescription] = useState('');
  const { currentUser } = useAuth();
  const { id } = useParams();
  const axiousInstance = useAxious()
  const navigate = useNavigate()

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async () => {

    if (!description.trim()) {
     toast.error("Description is required.");
      return;
    }
    if (description.trim().length < 30) {
       toast.error("Description must be at least 30 characters long.");
      return;
    }
    // Title validation
    if (!title.trim()) {
        toast.error("Title is required.");
      return;
    }
    // Difficulty validation
    if (!difficulty) {
        toast.error("Please select a difficulty level.");
      return;
    }
    // Due date validation
    if (!dueDate || isNaN(new Date(dueDate).getTime())) {
        toast.error("Please select a valid due date.");
      return;
    }
    const now = new Date();
    // Remove time part for comparison (set hours to 0)
    now.setHours(0, 0, 0, 0);
    const selectedDate = new Date(dueDate);
    selectedDate.setHours(0, 0, 0, 0);
    if (selectedDate <= now) {
       toast.error("Due date must be greater than today.");
      return;
    }
    // Thumbnail URL validation
    if (!thumbnail.trim() || !isValidUrl(thumbnail)) {
        toast.error("Please provide a valid thumbnail image URL.");
      return;
    }
    // Marks validation
    const marksNum = parseInt(marks);
    if (!marks || isNaN(marksNum) || marksNum <= 0) {
        toast.error("Please enter a valid positive number for marks.");
      return;
    }
    // Description validation



    try {
      const res = await axiousInstance.patch(`/assignments/${id}`, {
        title,
        difficulty,
        dueDate,
        thumbnail,
        marks: parseInt(marks),
        description,
        updatedBy: currentUser.uid,
      });
      toast.success("Assignment updated successfully!");
      navigate('/assignments')
      // Optionally, you can redirect or update UI here
    } catch (err) {
      toast.error("Failed to update assignment.");
    }
  };

  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const response = await axiousInstance.get(`/assignments/${id}`);
        const assignment = response.data.data;
        setTitle(assignment.title);
        setDifficulty(assignment.difficulty);
        setDueDate(new Date(assignment.dueDate));
        setThumbnailUrl(assignment.thumbnail);
        setMarks(assignment.marks);
        setDescription(assignment.description);
      } catch (error) {
        console.error('Failed to fetch assignment:', error);
      }
    };
    fetchAssignment();
  }, [])

  return (
    <div className='min-h-calc(screen-300px)'>
      <div className='h-[400px] dark:bg-gray-700  relative overflow-y-visible bg-gray-200'>
        <div className='z-10 flex lg:flex-row flex-col gap-6 items-center max-w-11/12 mx-auto'>
          <section className='lg:text-start text-center lg:w-[40%] mt-[30px]'>
            <h1 className='text-3xl font-bold'>Update the Assignment</h1>
            <p className='mt-6 text-sm dark:text-slate-400 text-slate-600'>
              Every great achievement begins with a clear plan — start strong and inspire progress!
            </p>
          </section>

          <section className='absolute dark:bg-gray-900 max-w-2xl w-full lg:right-12 bottom-0 translate-y-1/2 bg-white text-gray-600 p-4 shadow-xl'>
            {/* Title */}
            <div className='flex-1 mt-4 flex justify-between items-start gap-3'>
              <h1 className='hidden md:block text-sm text-gray-400'>Title *</h1>
              <input
                placeholder='Title *'
                className='border md:w-[410px] w-full border-gray-300 outline-none rounded-xs px-2 h-10 py-1'
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Difficulty */}
            <div className='flex-1 mt-4 flex justify-between items-start gap-3'>
              <h1 className='hidden md:block text-sm text-gray-400'>Assignment Difficulty Level *</h1>
              <select
                className='border w-full md:w-auto md:min-w-[410px] border-gray-300 outline-none rounded-xs px-2 h-10 py-1'
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="" disabled hidden>Select difficulty level</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            {/* Due Date */}
            <div className='flex-1 mt-4 flex justify-between gap-3'>
              <h1 className='hidden md:block text-sm text-gray-400'>Due Date *</h1>
              <div className='w-full h-10 md:w-auto md:min-w-[410px] border border-gray-300 outline-none rounded-xs'>
                <DatePicker
                  selected={dueDate}
                  onChange={(date) => setDueDate(date)}
                  popperPlacement="bottom-start"
                  className="w-full md:w-auto md:min-w-[410px] border-gray-300 outline-none rounded-xs px-2 h-10"
                  portalId="root"
                />
              </div>
            </div>

            {/* Thumbnail URL */}
            <div className='flex-1 mt-4 flex justify-between items-start gap-3'>
              <h1 className='hidden md:block text-sm text-gray-400'>Thumbnail Image URL*</h1>
              <input
                placeholder='Thumbnail Image URL'
                className='border w-full md:w-auto md:min-w-[410px] border-gray-300 outline-none rounded-xs px-2 h-10 py-1'
                type="text"
                value={thumbnail}
                onChange={(e) => setThumbnailUrl(e.target.value)}
              />
            </div>

            {/* Marks */}
            <div className='flex-1 mt-4 flex justify-between items-start gap-3'>
              <h1 className='hidden md:block text-sm text-gray-400'>Marks*</h1>
              <input
                placeholder='Marks'
                className='border w-full md:w-auto md:min-w-[410px] border-gray-300 outline-none rounded-xs px-2 h-10 py-1'
                type="number"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
              />
            </div>

            {/* Description */}
            <div className='flex-1 mt-4 flex justify-between items-start gap-3'>
              <h1 className='hidden md:block text-sm text-gray-400'>Description *</h1>
              <textarea
                placeholder='Give your clear and concise description'
                rows={3}
                className='border w-full md:w-auto md:min-w-[410px] border-gray-300 outline-none rounded-xs px-2 py-1'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <div className='flex justify-end'>
              <span className='w-full md:w-auto md:min-w-[410px]'>
                <button
                  onClick={handleSubmit}
                  className='bg-[var(--primary-color)] text-white px-4 py-2 rounded-xs cursor-pointer mt-3'
                >
                  Update Assignment
                </button>
              </span>
            </div>
          </section>
        </div>
      </div>
      <div className='h-97'></div>
    </div>
  );
}

export default UpdateAssignment;
