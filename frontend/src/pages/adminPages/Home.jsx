import React, { useEffect } from 'react'
import Navbar from '../../components/adminComponents/Navbar'
import Footer from '../../components/adminComponents/Footer'
import Sidebar from '../../components/adminComponents/Sidebar'
import { useDispatch, useSelector } from "react-redux";
import useFetchData from '../../hooks/useFetchUser';

import "./Home.css" ;
import { setLoading } from '../../redux/slices/userSlice';

const Home = () => {
  //  useFetchData()
  // const dispatch = useDispatch()
 
  
  
 const {userData,error,loading,token } = useSelector((state)=>state.user)
 console.log(token)

  return (
    <div>
      <Navbar/>
      <div>
        <Sidebar/>
        <main>
       
       {/* <div>
        {loading ? <h1>loading...</h1> : 
        <div>
        <h1>{userData.name}</h1>
        <h2>{userData.email}</h2>
        <h3>{userData.role}</h3>
        </div>
      }
      {
        error && <h1>{error}</h1>
      } 
       </div> */}
         
        </main>
      </div>
      <Footer/>
    </div>
  )
}

export default Home
