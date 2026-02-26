import React, { useContext, useState } from 'react'
import { Link, useNavigate} from 'react-router-dom';
import pic from "../assets/Uber-Emblem.png";
import "./userlogin.css";
import { captainDataContext } from '../Context/CaptainContext';
import axios from 'axios';


const CaptainsignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname]= useState("");
  const [lastname, setLastname]= useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate]= useState("");
  const [vehicleCapacity, setVehicleCapacity]= useState("");
  const [vehicleType, setVehicleType]= useState();

 const navigate = useNavigate();
  const {captain, setCaptain}= useContext(captainDataContext);

  const submitHandler = async (e)=>{
    e.preventDefault();
    

    const captainData = {
      firstname: firstname,
      lastname: lastname,
      email: email,
      password: password,
      vehicle:{
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType
      }
    }

    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/register`, captainData);
    if(response.status === 200){
      const data = response.data
      setCaptain(data.captainCreated)
      localStorage.setItem("token", data.token);
      navigate("/CaptainHome");
    }
    
    setFirstname("");
    setLastname("");
    setEmail("");
    setPassword("");
    setVehicleColor("");
    setVehiclePlate("");
    setVehicleCapacity("");
    setVehicleType("")

  }
  return (
    <>
     <div className="user">
      <div>
        <img src={pic} alt="" style={{width: "25%"}} />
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

            <h3 className='text'>Vehicle Details</h3>
            <div style={{display:"flex", gap: "10px" }}>
              <input type="text" placeholder=' Vehicle-Color' required className='input' style={{width: "50%"}} value={vehicleColor}
              onChange={
                (elem)=>{
                  setVehicleColor(elem.target.value)
                }
              }
              />
              <input type="text" placeholder='Vehicle-Plate' required className='input' style={{width: "50%"}} value={vehiclePlate}
               onChange={
                (elem)=>{
                  setVehiclePlate(elem.target.value)
                }
               }
              />
            </div>
            <div style={{display:"flex", gap: "10px"}}>
              <input type="number" placeholder='Vehicle-Capacity' required className='input' style={{width: "50%"}} value={vehicleCapacity}
              onChange={
                (elem)=>{
                  setVehicleCapacity(elem.target.value)
                }
              }
              />
               <input type="text" placeholder='Vehicle-Type' required className='input' style={{width: "50%"}} value={vehicleType}
              onChange={
                (elem)=>{
                  setVehicleType(elem.target.value)
                }
              }
              />
              
              
            </div>

            <button className='Login'>Captain Account</button>
          </form>
           <p className='para'>Already have an account? <Link className='link' to="/Captainlogin">Login here</Link> </p>
        </div>
      </div>      
       <div className="footer">
          <p className='para'>This site is protected by reCAPTCHA and the <span>Google Privacy Policy</span>and <span>Terms of Service apply.</span></p>
       </div>
     </div>
    </>
  )
}

export default CaptainsignUp
