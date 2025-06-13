import {
  createBrowserRouter,
} from "react-router";

import MainLayout from "../layout/MainLayout";
import AuthCombo from "../features/auth/AuthCombo";
import Home from "../features/home/Home";
import CreateAssignment from "../features/assignments/CreateAssignment";
import AssignmentCardContainer from "../features/assignments/AssignmentCardContainer";
import UpdateAssignment from "../features/assignments/UpdateAssignments";
import AssignmentDetails from "../features/assignments/AssignmentDetails";
import PendingAssignmentContainer from "../features/assignments/PendingAssignmentContainer";
import MySubmissions from "../features/submissions/MySubmissions";
import PrivateRoute from "../privateRoute/PrivateRoute";
import ErrorPage from "../layout/ErrorPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children:[
        {
          path: "/auth",
          element: <AuthCombo></AuthCombo>
        },
        {
          path: "/",
          element: <Home></Home>
        },
        {
          path: "/create-assignment",
          element:<PrivateRoute><CreateAssignment></CreateAssignment></PrivateRoute> 
        },
        {
          path: "/assignments",
          element: <AssignmentCardContainer></AssignmentCardContainer>
        },
        {
          path: "/update-assignment/:id",
          element:<UpdateAssignment></UpdateAssignment>
        },
        {
          path: "/assignment-details/:id",
          element:<PrivateRoute> <AssignmentDetails></AssignmentDetails> </PrivateRoute>
        },
        {
          path:'/pending-assignments',
          element:<PrivateRoute><PendingAssignmentContainer></PendingAssignmentContainer></PrivateRoute>
        },
        {
          path:'my-submission',
          element:<PrivateRoute><MySubmissions></MySubmissions></PrivateRoute>
        }
    ]
  },
  {
    path:'*',
    element:<ErrorPage></ErrorPage>
  }
]);

export default router;