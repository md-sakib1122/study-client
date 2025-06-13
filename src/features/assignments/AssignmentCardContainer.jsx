import React, { useEffect, useState } from 'react';
import AssignmentCard from './AssignmentCard';
import axios from 'axios';
import Swal from 'sweetalert2';
import { FaSearch } from 'react-icons/fa';
import useAuth from '../../hooks/useAuth';
import LoadingSpinner from '../../components/LoadingSpiner';
import useAxious from '../../hooks/useAxious';
function AssignmentCardContainer() {
  const [assignments, setAssignments] = useState([]);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    easy: false,
    medium: false,
    hard: false,
  });

  const axiousInstance  = useAxious();

  const [loading, setLoading] = useState(true);

  const { currentUser } = useAuth();

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const { data } = await axiousInstance.delete(`/assignments/${id}`, {
            data: { userId: currentUser.uid }
          });

          if (data.success) {
            setAssignments(prev => prev.filter(assignment => assignment._id !== id));
            Swal.fire("Deleted!", "Your assignment has been deleted.", "success");
          } else {
            Swal.fire("Error", data.message, "error");
          }
        } catch (error) {
          console.error('Error deleting assignment:', error);
          Swal.fire("Failed", error.response?.data?.message || "Something went wrong", "error");
        }
      }
    });
  };

  const fetchAssignments = async () => {
    try {
      const difficultyFilters = Object.entries(filters)
        .filter(([_, isChecked]) => isChecked)
        .map(([key]) => key);

      const { data } = await axiousInstance.get(`/assignments`, {
        params: {
          search,
          difficulty: difficultyFilters.join(',') // e.g. "easy,medium"
        }
      });

      setAssignments(data.data || []);
    } catch (error) {
      console.error('Failed to fetch assignments:', error);
    }
  };

  useEffect(() => {
    try {
      async function fetch(params) {
        await fetchAssignments();
        setLoading(false)
      }
      fetch();
    }
    catch (err) {
      setLoading(false)
    }


  }, [search, filters]);

  const handleFilterChange = (level) => {
    setFilters(prev => ({ ...prev, [level]: !prev[level] }));
  };

  if (loading) {

    return (<LoadingSpinner></LoadingSpinner>)
  }

  return (

    <div className='max-w-6xl  mx-auto py-8 lg:px-0 px-4'>
      <div className="grid md:grid-cols-2 gap-6 mb-8">

        {/* Search Box */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md w-full">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300 mb-4">Search Assignment</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Search your assignment..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              className="w-full py-2 px-4 pl-10 rounded-md border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white bg-white dark:bg-gray-900 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)]"
            />
            <FaSearch className="absolute top-3 left-3 text-gray-400 dark:text-gray-500" />
          </div>
        </div>

        {/* Filter Box */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md w-full">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-300 mb-4">Filter by Difficulty</h3>
          <div className="flex flex-wrap gap-4">
            {['easy', 'medium', 'hard'].map((level) => (
              <label key={level} className="flex items-center gap-2 capitalize">
                <input
                  type="checkbox"
                  className={`form-checkbox h-5 w-5 ${level === 'easy'
                    ? 'text-green-500'
                    : level === 'medium'
                      ? 'text-yellow-500'
                      : 'text-red-500'
                    } transition duration-150`}
                  checked={filters[level]}
                  onChange={() => handleFilterChange(level)}
                />
                <span className="text-gray-700 dark:text-gray-300">{level}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Assignment Cards */}
      <div className='grid md:grid-cols-2 grid-cols-1 gap-4'>
        {assignments.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 col-span-full">
            No assignments found.
          </p>
        ) : (
          assignments.map((assignment) => (
            <AssignmentCard
              key={assignment._id}
              assignment={assignment}
              handleDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default AssignmentCardContainer;
