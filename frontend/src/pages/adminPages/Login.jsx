import React, { useState } from 'react'
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { useSelector,useDispatch } from 'react-redux';
import { setLoading, setToken } from '../../redux/slices/userSlice';

const Login = () => {

    const [formData,setFormData] = useState({
      email:"",
      password:""
    })
    const loading = useSelector((state)=>state.user.loading)

    const dispatch = useDispatch()

    const serverUrl = import.meta.env.VITE_SERVER_URL;
  
     const navigate = useNavigate();

      const handleChange = (e) =>{
      e.preventDefault();

      const{name,value} = e.target

      setFormData({...formData,
        [name]:value
      })
     }

     async function handleSubmit (e){
      e.preventDefault()
      dispatch(setLoading(true))

      try {
        const response = await axios.post(
          `${serverUrl}/auth/login`,formData
        );

        if(response?.data?.sucess){
          // localStorage.setItem("token",response?.data?.token);
          console.log(response?.data)

           dispatch(setToken(response?.data?.token))
          navigate("/");
          toast.success(response?.data?.msg || "user logged in sucessfully!")
        }
      }
       catch (error) {
        // console.log(error?.response)
        toast.error(error?.response?.data?.msg)
        dispatch(setLoading(false))
      }
       finally {
        dispatch(setLoading(false))
    }
    }

  return (
    <div>
      <h1>Login Page</h1>
      {loading && <h1>loading....</h1>}
      <form onSubmit={handleSubmit}>

       <input type="email" name="email" value={formData.email} placeholder='enter your email' onChange={handleChange} />

        <input type="text" name="password" value={formData.password}  placeholder='enter your password' onChange={handleChange} />

        <button type='submit' >Login</button>
      </form>

    </div>
  )
}

export default Login
