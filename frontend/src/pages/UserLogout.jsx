import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const UserLogout =  () => {

   const token = localStorage.getItem("token");
   console.log(token)
   const navigate = useNavigate();

   axios.get(`${import.meta.env.VITE_BASE_URL}/user/logout`,{
    headers:{
        Authorization: `Bearer ${token}`
    }
   }).then((response)=>{
    console.log(response)
    if(response.status ===201){
        localStorage.removeItem("token");
        navigate("/Userlogin")
    }
    
   })

  return (
    <div>
      userLogout
    </div>
  )
}

export default UserLogout
