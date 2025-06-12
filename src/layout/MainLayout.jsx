import React from 'react'
import { Outlet } from 'react-router'
import Header from '../components/header/Header'
import NavBar from '../components/header/NavBar'
 import { ToastContainer, toast } from 'react-toastify';
 import Footer from '../components/footer/Footer';
function MainLayout() {
  return (
    <div className='dark  dark:bg-gray-800'>
       <Header></Header>
       <NavBar></NavBar>
       <div>
          <Outlet></Outlet>
       </div>
       <ToastContainer />
       <Footer />
    </div>
  )
}

export default MainLayout