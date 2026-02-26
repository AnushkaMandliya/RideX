import React, { useEffect } from 'react'

import { useNavigate } from 'react-router-dom';


const UserProtected = ({children}) => {


    const token = localStorage.getItem("token");

    const navigate = useNavigate();

    useEffect(() => {
      if(!token){
        navigate("/Userlogin");
    }
    
    }, [token])
    

    

  return (
    <>
       {children}
    </>  
  )
}

export default UserProtected
