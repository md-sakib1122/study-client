import React from 'react'
import { Outlet } from 'react-router'
import Header from '../components/header/Header'
import NavBar from '../components/header/NavBar'
 import { ToastContainer, toast } from 'react-toastify';
function MainLayout() {
  return (
    <div>
       <Header></Header>
       <NavBar></NavBar>
       <div>
          <Outlet></Outlet>
       </div>
       <ToastContainer />
    </div>
  )
}

export default MainLayout