import { AiFillWarning, AiFillCalculator } from 'react-icons/ai';
import { MdPlayArrow } from 'react-icons/md';
import { Link } from 'react-router';

function AssignmentCard({ assignment, handleDelete }) {
  function getDaysLeft(targetDateString) {
    const targetDate = new Date(targetDateString);
    const today = new Date();
    targetDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays < 0 ? "Date Over" : `${diffDays} day(s) left`;
  }

  return (
    <div className="bg-white dark:bg-gray-800 border-t border-r border-b border-gray-200 dark:border-gray-700 shadow-xl box-border overflow-hidden gap-2 relative flex lg:flex-row flex-col items-center">
      {/* Red side bar */}
      <div className="w-1 bg-red-500 h-full absolute left-0 top-0"></div>

      {/* Thumbnail */}
      <div className="lg:w-fit w-full">
        <img
          className="ml-2 lg:h-32 lg:w-40 w-full h-64 object-cover rounded-md"
          src={assignment.thumbnail}
          alt=""
        />
      </div>

      {/* Content */}
      <div className="p-4 w-full flex flex-col justify-between space-y-2">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
          {assignment.title}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Difficulty: <span className="font-medium">{assignment.difficulty}</span>
        </p>

        <div className="flex items-center text-sm space-x-4">
          <div className="flex items-center text-orange-500 font-medium gap-1">
            <AiFillWarning className="text-lg" />
            {getDaysLeft(assignment.dueDate)}
          </div>
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-300">
            <AiFillCalculator />
            {assignment.marks} Marks
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Link
            to={`/update-assignment/${assignment._id}`}
            className="flex items-center gap-1 bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white text-xs px-4 py-1.5 rounded-md transition"
          >
            <MdPlayArrow className="text-lg" />
            Update
          </Link>

          <button
            onClick={() => handleDelete(assignment._id)}
            className="flex items-center gap-1 bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white text-xs px-4 py-1.5 rounded-md transition"
          >
            <MdPlayArrow className="text-lg" />
            Delete
          </button>

          <Link
            to={`/assignment-details/${assignment._id}`}
            className="flex items-center gap-1 bg-gray-900 hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 text-white text-xs px-4 py-1.5 rounded-md transition"
          >
            <MdPlayArrow className="text-lg" />
            View assignment
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AssignmentCard;
