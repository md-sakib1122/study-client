import React from 'react'
import useAuth from '../../hooks/useAuth';
import useAxious from '../../hooks/useAxious';
import {toast} from 'react-toastify'
function TakeAssignmentModal({ setOpen, assignment }) {
    const { currentUser,
    } = useAuth();

    const axiousInstance = useAxious();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const link = form.link.value;
        const note = form.note.value;
        const submission = {
            assignmentId: assignment._id,
            examineId: currentUser.uid,
            link,
            note,
            status: "pending",
            examineName: currentUser.displayName,
            date: new Date()
        };

        //post to the server

        try {
            await axiousInstance.post('/submissions', submission);
            setOpen(false);
            toast.success('Assignment submitted successfully!')
            form.reset();
        } catch (error) {
            console.error('Submission failed:', error);
            toast.error(error.message);
        }
    };



    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
            <div className="bg-white dark:bg-gray-600/60 dark:backdrop-blur-2xl w-full mx-4 max-w-md rounded-xl p-6 shadow-lg relative">
                <h2 className="text-xl dark:text-black font-semibold text-gray-800 mb-1">Submit Assignment</h2>
                <p className="text-sm text-gray-500 dark:text-gray-300 mb-4">Provide your Google Docs link and a note.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="url"
                        name="link"
                        placeholder="Google Docs Link"
                        required
                        className="w-full px-4 py-2 dark:text-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <textarea
                        name="note"
                        placeholder="Write a quick note..."
                        rows="4"
                        required
                        className="w-full px-4 py-2 border dark:text-white border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="px-4 py-2 dark:bg-gray-900 dark:hover:text-gray-400 cursor-pointer dark:text-gray-200 dark:hover:bg-gray-800 text-gray-600 hover:text-gray-800"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-[var(--primary-color)] cursor-pointer text-white px-4 py-2 rounded-xs hover:bg-green-700 transition"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default TakeAssignmentModal