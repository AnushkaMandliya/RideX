import React, { createContext, useState } from 'react'

export const captainDataContext =  createContext();

const CaptainContext = ({children}) => {
 
   const [captain, setCaptain] = useState({
    firstname:"",
    lastname:"",
    email:"",
    password:"",
    vehicle:{
        color:"",
        plate:"",
        capacity:"",
        vehicleType:""
    }
   })

  return (
    <>
      <captainDataContext.Provider value={{captain, setCaptain}}>
            {children}
      </captainDataContext.Provider>
    </>
  )
}

export default CaptainContext