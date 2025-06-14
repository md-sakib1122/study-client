import { useState } from 'react';
import { useParams } from 'react-router';
import { FiCalendar, FiBarChart2, FiBookmark } from 'react-icons/fi';
import axios from 'axios';
import { useEffect } from 'react';
import TakeAssignmentModal from './TakeAssignmentModal';
import useAxious from '../../hooks/useAxious';
import LoadingSpinner from '../../components/LoadingSpiner';

export default function AssignmentDetails() {
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const [assignment, setAssignment] = useState(null);
    const axiousInstance = useAxious()
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchAssignment = async () => {
            try {
                const response = await axiousInstance.get(`/assignments/${id}`);
                setAssignment(response.data.data);
                setLoading(false);

            } catch (error) {
                console.error('Failed to fetch assignment:', error);
                setLoading(false);
            }
        };
        fetchAssignment();
    }, [])


    if(loading){
        return <LoadingSpinner></LoadingSpinner>
    }


    return (
        <div className="max-w-11/12  mx-auto my-16">
            <div className="lg:flex  bg-white rounded-xs shadow-xl ">
                <img
                    src={assignment?.thumbnail}
                    alt={assignment?.title}
                    className="w-full rounded-xs lg:[height:calc(100vh-100px)] h-[430px] object-cover"
                />
                <div className="p-6 dark:bg-gray-900 space-y-4 ">
                    <h1 className="text-3xl dark:text-gray-300 font-bold text-gray-800">{assignment?.title}</h1>
                    <p className="dark:text-gray-400 text-gray-600 text-base line-clamp-4">{assignment?.description}</p>

                    <div className="flex flex-wrap gap-6 text-gray-500 text-sm">
                        <div className="flex items-center gap-2">
                            <FiBarChart2 className="text-orange-500" />
                            <span className="capitalize">{assignment?.difficulty}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiBookmark className="text-blue-500" />
                            <span>{assignment?.marks} Marks</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FiCalendar className="text-green-500" />
                            <span>{new Date(assignment?.dueDate).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <button
                        onClick={() => setOpen(true)}
                        className="mt-6 bg-[#202C45] cursor-pointer hover:bg-gray-800 text-white px-4 py-2 rounded-md font-medium transition"
                    >
                        Take Assignment
                    </button>
                </div>
            </div>

            {/* Modal */}
            {open && <TakeAssignmentModal setOpen={setOpen} assignment={assignment}></TakeAssignmentModal>}
        </div>
    );
}
