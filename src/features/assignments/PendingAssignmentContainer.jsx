import React, { useEffect, useState } from 'react'
import PendngAssignmentCard from './PendingAssignmentCard'
import axios from 'axios';

function PendingAssignmentContainer() {
    const [submissions, setSubmissions] = useState([]);

    console.log('hello submission', submissions)

    useEffect(() => {
        const fetchAssignment = async () => {
            try {
                const response = await axios.get('http://localhost:3000/submissions'); 
                setSubmissions(response.data.data);
            } catch (error) {
                console.error('Failed to fetch assignment:', error);
            }
        };

        fetchAssignment();
    }, []);

    return (
        <div className=' bg-gray-100'>
            <div className=' mx-auto max-w-11/12 py-10 '>
                <div className=' grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-3 '>
                    {submissions.map((submission, idx) => (
                        <PendngAssignmentCard submission={submission} />
                    ))}
                </div>
            </div>
        </div>

    )
}

export default PendingAssignmentContainer