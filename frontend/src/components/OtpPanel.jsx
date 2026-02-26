import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const OtpPanel = (props) => {
  const [otp, setOtp] = useState("")
  const submit_handler = (e)=>{
        e.preventDefault();
        setOtp("")
  }
  return (
    <>
      <div style={{fontFamily:"Arial", padding:"15px", position:"relative"}}>
        <h5 className='down' style={{marginBottom:"10px"}} onClick={ ()=>{ 
            props.setOtpPanel(false)
            props.setRidePopUp(true)
          }}><i className="ri-arrow-down-wide-line"></i>
        </h5>
        <h3 className='choose' style={{marginBottom:"2px", marginTop:"20px", fontSize:"25px", textAlign:"center"}}>OTP Verification</h3>
        <div className="block" style={{marginTop:"3px", textAlign:"center"}}>
          <form onSubmit={submit_handler}>
            <h3 className='text' style={{fontWeight:"300", fontSize:"15px", opacity:".6", marginBottom:'20px'}}>Enter the code send via SMS</h3>
            <input type="password" placeholder='Enter OTP' required className='input' value={otp} onChange={
                (elem)=>{
                  setOtp(elem.target.value) }
                } style={{border:"none", padding:"10px 12px", fontSize:"14px", borderRadius:"40px"}}/>
          </form>
        </div>
        <div className='panel'>
            <div style={{display:'flex', alignItems:"center", justifyContent:"space-between", width:"100%"}}>
              <button className='confirm' style={{marginBottom:"20px", padding:"10px 8px", backgroundColor:"black",color:"white", marginTop:"10px", display:"flex", alignItems:"center", justifyContent:"center",textDecoration:"none", width:"95%", marginLeft:"10px"}}
              onClick={()=>{
                props.setConfirmRidePanel(true)
                props.setOtpPanel(false)
              }}
              >
                  Verify OTP</button>
            </div>
                   
        </div>
      </div>
        </>
  )
}

export default OtpPanel