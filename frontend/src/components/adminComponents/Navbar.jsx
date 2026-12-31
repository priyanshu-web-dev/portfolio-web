import React from 'react'
import { useDispatch } from 'react-redux'
import { setToken } from '../../redux/slices/userSlice'

const Navbar = () => {
  const dispatch = useDispatch()

  function handleLogout(){
       dispatch(setToken(""))
       localStorage.removeItem("token");
  }
  return (
    <div className='bg-amber-200 text-green-950'>
      <h1>Portfolio & Website</h1>
      <button onClick={handleLogout}>logout</button>
    </div>
  )
}

export default Navbar
