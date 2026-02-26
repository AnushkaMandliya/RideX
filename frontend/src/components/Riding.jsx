import React from 'react'
import map from "../assets/path.gif"
import car from "../assets/ca.webp"
import { Link } from 'react-router-dom'
const Riding = () => {
  return (
   <>
     <div style={{height:"100%"}}>
        <Link className='ride' to="/Home">
            <i className='ri-home-5-line'></i>

        </Link>
        <div className='map' style={{height:"50%"}} >
            <img src={map} className='show'  />
        </div>
        <div style={{height:"50%", fontFamily:"Arial", padding:"10px"}}>
            <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginRight:"10px"}}>
                <img src={car}  style={{width:"38%"}}/>
                <div style={{textAlign:"right"}}>
                    <h3 className="h3">Anushka</h3>
                    <h4 className='h4' style={{fontSize:"20px"}}>MP04 AB 1234</h4>
                    <p style={{fontSize:"13px", marginTop:"6px", fontWeight:"600", color:"rgba(66, 66, 66, 0.86)"}}>Maruti Suzuki Alto</p>
                </div>
            </div>
            <div className='panel'>
                <div className='bottom'>
                    <div className='parts'>
                        <i className='ri-map-pin-2-fill' style={{marginLeft:"10px", fontSize:"20px"}}></i>
                        <div>
                            <h3 style={{fontSize:"15px", marginTop:"3px",marginBottom:"2px"}}>562/11-A</h3>
                            <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Kankariya Talab, Ahemdabad</p>
                        </div>
                    </div>
                    <div className='parts' style={{marginBottom:"20px"}}>
                        <i className='ri-currency-line' style={{marginLeft:"10px"}}></i>
                        <div>
                            <h3 style={{fontSize:"15px", marginTop:"3px",marginBottom:"2px"}}>₹193.20</h3>
                            <p style={{fontSize:"13px", fontWeight:"550", color:"rgba(66, 66, 66, 0.86)"}}>Cash Cash</p>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{display:"flex", alignItems:"center", justifyContent:"center"}}>
               <button className='confirm' style={{backgroundColor:"blue", width:"50%"}}>Make a Payment</button>
            </div>
            
        </div>
     </div>
   </>
  )
}

export default Riding