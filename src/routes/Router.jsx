import {
  createBrowserRouter,
} from "react-router";

import MainLayout from "../layout/MainLayout";
import AuthCombo from "../features/auth/AuthCombo";
import Home from "../features/home/Home";
import CreateAssignment from "../features/assignments/CreateAssignment";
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
          element: <CreateAssignment></CreateAssignment>
        }
    ]
  },
]);

export default router;