import React from 'react'
import car from "../assets/ca.webp"
import moto from "../assets/moto.png"
import auto from "../assets/auto.webp"

const VehiclePanel = (props) => {
  return (
    <>
       <div>
        <h5 className='down' onClick={
            ()=>{
               props.setVehiclePanelOpen(false)
            }}><i className="ri-arrow-down-wide-line"></i></h5>
        <h3 className='choose'>Choose a Vehicle</h3>
        <div className="vehicle" onClick={
            ()=>{
               props.setConfirmedRidePanel(true)
               props.setVehiclePanelOpen(false) }}> 
            <img src={car} style={{width:"33%", marginLeft:"0", height:"100%"}} />
            <div className="details">
                    <h4 style={{fontSize:"17px", marginTop:"3px",marginBottom:"0px"}}>UberGo <span style={{textDecoration:"none", color:"black"}}><i className='ri-user-3-fill'></i>4</span></h4>
                    <h5 style={{marginBottom:"3px", fontSize:"14px"}}>2 mins away</h5>
                    <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Affordable, compact rides</p>
            </div>
            <h2 style={{fontSize:"15px", marginRight:"7px"}}>₹193.20</h2>
        </div>
        <div className="vehicle" onClick={
            ()=>{
               props.setVehiclePanelOpen(false)
               props.setConfirmedRidePanel(true)  }}> 
            <img src={moto} style={{width:"33%", marginLeft:"0", height:"100%"}} />
            <div className="details">
                    <h4 style={{fontSize:"17px", marginTop:"3px",marginBottom:"0px"}}>Moto <span style={{textDecoration:"none", color:"black"}}><i className='ri-user-3-fill'></i>1</span></h4>
                    <h5 style={{marginBottom:"3px", fontSize:"14px"}}>3 mins away</h5>
                    <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Affordable, motorcycle rides</p>
            </div>
            <h2 style={{fontSize:"15px", marginRight:"7px"}}>₹100</h2>
        </div>
        <div className="vehicle" onClick={
            ()=>{
               props.setVehiclePanelOpen(false)
               props.setConfirmedRidePanel(true)  }}> 
            <img src={auto} style={{width:"33%", marginLeft:"0", height:"100%", marginTop:"5px"}} />
            <div className="details">
                <h4 style={{fontSize:"17px", marginTop:"3px",marginBottom:"0px"}}>Uber Auto <span style={{textDecoration:"none", color:"black"}}><i className='ri-user-3-fill'></i>2</span></h4>
                <h5 style={{marginBottom:"3px", fontSize:"14px"}}>1 mins away</h5>
                <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Affordable, Auto rides</p>
            </div>
            <h2 style={{fontSize:"15px", marginRight:"7px"}}>₹170</h2>
        </div>
       </div>
    </>
    
  )
}

export default VehiclePanel