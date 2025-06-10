import { useState } from 'react';
import { useParams } from 'react-router';
import { FiCalendar, FiBarChart2, FiBookmark } from 'react-icons/fi';
import axios from 'axios';
import { useEffect } from 'react';
import TakeAssignmentModal from './TakeAssignmentModal';

export default function AssignmentDetails() {
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const [assignment, setAssignment] = useState(null);


    useEffect(() => {
        const fetchAssignment = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/assignments/${id}`);
                setAssignment(response.data.data);

            } catch (error) {
                console.error('Failed to fetch assignment:', error);
            }
        };
        fetchAssignment();
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const link = form.link.value;
        const note = form.note.value;
        const submission = {
            assignmentId: assignment._id,
            email: "user@example.com", // Replace with auth email
            link,
            note,
            status: "pending",
        };
        console.log("Submitted:", submission);
        setOpen(false);
        form.reset();
    };

    return (
        <div className="max-w-11/12 mx-auto my-16">
            <div className="lg:flex  bg-white rounded-xs shadow-xl ">
                <img
                    src={assignment?.thumbnail}
                    alt={assignment?.title}
                    className="w-full rounded-xs lg:[height:calc(100vh-100px)] h-[430px] object-cover"
                />
                <div className="p-6 space-y-4 ">
                    <h1 className="text-3xl font-bold text-gray-800">{assignment?.title}</h1>
                    <p className="text-gray-600 text-base line-clamp-4">{assignment?.description}</p>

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
                        className="mt-6 bg-[#202C45] hover:bg-gray-800 text-white px-4 py-2 rounded-md font-medium transition"
                    >
                        Take Assignment
                    </button>
                </div>
            </div>

            {/* Modal */}
            {open && <TakeAssignmentModal setOpen={setOpen}></TakeAssignmentModal>}
        </div>
    );
}
