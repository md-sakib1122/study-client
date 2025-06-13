import { FaCalendarAlt } from 'react-icons/fa';
import { BsClock } from 'react-icons/bs';
import { AiFillWarning, AiFillCalculator } from 'react-icons/ai';
import { MdPlayArrow } from 'react-icons/md';
import { useEffect, useState } from 'react';
import axios from 'axios';
import useAuth from '../../hooks/useAuth';
import useAxious from '../../hooks/useAxious';

function PendingAssignmentCard({ submission, handleGiveMarks }) {
  const [assignment, setAssignment] = useState({});
  const { currentUser } = useAuth();
  const axiousInstance = useAxious()
  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const response = await axiousInstance.get(`/assignments/${submission.assignmentId}`);
        setAssignment(response.data.data);
      } catch (error) {
        console.error('Failed to fetch assignment:', error);
      }
    };
    fetchAssignment();
  }, [submission.assignmentId]);

  return (
    <div className="bg-white dark:bg-gray-800 border-r border-b border-gray-200 dark:border-gray-700 p-2 shadow-md transition-colors duration-200">
      <div className="overflow-hidden relative flex items-center">
        {/* Red side bar */}
        <div className="w-1 bg-red-500 h-full absolute left-0 top-0" />

        {/* Card Content */}
        <div className="p-4 pl-6 w-full">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {assignment?.title}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{submission.examineName}</p>

          <div className="flex items-center text-gray-400 dark:text-gray-300 text-sm mt-2 space-x-4">
            <span className="flex items-center gap-1">
              <FaCalendarAlt />
              {new Date(submission.date).toLocaleString().split(',')[0]}
            </span>
            <span className="flex items-center gap-1">
              <AiFillCalculator />
              {assignment?.marks} Marks
            </span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex text-orange-500 items-center font-medium text-sm gap-1">
              <AiFillWarning className="text-lg" />
            </div>

            {currentUser.uid !== submission.examineId ? (
              <button
                onClick={() => handleGiveMarks(submission)}
                className="flex items-center gap-1 cursor-pointer bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-1.5 rounded transition"
              >
                <MdPlayArrow className="text-lg" />
                Give Marks
              </button>
            ) : (
              <button
                disabled
                className="flex items-center gap-1 bg-gray-400 dark:bg-gray-600 text-white text-sm px-4 py-1.5 rounded transition cursor-not-allowed"
              >
                <MdPlayArrow className="text-lg" />
                Give Marks
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PendingAssignmentCard;
