import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import pic from "../assets/Uber-Emblem.png"
import "./userlogin.css"
import { captainDataContext } from '../Context/CaptainContext';
import axios from 'axios';


const CaptainLogin = () => {
  
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    const {captain, setCaptain}= useContext(captainDataContext);
    const navigate = useNavigate();
    
    const submitHandler = async(e)=>{
      e.preventDefault();
  
      const captainLogin= {
        email: email,
        password: password
      }

      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/login`, captainLogin);

      if(response.status === 200){
        const data = response.data;
        setCaptain(data.captainAccount)
        localStorage.setItem("token", data.token)
        navigate("/CaptainHome");
      }
      
      setEmail("");
      setPassword("");
  
    }
    return (
      <>
       <div className="user">
        <div>
          <img src={pic}  style={{width: "25%"}} />
          <div className="block">
            <form onSubmit={submitHandler}>
              <h3 className='text'>What's your Email</h3>
              <input type="email" placeholder='Enter your email' required className='input' value={email} onChange={
                (elem)=>{
                  setEmail(elem.target.value) }
                }/>
  
              <h3 className='text'>Enter password</h3>
              <input type="password" placeholder='Enter strong password of 8 characters' required className='input' style={{marginBottom: "18px"}} value={password} 
               onChange={
                (elem)=>{
                  setPassword(elem.target.value)
  
               }}
              />
              <button className='Login'>Login</button>
            </form>
             <p className='para'>Join a Fleet? <Link className='link' to="/Captainsignup"> Register as a Captain</Link> </p>
          </div>
        </div>      
         <div className="footer">
          <Link className='Login' style={{
             backgroundColor: "crimson"
          }} to="/Userlogin">Sign in as User</Link>
         </div>
       </div>
      </>
    )
}

export default CaptainLogin
