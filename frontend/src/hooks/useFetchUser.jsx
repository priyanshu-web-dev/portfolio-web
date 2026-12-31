// import axios from 'axios'
// import React, {  useCallback, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { setError, setLoading, setUserData } from '../redux/slices/userSlice'

// const useFetchData = () => {

//   const SERVER_URL = import.meta.env.VITE_SERVER_URL
//   const token = useSelector((state)=>state.user.token)

//   const dispatch = useDispatch()

//     const fetchUser = async()=>{
      
//         try {
//                dispatch(setLoading(true))
//                const response =  await axios.get(`${SERVER_URL}/api/getUser`,{
//                   headers: {
//                  Authorization: `Bearer ${token}`,
//                }
//               })
//               console.log(response)

//               if(response?.data?.sucess){
//                 return dispatch(setUserData(response?.data?.user))
//               }
               
//         } catch (error) {
//                 dispatch(setError(error.response?.data?.message || "something went wrong to find user data!"))
//         }finally{
//           dispatch(setLoading(false))
//         }
//     }
//   return fetchUser
// }

// export default useFetchData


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

  const dispatch = useDispatch();

  const fetchUser = useCallback(async () => {

    try {
      dispatch(setLoading(true));

      const response = await axios.get(
        `${SERVER_URL}/api/getUser`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        dispatch(setUserData(response.data.user));
      }

    } catch (error) {

      dispatch(
        setError(
          error.response?.data?.message ||
          "Something went wrong"
        )
      );

    } finally {
      dispatch(setLoading(false));
    }

  }, [SERVER_URL, token, dispatch]);

  useEffect(() => {
    if (token) {
      fetchUser();
    }
  }, [fetchUser]);

};

export default useFetchData;
