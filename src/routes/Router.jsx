import {
  createBrowserRouter,
} from "react-router";

import MainLayout from "../layout/MainLayout";
import AuthCombo from "../features/auth/AuthCombo";
import Home from "../features/home/Home";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children:[
        {
          path: "/login",
          element: <AuthCombo></AuthCombo>
        },
        {
          path: "/",
          element: <Home></Home>
        }
    ]
  },
]);

export default router;