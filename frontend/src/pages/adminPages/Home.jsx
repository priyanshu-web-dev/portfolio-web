import React, { useEffect } from 'react'
import Navbar from '../../components/adminComponents/Navbar'
import Footer from '../../components/adminComponents/Footer'
import Sidebar from '../../components/adminComponents/Sidebar'
import { useDispatch, useSelector } from "react-redux";
import useFetchData from '../../hooks/useFetchUser';

import "./Home.css" ;
import toast from 'react-hot-toast';

const Home = () => {
    useFetchData()
  
 const {error,loading ,userData,token} = useSelector((state)=>state.user)
console.log(userData)


  return (
    <div>
      <Navbar/>
      <div>
        <Sidebar/>
        <main>
       
       <div>
       {
        error && <h1>{toast.error(error)}</h1>
      } 
      {loading && <h1>loading...</h1> }

       </div>
         
        </main>
      </div>
      <Footer/>
    </div>
  )
}

export default Home
