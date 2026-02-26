import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import pic from "../assets/Uber-Emblem.png"
import car from "../assets/ca.webp"
import map from "../assets/path.gif"

import CaptainRidePopUp from '../components/CaptainRidePopUp'
import RideAccept from '../components/RideAccept'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ConfirmRidePanel from '../components/ConfirmRidePanel'
import OtpPanel from '../components/OtpPanel'

const CaptainHome = () => {
  const [ridePopUP, setRidePopUP] = useState(true)
  const ridePopUpRef = useRef(null)
  const [confirmRidePanel, setConfirmRidePanel] = useState(false)
  const [otpPanel, setOtpPanel] = useState(false)
  const confirmRidePanelRef = useRef(null)
  const OtpPanelRef = useRef(null)

  useGSAP(
    ()=>{
      if(ridePopUP){
          gsap.to(ridePopUpRef.current, {
            transform:"translateY(0%)"
          })
         }
      else{
          gsap.to(ridePopUpRef.current,{
            transform:"translateY(100%)"
          })
        }
    },[ridePopUP])

  useGSAP(
    ()=>{
      if(confirmRidePanel){
        gsap.to(confirmRidePanelRef.current,{
          transform: "translateY(0%)",
          padding:"20px"
        })
      }
      else{
        gsap.to(confirmRidePanelRef.current,{
          transform:"translateY(100%)"
        })
      }
    }, [confirmRidePanel])

    useGSAP(
      ()=>{
        if(otpPanel){
          gsap.to(OtpPanelRef.current,{
            transform: "translateY(0%)"
          })
        }
        else{
          gsap.to(OtpPanelRef.current,{
            transform:"translateY(100%)"
          })
        }

      },[otpPanel])
  
  return (
    <>
     <div style={{height:"100%"}}>
        <div className='captain' >
          <img src={pic}  style={{width: "25%"}} />
          <Link  className='leave' style={{fontSize:"18px"}} to="/Captainlogin">
            <i className='ri-logout-box-r-line' ></i>

           </Link>
        </div>
        <div className='map' style={{height:"60%"}} >
            <img src={map} className='show'  />
        </div>
        <div style={{height:"40%", fontFamily:"Arial", padding:"10px"}}>
           <CaptainRidePopUp />  
        </div>
        <div className='other' ref={ridePopUpRef}>
          <RideAccept setRidePopUp = {setRidePopUP} setOtpPanel= {setOtpPanel}/>
        </div>
        <div className='other' ref={OtpPanelRef}>
          <OtpPanel setConfirmRidePanel = {setConfirmRidePanel} setOtpPanel= {setOtpPanel} setRidePopUp = {setRidePopUP} />
        </div>
        <div className='other' ref={confirmRidePanelRef} style={{height:"100%"}}>
          <ConfirmRidePanel setRidePopUp = {setRidePopUP} setConfirmRidePanel = {setConfirmRidePanel} />
        </div>
     </div>
   </>
  )
}

export default CaptainHome