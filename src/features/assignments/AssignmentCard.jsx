import { FaCalendarAlt } from 'react-icons/fa';
import { BsClock } from 'react-icons/bs';
import { AiFillWarning } from 'react-icons/ai';
import { MdPlayArrow } from 'react-icons/md';
import { Link } from 'react-router';
import { AiFillCalculator } from "react-icons/ai";

function AssignmentCard({ assignment ,handleDelete}) {

  function getDaysLeft(targetDateString) {
    const targetDate = new Date(targetDateString);
    const today = new Date();

    // Zero out the time part
    targetDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays < 0 ? "Date Over" : `${diffDays} day(s) left`;
  }



  return (
    <div className="bg-white border-t border-r border-b border-gray-200 shadow-xl box-border overflow-hidden gap-2  relative flex lg:flex-row  flex-col items-center">
      {/* Red side bar */}
      <div className="w-1 bg-red-500 h-full absolute left-0 top-0"></div>
      <div className='lg:w-fit  w-full'>
        <img   className='ml-2 lg:h-32 lg:w-40  w-full  h-64  object-cover' src={assignment.thumbnail} alt="" />
      </div>
      {/* Card Content */}
      <div className="p-2 w-full flex flex-col justify-between space-y-1.5">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {assignment.title}
        </h2>
        <p className="text-sm text-gray-500 ">Difficulty: <span>{assignment.difficulty}</span></p>

        <div className="flex items-center text-gray-400 text-sm  space-x-4">
          <div className="flex items-center text-orange-500 font-medium text-sm gap-1">
            <AiFillWarning className="text-lg" />
           {getDaysLeft(assignment.dueDate)}
          </div>
          <span className="flex items-center gap-1">
            <AiFillCalculator className="text-gray-400" />
            {assignment.marks} Marks
          </span>
        </div>

        <div className="flex items-center  gap-2 ">


          <Link to={`/update-assignment/${assignment._id}`} className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white  text-[0.7rem] px-4 py-1.5 rounded-md transition">
            <MdPlayArrow className="text-lg" />
            Update
          </Link>

          <button className="flex items-center gap-1 bg-[var(--primary-color)] hover:bg-red-600  text-white text-[0.7rem] px-4 py-1.5 rounded-md transition"
          
          onClick={() => handleDelete(assignment._id)}>
            <MdPlayArrow className="text-lg" />
            Delete
          </button>
          <Link to={`/assignment-details/${assignment._id}`} className="flex items-center gap-1 bg-[#202C45] hover:bg-gray-800 origin-top text-white lg:text-[0.7rem] text-[0.6rem] px-4 py-1.5 rounded-md transition">
            <MdPlayArrow className="text-lg  line-clamp-1" />
            View assignment
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AssignmentCard;
