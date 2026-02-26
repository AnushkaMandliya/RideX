import React, { useRef, useState } from 'react'
import image from "../assets/uber.png"
import map from "../assets/path.gif"
import car from "../assets/ca.webp"
import moto from "../assets/moto.png"
import auto from "../assets/auto.webp"
import "./home.css"
import {useGSAP} from "@gsap/react"
import gsap from "gsap"
import LocationSearch from '../components/LocationSearch'
import 'remixicon/fonts/remixicon.css'
import VehiclePanel from '../components/VehiclePanel'
import ConfirmedRides from '../components/ConfirmedRides'
import LookingForDriver from '../components/LookingForDriver'
import WaitingForDriver from '../components/WaitingForDriver'
import Riding from '../components/Riding'

const Home = () => {

    const [pick, setPick] = useState("");
    const [destination, setDestination] = useState("");
    const [panelOpen, setPanelOpen] = useState(false)
    const [vehiclePanelOpen, setVehiclePanelOpen] = useState(false)
    const [confirmedRidePanel, setConfirmedRidePanel] = useState(false)
    const [lookingDriver, setLookingDriver] = useState(false)
    const [waitingForDriver, setWaitingForDriver] = useState(false)
    const submitHandler = (e)=>{
        e.preventDefault()
      }
    const panelRef = useRef(null);
    const panelCloseRef = useRef(null)
    const vehiclePanelRef = useRef(null);
    const rideRef = useRef(null)
    const driverRef = useRef(null);
    const WaitingRef = useRef(null);
    useGSAP(
      ()=>{
       if(panelOpen){
        gsap.to(panelRef.current, {
          height:"70%",
          padding:"0px 30px"
        })
        gsap.to(panelCloseRef.current, {
          opacity:"1",
        })
       }
       else{
        gsap.to(panelRef.current,{
          height:"0%",
          padding:"0px"
        })
        gsap.to(panelCloseRef.current,{
          opacity:"0"
        })
       }
      },[panelOpen])
    
    useGSAP(
      ()=>{
        if(vehiclePanelOpen){
          gsap.to(vehiclePanelRef.current, {
            transform:"translateY(0%)"
          })

        }
        else{
           gsap.to(vehiclePanelRef.current,{
            transform:"translateY(100%)"
           })
        }
      },[vehiclePanelOpen]);  

      useGSAP(
        ()=>{
         if(confirmedRidePanel){
          gsap.to(rideRef.current, {
            transform:"translateY(0%)"
          })
         }
         else{
          gsap.to(rideRef.current,{
            transform:"translateY(100%)"
          })
         }
        },[confirmedRidePanel])

        useGSAP(
          ()=>{
           if(lookingDriver){
            gsap.to(driverRef.current, {
              transform:"translateY(0%)"
            })
           }
           else{
            gsap.to(driverRef.current,{
              transform:"translateY(100%)"
            })
           }
          },[lookingDriver])

          useGSAP(
            ()=>{
             if(waitingForDriver){
              gsap.to(WaitingRef.current, {
                transform:"translateY(0%)"
              })
             }
             else{
              gsap.to(WaitingRef.current,{
                transform:"translateY(100%)"
              })
             }
            },[waitingForDriver])

  return (
    <>
      <div className='home'>
        <img src={image} style={{ position:"absolute", left: "10px", top:"10px"}}/>
        <div className='map' >
          <img src={map} className='show'  />
        </div>
        <div className="search">
          <div className='pick'>
            <h5  ref={panelCloseRef} className='icon' onClick={
              ()=>{
               setPanelOpen(false)
              }}><i className="ri-arrow-down-wide-line"></i></h5>
            <h4>Find a Trip</h4>
              <form className='location' onSubmit={submitHandler}>
                <div className="line"></div>
                <input type="text" placeholder='Add a pick-up location' className='input' style={{fontSize:"15px", border:"none", padding:"10px", textAlign:"center",backgroundColor:"rgba(218, 213, 213, 0.81)"}}
                value={pick} 
                onClick={
                  ()=>{
                    setPanelOpen(true)
                  }}
                onChange={
                  (elem)=>{
                    setPick(elem.target.value)
                }}/>
                <input type="text" placeholder='Enter your destination' className='input' style={{fontSize:"15px", border:"none", padding:"10px", textAlign:"center",backgroundColor:"rgba(218, 213, 213, 0.81)"}}
                value={destination} 
                onClick={()=>{
                  setPanelOpen(true);
                }}
                onChange={
                  (elem)=>{
                    setDestination(elem.target.value)
                }}/>
              </form>
          </div>
          <div className='section' ref={panelRef}>
               <LocationSearch setVehiclePanelOpen={setVehiclePanelOpen} setPanelOpen={setPanelOpen}/>
          </div>
          <div className="other" ref={vehiclePanelRef}>
             <VehiclePanel setVehiclePanelOpen={setVehiclePanelOpen} setConfirmedRidePanel= {setConfirmedRidePanel}/>
          </div>
          <div className="other" ref={rideRef} >
             <ConfirmedRides setConfirmedRidePanel= {setConfirmedRidePanel} setLookingDriver = {setLookingDriver} setVehiclePanelOpen={setVehiclePanelOpen}  />
          </div>
          <div className="other" ref={driverRef}>
             <LookingForDriver setConfirmedRidePanel= {setConfirmedRidePanel} setLookingDriver={setLookingDriver} />
          </div>
          <div className="other" ref={WaitingRef}>
             <WaitingForDriver setWaitingForDriver = {setWaitingForDriver} />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
