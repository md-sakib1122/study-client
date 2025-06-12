import React, { useState } from 'react';

const GiveMarkModal = ({ setToggleModal, assignment, submitMark }) => {
  const [mark, setMark] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    if (!mark || !feedback) return alert('Please fill all fields');
    submitMark(
      {
        assignmentId: assignment.assignmentId,
        examineId: assignment.examineId,
        obtainMark: mark,
        feedback,
        status: 'completed',
      },
      assignment._id
    );
    setToggleModal(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-[95%] max-w-lg p-6 relative shadow-lg dark:shadow-2xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Give Mark</h2>

        <p className="mb-2">
          <span className="font-semibold text-gray-900 dark:text-gray-100">Google Docs:</span>{' '}
          <a
            href={assignment?.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 underline"
          >
            Click Here To View Submission
          </a>
        </p>

        <p className="mb-4">
          <span className="font-semibold text-gray-900 dark:text-gray-100">Examinee Notes:</span>{' '}
          <span className="text-gray-700 dark:text-gray-300">{assignment?.note}</span>
        </p>

        <input
          type="number"
          placeholder="Give marks"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 w-full px-3 py-2 rounded-md mb-3 outline-none focus:ring-2 focus:ring-blue-500"
          value={mark}
          onChange={(e) => setMark(e.target.value)}
        />

        <textarea
          rows="3"
          placeholder="Give feedback"
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 w-full px-3 py-2 rounded-md mb-3 outline-none focus:ring-2 focus:ring-blue-500"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        ></textarea>

        <div className="flex justify-end gap-2">
          <button
            onClick={() => setToggleModal(false)}
            className="px-4 py-2 rounded cursor-pointer bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded cursor-pointer bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiveMarkModal;
