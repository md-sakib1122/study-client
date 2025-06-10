import React, { useEffect } from 'react'
import AssignmentCard from './AssignmentCard'
import axios from 'axios';
function AssignmentCardContainer() {


const [assignments, setAssignments] = React.useState([]);
console.log(assignments);
useEffect(() => {
  async function fetchAssignments() {
    try {
      const response = await axios.get('http://localhost:3000/assignments');
      setAssignments(response.data.data);
    } catch (error) {
      console.error('Failed to fetch assignments:', error);
    }
  }
  fetchAssignments();
}, []);
  return (
    <div className='max-w-11/12 mx-auto py-8' >
       <h1 className=' text-4xl font-bold mb-7'>All created  Assignments</h1>
       <div className=' grid md:grid-cols-2  grid-cols-1  gap-4'>
        {assignments.map((assignment) => (
          <AssignmentCard key={assignment._id} assignment={assignment} />
        ))}
       </div>
    </div>
  )
}

export default AssignmentCardContainer