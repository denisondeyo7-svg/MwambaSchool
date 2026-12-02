import Indexpage from './frontend/Indexpage'
import About from './frontend/About'
import Faqs from './components/Faqs'
import Values from './components/Values'
import Footer from './components/Footer'
import Contact from './components/Contact'
import Admision from './frontend/Admision'
import About_school from './frontend/About_school'
import './App.css'

function App() {
 
  return (
    <>
  
      <Indexpage/>
      <About/>
      <Values/>
      <br /><br />
      <Admision/>
      <br />
      <Faqs/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
