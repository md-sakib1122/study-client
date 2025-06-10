import React, { useEffect } from 'react'
import AssignmentCard from './AssignmentCard'
import axios from 'axios';
import Swal from 'sweetalert2'
function AssignmentCardContainer() {


  const [assignments, setAssignments] = React.useState([]);

  //delete assignment
  const handleDelete = async (id) => {

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch(`http://localhost:3000/assignments/${id}`, {
            method: 'DELETE',
          });
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          const data = await response.json();
          console.log('Assignment deleted:', data);
          setAssignments(assignments.filter(assignment => assignment._id !== id));

        } catch (error) {
          console.error('Error deleting assignment:', error);
        }
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      }
    });


  };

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
          <AssignmentCard key={assignment._id} assignment={assignment} handleDelete={handleDelete} />
        ))}
      </div>
    </div>
  )
}

export default AssignmentCardContainer