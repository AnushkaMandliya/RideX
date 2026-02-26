import React, { useContext, useState } from 'react'
import image from "../assets/uber.png"
import "./userlogin.css"
import { Link, useNavigate } from 'react-router-dom'
import {UserDataContext} from '../Context/UserContext'
import axios from 'axios'


const UserLogin = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const {user, setUser} = useContext(UserDataContext);
  
  const submitHandler = async(e)=>{

    e.preventDefault();

    const newData = {
      email: email,
      password: password
    }

    
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/login`, newData);

    if(response.status === 201){
      const data = response.data
      setUser(data.user)
      
      localStorage.setItem("token", data.token);
      navigate("/Home")

    }

    setEmail("");
    setPassword("");

  }
  return (
    <>
     <div className="user">
      <div>
        <img src={image} alt="" style={{width: "20%"}} />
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
           <p className='para'>New here? <Link className='link' to="/Usersignup"> Create an user Account</Link> </p>
        </div>
      </div>      
       <div className="footer">
        <Link className='Login' style={{
           backgroundColor: "#10b461"
        }} to="/Captainlogin">Sign in as Captain</Link>
       </div>
     </div>
    </>
  )
}

export default UserLogin
