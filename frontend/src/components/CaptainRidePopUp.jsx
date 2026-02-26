import React from 'react'
import captain from "../assets/captain.avif"
const CaptainRidePopUp = () => {
  return (
    <>
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginRight:"10px", marginTop:'10px'}}>
        <img src={captain}  style={{width:"22vw", height:"22vw", borderRadius:"50%", objectFit:"cover"}}/>    
        <div style={{textAlign:"right"}}>
            <h3 className="h3">Anushka</h3>
            <h4 className='h4' style={{fontSize:"17px"}}>₹295.20</h4>
            <p style={{fontSize:"13px", marginTop:"6px", fontWeight:"600", color:"rgba(66, 66, 66, 0.86)"}}>Earned</p>
        </div>
    </div>
    <div className='panel' style={{flexDirection:"row", marginTop:"30px", backgroundColor:" rgba(213, 210, 210, 0.63)", padding:"12px", borderRadius:"10px"}}>
        <div className='bottom' style={{textAlign:"center"}}>
            <i className='ri-timer-2-line' style={{fontSize:"25px"}}></i>
            <h5 style={{fontSize:"15px"}}>10.2</h5>
            <p style={{fontSize:"13px", color:"rgba(91, 88, 88, 0.89)", fontWeight:"550"}}>Hours Online</p>
        </div>
        <div className='bottom' style={{textAlign:"center"}}>
            <i className='ri-speed-up-line' style={{fontSize:"25px"}}></i>
            <h5 style={{fontSize:"15px"}}>10.2</h5>
            <p style={{fontSize:"13px", color:"rgba(91, 88, 88, 0.89)", fontWeight:"550"}}>Hours Online</p>
        </div>
        <div className='bottom' style={{textAlign:"center"}}>
            <i className='ri-booklet-line' style={{fontSize:"25px"}}></i>
            <h5 style={{fontSize:"15px"}}>10.2</h5>
            <p style={{fontSize:"13px", color:"rgba(91, 88, 88, 0.89)", fontWeight:"550"}}>Hours Online</p>
        </div>
    </div>
    </>
  )
}

export default CaptainRidePopUp