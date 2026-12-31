import React from 'react'
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Home from './pages/adminPages/Home';
import Login from './pages/adminPages/Login';
import Register from './pages/adminPages/Register';


const App = () => {
  return (
    <>
    <Toaster />
      <Routes>
        <Route path='/admin'>
         <Route  index element={<Home />} />
        </Route>
        <Route path="/admin/login" element={<Login />}/> 
        <Route path="/admin/register" element={<Register />}/> 
        
      </Routes>
    </>
  )
}

export default App
