import React from 'react'
import "./home.css"
import picture from "../assets/uber.png"
import { Link } from 'react-router-dom'

const Start = () => {
  return (
    <>
      <div className="part">
        <img src={picture} alt="" />
        <div className="start">
             <h2>Get started with Uber</h2>
             <Link to= "/Userlogin" className='button'>Continue</Link>
        </div>
      </div>
    </>
  )
}

export default Start
