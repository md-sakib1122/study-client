import React, { useEffect, useState } from 'react'
import PendngAssignmentCard from './PendingAssignmentCard'
import axios from 'axios';
import GiveMarkModal from './GiveMarkModal';

function PendingAssignmentContainer() {
    const [submissions, setSubmissions] = useState([]);
    const [toggleModal, setToggleModal] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState({});
    const [marked,setMarked] = useState(false);
    async function submitMark(payload, id) {
        const res = await axios.patch(`http://localhost:3000/submissions/${id}`, {
            status: 'completed'
        })


        try {
            await axios.post(`http://localhost:3000/marks`, payload);
            setMarked(!marked)
            // Show success toast
            // toast.success('Mark submitted successfully!');
        } catch (error) {
            // Show error toast
            // toast.error('Failed to submit mark.');
            console.error(error);
        }

    }

    function handleGiveMarks(submission) {
        setSelectedAssignment(submission);
        setToggleModal(true);
    }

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
    }, [marked]);

    return (
        <div className=' bg-gray-100 dark:bg-gray-800'>
            <div className=' mx-auto max-w-11/12 py-10 '>
                <div className='border-t border-l dark:border-gray-700 border-gray-400 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 '>
                    {submissions.map((submission, idx) => (
                        <PendngAssignmentCard submission={submission} handleGiveMarks={handleGiveMarks} />
                    ))}
                </div>
                {toggleModal && <GiveMarkModal submitMark={submitMark} assignment={selectedAssignment} setToggleModal={setToggleModal} />}
            </div>
        </div>

    )
}

export default PendingAssignmentContainer