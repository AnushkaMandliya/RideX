import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import {useNavigate } from 'react-router-dom'
import { captainDataContext } from '../Context/CaptainContext';


const CaptainProtected = ({children}) => {
  
    const navigate= useNavigate();
    const token = localStorage.getItem("token");
    const [isLoading, setIsLoading] = useState(true);
    const {captain, setCaptain}= useContext(captainDataContext)
    
    useEffect(() => {
      if(!token){
        navigate("/Captainlogin");
     }

    }, [ token ])


   axios.get(`${import.meta.env.VITE_BASE_URL}/captain/profile`,{
      headers:{
        Authorization: `Bearer ${token}`
      }
     }).then(response=>{
        if(response.status === 200){
          setCaptain(response.data.captainAccount);
          setIsLoading(false);    
        }
      })
     .catch(err=>{
      console.log(err);
      localStorage.removeItem("token")
      navigate("/Captainlogin");
     })
    
    
    // if(isLoading){
    //     return(
    //       <div>Loading....</div>
    //     )
    // }
  
  return (
   <>
      {children}
   </>
  )
}

export default CaptainProtected