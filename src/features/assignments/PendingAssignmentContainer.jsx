import React, { useEffect, useState } from 'react'
import PendngAssignmentCard from './PendingAssignmentCard'
import axios from 'axios';
import GiveMarkModal from './GiveMarkModal';
import LoadingSpinner from '../../components/LoadingSpiner';
import useAuth from '../../hooks/useAuth';
import {toast} from 'react-toastify'
function PendingAssignmentContainer() {
    const [submissions, setSubmissions] = useState([]);
    const [toggleModal, setToggleModal] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState({});
    const [marked, setMarked] = useState(false);
    const [loading, setLoading] = useState(true);
    const {currentUser} = useAuth()
    async function submitMark(payload, id) {
        const res = await axios.patch(`http://localhost:3000/submissions/${id}`, {
            status: 'completed'
        })


        try {
            await axios.post(`http://localhost:3000/marks`, payload);
            setMarked(!marked)
            // Show success toast
             toast.success('Mark submitted successfully!');
        } catch (error) {
            // Show error toast
            toast.error('Failed to submit mark.');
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
                const response = await axios.get('http://localhost:3000/submissions', {
                    headers: {
                        Authorization: `Bearer ${currentUser.accessToken}`
                    }
                });
                setSubmissions(response.data.data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch assignment:', error);
                setLoading(false);
            }
        };

        fetchAssignment();
    }, [marked]);



    if (loading) {
        return (<LoadingSpinner></LoadingSpinner>)
    }

    return (
        <div className=' bg-gray-100 dark:bg-gray-800'>
            <div className=' mx-auto max-w-11/12 py-10 '>
                <div className='dark:border-l dark:border-t dark:border-gray-700 border-gray-200  grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 '>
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