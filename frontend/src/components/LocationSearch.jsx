import React from 'react'
import "./search.css"
const LocationSearch = (props) => {
  const locations = [
    "44A, Lal chowk, Delhi",
    "25C, Near Coffee point, Pune",
    "48B, Near Mall road, Shimla"
  ]
  return (
    <>
     <div style={{fontFamily:"Calibri"}}>
      {
        locations.map((elem, idx)=>{
          return <div key={idx} style={{display:"flex",boxShadow:"0px 0px 2px gray",borderRadius:"15px", padding:"10px", alignItems:"center", justifyContent:"start", marginBottom:"24px",marginTop:"5px"}}
           onClick={()=>{
            props.setVehiclePanelOpen(true);
            props.setPanelOpen(false);
           }}
           >
            <h3 className='current'><i className='ri-map-pin-fill'></i></h3>
            <h5 className='place'>{elem}</h5>
         </div>
        })
      }
     </div>
    </>
  )
}

export default LocationSearch