import React from "react";
import MySubmissionCard from "./MySubmissionCard";
import axios from "axios";
import useAuth from "../../hooks/useAuth";
import { useEffect } from "react";
import { useState } from "react";
const assignments = [
    {
        id: 1,
        title: "React Basics",
        status: "Submitted",
        totalMarks: 100,
        obtainedMarks: 85,
        feedback: "Great work! Just missed a few edge cases."
    },
    {
        id: 2,
        title: "JavaScript Arrays",
        status: "Pending",
        totalMarks: 100,
        obtainedMarks: null,
        feedback: null
    },
    {
        id: 3,
        title: "Node.js Introduction",
        status: "Rejected",
        totalMarks: 100,
        obtainedMarks: 40,
        feedback: "Code not running properly. Please review."
    }
];




const MyAssignmentsPage = () => {

    const { currentUser } = useAuth();
    const [mySubmissions, setMySubmissions] = useState();


    useEffect(() => {
        axios.get(`http://localhost:3000/my-submissions/${currentUser.uid}`)
            .then(response => {
                setMySubmissions(response.data.data);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }, [])

    return (
        <div className="min-h-screen dark:bg-gray-800 bg-gray-100 p-4 md:p-10">
            <div className="max-w-6xl dark:bg-gray-900 mx-auto bg-white shadow-lg rounded-2xl p-6">
                <h1 className="text-2xl dark:text-gray-200 md:text-3xl font-bold mb-6 text-gray-800 text-center">
                    My Submitted Assignments
                </h1>
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto border-collapse text-left">
                        <thead>
                            <tr className="bg-gray-100 dark:bg-gray-800 dark:text-gray-300 text-gray-700 text-sm md:text-base">
                                <th className="p-4">Title</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Total Marks</th>
                                <th className="p-4">Obtained Marks</th>
                                <th className="p-4">Feedback</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mySubmissions?.map((submission) => (
                                <MySubmissionCard
                                    submission={submission}
                                ></MySubmissionCard>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MyAssignmentsPage;
