import React, { useState } from 'react'
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { useSelector,useDispatch } from 'react-redux';
import { setLoading, setToken } from '../../redux/slices/userSlice';

const Register = () => {
    const [formData,setFormData] = useState({
      name:"",
      email:"",
      password:"",
      role:""
      })

      const dispatch = useDispatch()

      const loading = useSelector((state)=>state.user.loading)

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
          `${serverUrl}/auth/register`,formData
          // { 
          //   // name:formData.name,
          //   // email:formData.email,
          //   // password:formData.password,
          //   // role:formData.role
          // }
        );

        if(response?.data?.sucess){
          // localStorage.setItem("token",response?.data?.token);
          // 
          navigate("/admin/login");
          toast.success(response?.data?.msg || "user logged in sucessfully!")
          
        }
      }
       catch (error) {
        console.log(error?.response)
        toast.error(error?.response?.data?.msg)
        dispatch(setLoading(false))
      }
       finally {
       dispatch(setLoading(false))
    }
    
    }

  return (
    <div>
      <h1>Register Page</h1>
      {loading && <h1>loading....</h1>}
      <form onSubmit={handleSubmit}>
        
        <input type="text" name="name" value={formData.name} placeholder='enter your name' onChange={handleChange} />

        <input type="email" name="email" value={formData.email} placeholder='enter your email' onChange={handleChange} />

        <input type="text" name="password" value={formData.password}  placeholder='enter your password' onChange={handleChange} />

          <select  name="role" value={formData.role} onChange={handleChange} >

            <option >select your role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
         </select>

        <button type='submit' >submit</button>
      </form>

    </div>
  )
}

export default Register