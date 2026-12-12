import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Indexpage from './frontend/Indexpage'
import Faqs from './components/Faqs'
import Values from './components/Values'
import Footer from './components/Footer'
import Admision from './frontend/Admision'
import AboutRCEA from './frontend/AboutRCEA'
import Contactpage from './frontend/Contactpage'


import Life from './frontend/Life'
import Gallery from './frontend/Gallery'
import Admissions from './frontend/AdmissionPage'

import './App.css'

import Updates from './frontend/Updates'
import Ourteam from './frontend/Ourteam'

import Login from './frontend/Login'
import Register from './frontend/Register'
import Resetpassword from './frontend/Resetpassword'


import Admin from './Admin/Admin'
import Teachers from './Teachers/Teachers'
function App() {
 
  return (
    <>
  
      <Indexpage/>
      
      <Values/>
      <br /><br />
      <Admision/>
      <br />
      <Faqs/>
      <br /><br /><br />
      <Footer/>
    </>
  )
}


function Students(){

  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <App/>
        } />

        <Route path="/About" element={
          <>
            <AboutRCEA/>
            <Footer/>
          </>
        }/>

        <Route path="/Contact" element={
          <>
            <Contactpage/>
            <Footer/>
          </>
        }/>

        <Route path="/SchoolLife" element={
          <>
            <Life/>
            <Footer/>
          </>
        }/>

        <Route path="/Gallery" element={
          <>
            <Gallery/>
            <Footer/>
          </>
        }/>

        <Route path="/Admissions" element={
          <>
            <Admissions/>
            <Footer/>
          </>
        }/>

        <Route path="/Updates" element={
          <>
            <Updates/>
            <Footer/>
          </>
        }/>

        <Route path="/Team" element={
          <>
            <Ourteam/>
            <Footer/>
          </>
        }/>

        <Route path="/Login" element={
          <>
            <Login/>
           
          </>
        }/>

        <Route path="/Register" element={
          <>
            <Register/>
           
          </>
        }/>

        <Route path="/Resetpassword" element={
          <>
            <Resetpassword/>
           
          </>
        }/>

        <Route path="/Teachers" element={
          <>
            <Teachers/>
           
          </>
        }/>

        <Route path="/Admin" element={
          <>
            <Admin/>
           
          </>
        }/>


      </Routes>
    </BrowserRouter>
  )

}

export default Students