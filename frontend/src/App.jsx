import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import "./index.css"
import Start from './pages/Start'
import UserLogin from './pages/UserLogin'
import UserSignUp from './pages/UserSignUp'

import CaptainLogin from './pages/CaptainLogin'
import CaptainsignUp from './pages/CaptainsignUp'
import { UserDataContext } from './Context/UserContext'
import Home from './pages/Home'
import UserProtected from './pages/UserProtected'
import UserLogout from './pages/UserLogout'
import CaptainHome from './pages/CaptainHome'
import CaptainProtected from './pages/CaptainProtected'
import Riding from './components/Riding'
import ConfirmRiding from './pages/ConfirmRiding'

const App = () => {



  return (
    <>
      <Routes>
        <Route path= "/" element= {<Start />}/>
        <Route path= "/Userlogin" element= {<UserLogin />}/>
        <Route path='/riding' element={<Riding />} />
        <Route path= "/Usersignup" element= {<UserSignUp />}/>
        <Route path= "/Captainlogin" element= {<CaptainLogin />}/>
        <Route path= "/Captainsignup" element= {<CaptainsignUp />}/>
        <Route path='/ConfirmRide'   element ={<ConfirmRiding />}/>
        <Route path= "/Home" element= {
           <UserProtected>
            <Home />
           </UserProtected>
        }/>
        <Route path= "/Userlogout" element= {
           <UserProtected>
            <UserLogout />
           </UserProtected>
        }/>
        <Route path='/CaptainHome' element={
          <CaptainProtected>
            <CaptainHome />
          </CaptainProtected>
          }/>
      </Routes>
    </>
  )
}

export default App
