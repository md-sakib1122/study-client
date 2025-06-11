import React, { useState } from 'react';

const GiveMarkModal = ({ setToggleModal, assignment, submitMark }) => {
  const [mark, setMark] = useState('');
  const [feedback, setFeedback] = useState('');
  console.log("give marks", assignment)
  const handleSubmit = () => {
    if (!mark || !feedback) return alert('Please fill all fields');
    submitMark({
      assignmentId:assignment.assignmentId,
      examineId:assignment.examineId,
      obtainMark:mark,
      feedback,
      status: 'completed',
    },assignment._id);
    setToggleModal(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[95%] max-w-lg p-6 relative shadow-lg">
        <h2 className="text-xl font-bold mb-4">Give Mark</h2>

        <p className="mb-2">
          <span className="font-semibold">Google Docs:</span>{' '}
          <a
            href={assignment?.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            View Submission
          </a>
        </p>

        <p className="mb-4">
          <span className="font-semibold">Examinee Notes:</span>{' '}
          <span className="text-gray-700">{assignment?.note}</span>
        </p>

        <input
          type="number"
          placeholder="Give marks"
          className="border w-full px-3 py-2 rounded-md mb-3 outline-none"
          value={mark}
          onChange={(e) => setMark(e.target.value)}
        />

        <textarea
          rows="3"
          placeholder="Give feedback"
          className="border w-full px-3 py-2 rounded-md mb-3 outline-none"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        ></textarea>

        <div className="flex justify-end gap-2">
          <button
            onClick={()=>setToggleModal(false)}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 text-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiveMarkModal;
