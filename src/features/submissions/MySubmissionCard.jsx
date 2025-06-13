import { useEffect } from "react";
import { FaCheckCircle, FaHourglassHalf, FaTimesCircle } from "react-icons/fa";
import axios from "axios";
import { useState } from "react";
import useAxious from "../../hooks/useAxious";
const statusStyles = {
    completed: "text-green-600",
    pending: "text-yellow-600",
    Rejected: "text-red-600"
};

const statusIcons = {
    completed: <FaCheckCircle className="inline mr-1" />,
    pending: <FaHourglassHalf className="inline mr-1" />,
    Rejected: <FaTimesCircle className="inline mr-1" />
};

function MySubmissionCard({ submission }) {

    const [assignment, setAssignment] = useState(submission);
    const axiousInstance = useAxious()
    useEffect(() => {
        if (submission.status === 'completed') {
            async function fetchMarks() {
                try {
                    const response = await axiousInstance.get(`/my-marks`, {
                        params: {
                            examineId: submission.examineId,
                            assignmentId: submission.assignmentId
                        }
                    });
                    console.log('ami --', response.data.data);
                    setAssignment(prev => ({ ...prev, ...response.data.data }));
                    // handle response.data as needed, e.g. set state
                } catch (error) {
                    // handle error as needed
                }
            }

            fetchMarks()
        }

        const fetchAssignment = async () => {
            try {
                const response = await axiousInstance.get(`/assignments/${submission.assignmentId}`);
                // 
                console.log('ddddddd', response.data.data)
                setAssignment(prev => ({ ...prev, ...response.data.data }));
            } catch (error) {
                console.error('Failed to fetch assignment:', error);
            }
        };
        fetchAssignment();

    }, [])


    return (
        <tr
            key={assignment?._id}
            className="border-b dark:hover:bg-gray-800 hover:bg-gray-50 transition-colors text-sm md:text-base"
        >
            <td className="p-4 font-medium dark:text-gray-400 text-gray-800">
                {assignment?.title}
            </td>
            <td className={`p-4 font-semibold ${statusStyles[assignment?.status]}`}>
                {statusIcons[assignment?.status]} {assignment?.status}
            </td>
            <td className="p-4 dark:text-gray-400 text-gray-700">{assignment?.marks}</td>
            <td className="p-4 dark:text-gray-400 text-gray-700">
                {assignment?.obtainMark !== null ? assignment?.obtainMark : "--"}
            </td>
            <td className="p-4 dark:text-gray-400 text-gray-600 max-w-sm">
                {assignment?.feedback || <span className="italic dark:text-gray-400 text-gray-400">No feedback</span>}
            </td>
        </tr>

    )
}

export default MySubmissionCard