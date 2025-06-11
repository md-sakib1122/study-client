import React, { useEffect } from 'react'
import AssignmentCard from './AssignmentCard'
import axios from 'axios';
import Swal from 'sweetalert2'
import useAuth from '../../hooks/useAuth';
function AssignmentCardContainer() {


  const [assignments, setAssignments] = React.useState([]);
  const { currentUser } = useAuth();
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
          const { data } = await axios.delete(`http://localhost:3000/assignments/${id}`, {
            data: { userId: currentUser.uid } // Body goes here
          });

          if (data.success) {
            setAssignments(prev => prev.filter(assignment => assignment._id !== id));
            Swal.fire({
              title: "Deleted!",
              text: "Your assignment has been deleted.",
              icon: "success"
            });
          } else {
            Swal.fire({
              icon: "error",
              title: "Error",
              text: data.message
            });
          }
        } catch (error) {
          console.error('Error deleting assignment:', error);
          Swal.fire({
            icon: "error",
            title: "Failed",
            text: error.response?.data?.message || "Something went wrong"
          });
        }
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