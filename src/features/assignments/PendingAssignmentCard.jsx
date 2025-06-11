import { FaCalendarAlt } from 'react-icons/fa';
import { BsClock } from 'react-icons/bs';
import { AiFillWarning } from 'react-icons/ai';
import { AiFillCalculator } from "react-icons/ai";

import { MdPlayArrow } from 'react-icons/md';
import { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios';
import useAuth from '../../hooks/useAuth';
function PendngAssignmentCard({ submission, handleGiveMarks }) {
  const [assignment, setAssignment] = useState({});
  const { currentUser } = useAuth();
  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/assignments/${submission.assignmentId}`);
        setAssignment(response.data.data);

      } catch (error) {
        console.error('Failed to fetch assignment:', error);
      }
    };
    fetchAssignment();
  }, [])


  return (
    <div className=' bg-white border-r border-gray-400  border-b  p-2  shadow-md' >
      <div className="  overflow-hidden  relative flex items-center">
        {/* Red side bar */}
        <div className="w-1 bg-red-500 h-full absolute left-0 top-0" />

        {/* Card Content */}
        <div className="p-4 pl-6 w-full">
          <h2 className="text-lg font-semibold text-gray-800">
            {assignment?.title}
          </h2>
          <p className="text-sm text-gray-500 mt-1">{submission.examineName}</p>

          <div className="flex items-center text-gray-400 text-sm mt-2 space-x-4">
            <span className="flex items-center gap-1">
              <FaCalendarAlt className="text-gray-400" />
              {
                new Date(submission.date).toLocaleString().split(',')[0]
              }
            </span>
            <span className="flex items-center gap-1">
              <AiFillCalculator className="text-gray-400" />
              {assignment?.marks} Marks
            </span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex text-orange-500 items-center font-medium text-sm gap-1">
              <AiFillWarning className="text-lg" />

            </div>

            {
              currentUser.uid !== submission.examineId ? (
                <button onClick={() => handleGiveMarks(submission)} className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-1.5 rounded-xs cursor-pointer transition">
                  <MdPlayArrow className="text-lg" />
                  Give Marks
                </button>
              ):(
                 <button onClick={() => handleGiveMarks(submission)} disabled className="flex items-center gap-1 bg-gray-500  text-white text-sm px-4 py-1.5 rounded-xs transition">
                  <MdPlayArrow className="text-lg" />
                  Give Marks
                </button>
              )
             }


          </div>
        </div>
      </div>
    </div>
  );
}

export default PendngAssignmentCard;
