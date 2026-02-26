import React, { useRef, useState } from 'react'
import pic from "../assets/Uber-Emblem.png"
import { Link } from 'react-router-dom'
import map from "../assets/path.gif"
import CaptainRidePopUp from '../components/CaptainRidePopUp'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import FinishRide from '../components/FinishRide'

const ConfirmRiding = () => {
  const [finishRide, setFinishRide] = useState(false)
  const finishRideRef = useRef(null)

    useGSAP(
    ()=>{
      if(finishRide){
          gsap.to(finishRideRef.current, {
            transform:"translateY(0%)"
          })
         }
      else{
          gsap.to(finishRideRef.current,{
            transform:"translateY(100%)"
          })
        }
    },[finishRide])

  return (
    <>
     <div style={{height:"100%"}}>
        <div className='captain' >
          <img src={pic}  style={{width: "25%"}} />
          <Link  className='leave' style={{fontSize:"18px"}} to="/CaptainHome">
            <i className='ri-logout-box-r-line' ></i>
           </Link>
        </div>
        <div className='map' style={{height:"88%"}} >
            <img src={map} className='show' />
        </div>
        <div style={{height:"12%", fontFamily:"Arial", padding:"6px", display:"flex", alignItems:"center", justifyContent:"space-between", backgroundColor:"rgb(245, 237, 9)", position:"relative"}}
         onClick={
          ()=>{
             setFinishRide(true)
          }
         }>
           <h5 className='down' style={{marginBottom:"10px", position:"absolute", color:"black"}} onClick={ ()=>{ 
             
          }}><i className="ri-arrow-up-wide-line"></i>
           </h5>
          <h3 className='text' style={{fontSize:"17px", marginLeft:"10px", marginTop:"20px",opacity:".8"}}>4 Km away</h3>
          <button className='confirm' style={{padding:"8px 10px", backgroundColor:"",color:"white", marginTop:"20px",marginRight:"5px", display:"flex", alignItems:"center", justifyContent:"center"}}>Continue</button>
        </div>
         <div className='other' ref={finishRideRef}>
          <FinishRide setFinishRide = {setFinishRide} />
        </div> 
     </div>
   </>
  )
}

export default ConfirmRiding