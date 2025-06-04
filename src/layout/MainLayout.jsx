import React from 'react'
import { Outlet } from 'react-router'
import Header from '../components/header/Header'
import NavBar from '../components/header/NavBar'
import Home from '../features/home/Home'
function MainLayout() {
  return (
    <div>
       <Header></Header>
       <NavBar></NavBar>
       <div>
          <Outlet></Outlet>
       </div>
    </div>
  )
}

export default MainLayout