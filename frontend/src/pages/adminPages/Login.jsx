import React, { useState } from 'react'
import axios from "axios";
import toast from "react-hot-toast";

const Login = () => {
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("") 
    const[loading,setLoading]=useState(false)

     async function handleSubmit (e){
      e.preventDefault()

      setLoading(true)

      try {
        const response = await axios.post(
          "https://portfolio-web-flax-seven.vercel.app/auth/login",
          {
            email:email,
            password:password
          }
        )

        console.log(response.data)

        setLoading(false)
      }
       catch (error) {
        toast.error(error.message)
        setLoading(false)
      }
    
    }

  return (
    <div>
      {loading && <h1>loading....</h1>}
      <form onSubmit={handleSubmit}>

        <input type="email" name='name' placeholder='enter your email' onChange={(e)=>setEmail(e.target.value)} />

        <input type="text" name='password' placeholder='enter your password' onChange={(e)=>setPassword(e.target.value)} />

        <button type='submit' >submit</button>
      </form>

    </div>
  )
}

export default Login
