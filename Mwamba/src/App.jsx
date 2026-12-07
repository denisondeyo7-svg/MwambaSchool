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

      </Routes>
    </BrowserRouter>
  )

}

export default Students