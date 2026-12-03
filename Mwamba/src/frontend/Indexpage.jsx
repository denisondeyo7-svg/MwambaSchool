import Navbar from '../components/Navbar';
import heros2 from '../assets/administration.webp'
import Announcements from '../components/Announcements';
import AboutComponent from '../components/AboutComponent';
import Advice from '../components/Advice';
import Why from '../components/Why';
import History from '../components/History';
import Chat from '../components/Chat';
import Reasons from '../components/Reasons';
import { Link } from 'react-router-dom';
function Indexpage() {
    return (
        <div className="main"id='Home'>
            <Chat/>
            <Navbar/>
            <br /><br />
            <div className="heroes" >
                
                <div className='heroes-img'>
            <br />
                    <img src={heros2} alt="Hero image" />
                    
                    <div className="headline">
                        
                        
                        <h1 className='school-name'>RCEA Mwamba Senior School</h1>
                        
                        <h2 className='vision'> Arise  <span className='dams'>&</span> Shine .</h2>
                        <div className="actions">
                           
                                <Link to="/About" id="about_btn">Explore More  <i className="fas fa-arrow-right"></i></Link>
                                                        
                                <Link to="/Contact" id="contact_btn">Contact School <i className="fas fa-phone"></i></Link>
                           
                        </div>
                    </div>
                </div>
                
                <History/><br />
                <Advice/><br />
                <Announcements/><br/>
                <Reasons/>
             
                <AboutComponent/><br /><br />
                <Why/>
            </div>
            
        </div>
    );
}

export default Indexpage;