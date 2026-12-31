
import axios from "axios";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setError,
  setLoading,
  setUserData
} from "../redux/slices/userSlice";

const useFetchData = () => {

  const SERVER_URL = import.meta.env.VITE_SERVER_URL;
  const token = useSelector((state) => state.user.token);
  const userData = useSelector((state)=>state.user.userData)
  
  const dispatch = useDispatch();

  const fetchUser =useCallback( async ()=>{
    try {
      dispatch(setLoading(true));
      const response = await axios.get(
        `${SERVER_URL}/api/getUser`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          } } )
           console.log(response.data)
      if (response.data.success) {
        // console.log(response.data)
        dispatch(setUserData(response.data.user));
      }
    } catch (error) {
      console.log( error.response?.data)
      dispatch( setError( error.response?.data?.msg || "Something went wrong" ));
    } finally {
      dispatch(setLoading(false));
    }
}, [dispatch])

useEffect(()=>{
  fetchUser()
},[fetchUser])
 
return fetchUser
}

export default useFetchData