import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import image from "../assets/uber.png";
import "./userlogin.css"
import axios from "axios"
import { UserDataContext } from '../Context/UserContext';


const UserSignUp = () => {
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname]= useState("");
  const [lastname, setLastname]= useState("");

  const navigate = useNavigate(); 

  const {user, setUser} = useContext(UserDataContext);

  const submitHandler = async (e)=>{
    
    e.preventDefault();

    
    const newUser = {
      firstname: firstname,
      lastname: lastname,
      email: email,
      password: password
    }


    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/register`, newUser);

    if(response.status===201){
      const data = response.data
      setUser(data.userCreated);

      localStorage.setItem("token", data.token);
      navigate("/Home")
    }

    setFirstname("");
    setLastname("");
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
            <h3 className='text'>What's your Name</h3>
            <div style={{display:"flex", gap: "10px" }}>
              <input type="text" placeholder='Firstname' required className='input' style={{width: "50%"}} value={firstname}
              onChange={
                (elem)=>{
                  setFirstname(elem.target.value)
                }
              }
              />
              <input type="text" placeholder='Lastname' required className='input' style={{width: "50%"}} value={lastname}
               onChange={
                (elem)=>{
                  setLastname(elem.target.value)
                }
               }
              />
            </div>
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
            <button className='Login'>Create an Account</button>
          </form>
           <p className='para'>Already have an account? <Link className='link' to="/Userlogin">Login here</Link> </p>
        </div>
      </div>      
       <div className="footer">
         <p className='para'>This site is protected by reCAPTCHA and the <span>Google Privacy Policy</span>and <span>Terms of Service apply.</span></p>
       </div>
     </div>
    </>
  )
}

export default UserSignUp
