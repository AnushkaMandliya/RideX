import React from 'react'
import image from "../assets/captain.avif"
const RideAccept = (props) => {
  return (
    <>
      <div style={{fontFamily:"Arial"}}>
        <h5 className='down' style={{marginBottom:"10px"}} onClick={ ()=>{ 
             props.setRidePopUp(false)
          }}><i className="ri-arrow-down-wide-line"></i>
        </h5>
        <h3 className='choose' style={{marginBottom:"20px", marginTop:"12px"}}>New Ride Available</h3>
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px", backgroundColor:"rgb(245, 237, 9)", padding:"5px", borderRadius:"10px"}}>
            <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:"10px"}}>
               <img src={image}  style={{width:"16vw", height:"16vw", borderRadius:"50%", objectFit:"cover"}}/> 
               <h3 className="h3">Anushka</h3>  
            </div>
            
            <div style={{textAlign:"right"}}>
                <p style={{fontSize:"13px", marginRight:"10px", fontWeight:"600", color:"rgba(66, 66, 66, 0.86)"}}>2.2 KM</p>
            </div>
        </div>
        <div className='panel'>
                <div className='bottom'>
                  <div className='parts' >
                    <i className='ri-map-pin-user-fill' style={{marginLeft:"10px", fontSize:"20px"}}></i>
                    <div>
                        <h3 style={{fontSize:"15px", marginTop:"3px",marginBottom:"2px"}}>562/11-A</h3>
                        <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Kankariya Talab, Ahemdabad</p>
                     </div>
                   </div>
                   <div className='parts'>
                     <i className='ri-map-pin-2-fill' style={{marginLeft:"10px", fontSize:"20px"}}></i>
                     <div>
                        <h3 style={{fontSize:"15px", marginTop:"3px",marginBottom:"2px"}}>562/11-A</h3>
                        <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Kankariya Talab, Ahemdabad</p>
                     </div>
                   </div>
                   <div className='parts' style={{marginBottom:"10px"}}>
                     <i className='ri-currency-line' style={{marginLeft:"10px"}}></i>
                     <div>
                        <h3 style={{fontSize:"15px", marginTop:"3px",marginBottom:"2px"}}>₹193.20</h3>
                        <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Cash Cash</p>
                     </div>
                   </div>
                </div>
                <div style={{display:'flex', alignItems:"center", justifyContent:"space-between", width:"100%"}}>
                    <button className='confirm' style={{marginBottom:"20px", padding:"10px 8px", backgroundColor:"rgb(44, 79, 215)", marginTop:"10px"}} onClick={
                  ()=>{
                    props.setOtpPanel(true)
                    props.setRidePopUp(false)
                  }
                   } >Accept Ride</button>
                   <button className='confirm' style={{marginBottom:"20px", padding:"10px 8px", marginTop:"10px"}} onClick={
                      ()=>{
                        props.setRidePopUp(false)
                      }} >Ignore Ride</button>
                </div>
               
        </div>
      </div>
    </>
  )
}

export default RideAccept