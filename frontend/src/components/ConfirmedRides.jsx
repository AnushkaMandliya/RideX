import React from 'react'
import car from "../assets/ca.webp"
import moto from "../assets/moto.png"
import auto from "../assets/auto.webp"

const ConfirmedRides = (props) => {

  return (
    <>
      <div>
        <h5 className='down' style={{marginBottom:"10px"}} 
           onClick={ ()=>{
            props.setVehiclePanelOpen(true)
            props.setConfirmedRidePanel(false) 
            }}><i className="ri-arrow-down-wide-line"></i>
        </h5>
        <h3 className='choose' style={{marginBottom:"10px"}}>Confirm your Vehicle</h3>
        <div className='panel'>
          <img src={car}  style={{width:"55%"}}/>
          <div className='bottom'>
            <div className='parts'>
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
             <div className='parts' style={{marginBottom:"0px"}}>
               <i className='ri-currency-line' style={{marginLeft:"10px"}}></i>
               <div>
                  <h3 style={{fontSize:"15px", marginTop:"3px",marginBottom:"2px"}}>₹193.20</h3>
                  <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Cash Cash</p>
               </div>
             </div>
          </div>
          <button className='confirm' onClick={
            ()=>{
              props.setLookingDriver(true)
              props.setConfirmedRidePanel(false)
            }
          } >Confirm Ride</button>
        </div>
      </div>
       
    </>
  )
}

export default ConfirmedRides